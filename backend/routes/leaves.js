const express = require('express');
const LeaveRequest = require('../models/LeaveRequest');
const User = require('../models/User');
const { auth, isManager } = require('../middleware/auth');

const router = express.Router();

// Apply for leave (Employee)
router.post('/', auth, async (req, res) => {
  try {
    const { leaveType, startDate, endDate, reason } = req.body;

    if (!leaveType || !startDate || !endDate || !reason) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start > end) {
      return res.status(400).json({ message: 'Start date must be before end date' });
    }

    if (start < new Date()) {
      return res.status(400).json({ message: 'Cannot apply for past dates' });
    }

    const diffTime = Math.abs(end - start);
    const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    // Check leave balance
    const user = await User.findById(req.user._id);
    const balanceKey = leaveType === 'sick' ? 'sickLeave' : leaveType === 'casual' ? 'casualLeave' : 'vacation';
    
    if (user.leaveBalance[balanceKey] < totalDays) {
      return res.status(400).json({ 
        message: `Insufficient ${leaveType} leave balance. Available: ${user.leaveBalance[balanceKey]} days` 
      });
    }

    const leaveRequest = await LeaveRequest.create({
      userId: req.user._id,
      leaveType,
      startDate: start,
      endDate: end,
      totalDays,
      reason
    });

    res.status(201).json(leaveRequest);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get my leave requests (Employee)
router.get('/my-requests', auth, async (req, res) => {
  try {
    const requests = await LeaveRequest.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .populate('userId', 'name email');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Cancel leave request (Employee) - only pending requests
router.delete('/:id', auth, async (req, res) => {
  try {
    const request = await LeaveRequest.findById(req.params.id);
    
    if (!request) {
      return res.status(404).json({ message: 'Leave request not found' });
    }

    if (request.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to cancel this request' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'Only pending requests can be cancelled' });
    }

    await LeaveRequest.findByIdAndDelete(req.params.id);
    res.json({ message: 'Leave request cancelled successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get leave balance (Employee)
router.get('/balance', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json(user.leaveBalance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all leave requests (Manager)
router.get('/all', auth, isManager, async (req, res) => {
  try {
    const requests = await LeaveRequest.find()
      .sort({ createdAt: -1 })
      .populate('userId', 'name email');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get pending leave requests (Manager)
router.get('/pending', auth, isManager, async (req, res) => {
  try {
    const requests = await LeaveRequest.find({ status: 'pending' })
      .sort({ createdAt: -1 })
      .populate('userId', 'name email');
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Approve leave request (Manager)
router.put('/:id/approve', auth, isManager, async (req, res) => {
  try {
    const { managerComment } = req.body;
    const request = await LeaveRequest.findById(req.params.id).populate('userId');
    
    if (!request) {
      return res.status(404).json({ message: 'Leave request not found' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'Only pending requests can be approved' });
    }

    // Update leave balance
    const user = await User.findById(request.userId._id);
    const balanceKey = request.leaveType === 'sick' ? 'sickLeave' : 
                      request.leaveType === 'casual' ? 'casualLeave' : 'vacation';
    
    if (user.leaveBalance[balanceKey] < request.totalDays) {
      return res.status(400).json({ message: 'Employee has insufficient leave balance' });
    }

    user.leaveBalance[balanceKey] -= request.totalDays;
    await user.save();

    request.status = 'approved';
    request.managerComment = managerComment || '';
    await request.save();

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Reject leave request (Manager)
router.put('/:id/reject', auth, isManager, async (req, res) => {
  try {
    const { managerComment } = req.body;
    const request = await LeaveRequest.findById(req.params.id);
    
    if (!request) {
      return res.status(404).json({ message: 'Leave request not found' });
    }

    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'Only pending requests can be rejected' });
    }

    request.status = 'rejected';
    request.managerComment = managerComment || '';
    await request.save();

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;


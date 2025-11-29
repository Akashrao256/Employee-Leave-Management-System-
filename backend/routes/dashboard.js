const express = require('express');
const LeaveRequest = require('../models/LeaveRequest');
const User = require('../models/User');
const { auth, isManager } = require('../middleware/auth');

const router = express.Router();

// Employee dashboard stats
router.get('/employee', auth, async (req, res) => {
  try {
    const userId = req.user._id;
    
    const totalRequests = await LeaveRequest.countDocuments({ userId });
    const pendingRequests = await LeaveRequest.countDocuments({ userId, status: 'pending' });
    const approvedRequests = await LeaveRequest.countDocuments({ userId, status: 'approved' });
    const rejectedRequests = await LeaveRequest.countDocuments({ userId, status: 'rejected' });
    
    const user = await User.findById(userId);
    const totalBalance = user.leaveBalance.sickLeave + user.leaveBalance.casualLeave + user.leaveBalance.vacation;
    
    // Recent requests
    const recentRequests = await LeaveRequest.find({ userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('userId', 'name email');

    res.json({
      totalRequests,
      pendingRequests,
      approvedRequests,
      rejectedRequests,
      leaveBalance: user.leaveBalance,
      totalBalance,
      recentRequests
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Manager dashboard stats
router.get('/manager', auth, isManager, async (req, res) => {
  try {
    const totalRequests = await LeaveRequest.countDocuments();
    const pendingRequests = await LeaveRequest.countDocuments({ status: 'pending' });
    const approvedRequests = await LeaveRequest.countDocuments({ status: 'approved' });
    const rejectedRequests = await LeaveRequest.countDocuments({ status: 'rejected' });
    
    const totalEmployees = await User.countDocuments({ role: 'employee' });
    
    // Recent requests
    const recentRequests = await LeaveRequest.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('userId', 'name email');
    
    // Requests by type
    const sickLeaves = await LeaveRequest.countDocuments({ leaveType: 'sick' });
    const casualLeaves = await LeaveRequest.countDocuments({ leaveType: 'casual' });
    const vacationLeaves = await LeaveRequest.countDocuments({ leaveType: 'vacation' });

    res.json({
      totalRequests,
      pendingRequests,
      approvedRequests,
      rejectedRequests,
      totalEmployees,
      recentRequests,
      requestsByType: {
        sick: sickLeaves,
        casual: casualLeaves,
        vacation: vacationLeaves
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;


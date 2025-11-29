import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { applyLeave, clearError, getLeaveBalance } from '../../store/slices/leaveSlice';
import { toast } from 'react-toastify';
import './ApplyLeave.css';

const ApplyLeave = () => {
  const [formData, setFormData] = useState({
    leaveType: 'sick',
    startDate: null,
    endDate: null,
    reason: '',
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, balance } = useSelector((state) => state.leaves);

  useEffect(() => {
    dispatch(getLeaveBalance());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDateChange = (field, date) => {
    setFormData({ ...formData, [field]: date });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.startDate || !formData.endDate) {
      toast.error('Please select both start and end dates');
      return;
    }

    if (formData.startDate > formData.endDate) {
      toast.error('End date must be after start date');
      return;
    }

    const result = await dispatch(applyLeave({
      ...formData,
      startDate: formData.startDate.toISOString(),
      endDate: formData.endDate.toISOString(),
    }));

    if (applyLeave.fulfilled.match(result)) {
      toast.success('Leave application submitted successfully!');
      navigate('/my-requests');
    }
  };

  const getAvailableDays = () => {
    if (!balance) return 0;
    const key = formData.leaveType === 'sick' ? 'sickLeave' : 
                formData.leaveType === 'casual' ? 'casualLeave' : 'vacation';
    return balance[key] || 0;
  };

  return (
    <div className="apply-leave">
      <h1>Apply for Leave</h1>
      
      <div className="balance-info">
        <p>Available {formData.leaveType} leave: <strong>{getAvailableDays()} days</strong></p>
      </div>

      <form onSubmit={handleSubmit} className="leave-form">
        <div className="form-group">
          <label>Leave Type</label>
          <select name="leaveType" value={formData.leaveType} onChange={handleChange} required>
            <option value="sick">Sick Leave</option>
            <option value="casual">Casual Leave</option>
            <option value="vacation">Vacation</option>
          </select>
        </div>

        <div className="form-group">
          <label>Start Date</label>
          <DatePicker
            selected={formData.startDate}
            onChange={(date) => handleDateChange('startDate', date)}
            minDate={new Date()}
            dateFormat="yyyy-MM-dd"
            className="date-input"
            required
          />
        </div>

        <div className="form-group">
          <label>End Date</label>
          <DatePicker
            selected={formData.endDate}
            onChange={(date) => handleDateChange('endDate', date)}
            minDate={formData.startDate || new Date()}
            dateFormat="yyyy-MM-dd"
            className="date-input"
            required
          />
        </div>

        <div className="form-group">
          <label>Reason</label>
          <textarea
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            rows="4"
            required
            placeholder="Please provide a reason for your leave request"
          />
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Request'}
        </button>
      </form>
    </div>
  );
};

export default ApplyLeave;


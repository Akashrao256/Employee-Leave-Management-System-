import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { getLeaveBalance } from '../../store/slices/leaveSlice';
import { useDispatch } from 'react-redux';
import './Profile.css';

const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { balance } = useSelector((state) => state.leaves);

  useEffect(() => {
    dispatch(getLeaveBalance());
  }, [dispatch]);

  return (
    <div className="profile">
      <h1>My Profile</h1>
      
      <div className="profile-card">
        <div className="profile-info">
          <h2>Personal Information</h2>
          <div className="info-item">
            <label>Name:</label>
            <span>{user?.name}</span>
          </div>
          <div className="info-item">
            <label>Email:</label>
            <span>{user?.email}</span>
          </div>
          <div className="info-item">
            <label>Role:</label>
            <span className="role-badge">{user?.role}</span>
          </div>
        </div>

        <div className="leave-balance-section">
          <h2>Leave Balance</h2>
          <div className="balance-grid">
            <div className="balance-item">
              <h3>Sick Leave</h3>
              <p className="balance-amount">{balance?.sickLeave || user?.leaveBalance?.sickLeave || 0} days</p>
            </div>
            <div className="balance-item">
              <h3>Casual Leave</h3>
              <p className="balance-amount">{balance?.casualLeave || user?.leaveBalance?.casualLeave || 0} days</p>
            </div>
            <div className="balance-item">
              <h3>Vacation</h3>
              <p className="balance-amount">{balance?.vacation || user?.leaveBalance?.vacation || 0} days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;


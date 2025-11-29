import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getEmployeeDashboard } from '../../store/slices/dashboardSlice';
import { getLeaveBalance } from '../../store/slices/leaveSlice';
import { toast } from 'react-toastify';
import './Dashboard.css';

const EmployeeDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { employeeData, loading } = useSelector((state) => state.dashboard);
  const { balance } = useSelector((state) => state.leaves);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getEmployeeDashboard());
    dispatch(getLeaveBalance());
  }, [dispatch]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <h1>Welcome, {user?.name}!</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Requests</h3>
          <p className="stat-number">{employeeData?.totalRequests || 0}</p>
        </div>
        <div className="stat-card pending">
          <h3>Pending</h3>
          <p className="stat-number">{employeeData?.pendingRequests || 0}</p>
        </div>
        <div className="stat-card approved">
          <h3>Approved</h3>
          <p className="stat-number">{employeeData?.approvedRequests || 0}</p>
        </div>
        <div className="stat-card rejected">
          <h3>Rejected</h3>
          <p className="stat-number">{employeeData?.rejectedRequests || 0}</p>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <h2>Leave Balance</h2>
          <div className="balance-cards">
            <div className="balance-card">
              <h4>Sick Leave</h4>
              <p>{balance?.sickLeave || employeeData?.leaveBalance?.sickLeave || 0} days</p>
            </div>
            <div className="balance-card">
              <h4>Casual Leave</h4>
              <p>{balance?.casualLeave || employeeData?.leaveBalance?.casualLeave || 0} days</p>
            </div>
            <div className="balance-card">
              <h4>Vacation</h4>
              <p>{balance?.vacation || employeeData?.leaveBalance?.vacation || 0} days</p>
            </div>
          </div>
          <button className="btn-primary" onClick={() => navigate('/apply-leave')}>
            Apply for Leave
          </button>
        </div>

        <div className="dashboard-section">
          <h2>Recent Requests</h2>
          {employeeData?.recentRequests?.length > 0 ? (
            <div className="requests-list">
              {employeeData.recentRequests.map((request) => (
                <div key={request._id} className="request-item">
                  <div className="request-info">
                    <span className="leave-type">{request.leaveType}</span>
                    <span className="request-dates">
                      {new Date(request.startDate).toLocaleDateString()} - {new Date(request.endDate).toLocaleDateString()}
                    </span>
                    <span className={`status-badge ${request.status}`}>{request.status}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No recent requests</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;


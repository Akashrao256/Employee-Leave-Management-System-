import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getManagerDashboard } from '../../store/slices/dashboardSlice';
import './Dashboard.css';

const ManagerDashboard = () => {
  const dispatch = useDispatch();
  const { managerData, loading } = useSelector((state) => state.dashboard);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getManagerDashboard());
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
          <p className="stat-number">{managerData?.totalRequests || 0}</p>
        </div>
        <div className="stat-card pending">
          <h3>Pending</h3>
          <p className="stat-number">{managerData?.pendingRequests || 0}</p>
        </div>
        <div className="stat-card approved">
          <h3>Approved</h3>
          <p className="stat-number">{managerData?.approvedRequests || 0}</p>
        </div>
        <div className="stat-card rejected">
          <h3>Rejected</h3>
          <p className="stat-number">{managerData?.rejectedRequests || 0}</p>
        </div>
        <div className="stat-card">
          <h3>Total Employees</h3>
          <p className="stat-number">{managerData?.totalEmployees || 0}</p>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <h2>Requests by Type</h2>
          <div className="type-stats">
            <div className="type-stat">
              <h4>Sick Leave</h4>
              <p>{managerData?.requestsByType?.sick || 0}</p>
            </div>
            <div className="type-stat">
              <h4>Casual Leave</h4>
              <p>{managerData?.requestsByType?.casual || 0}</p>
            </div>
            <div className="type-stat">
              <h4>Vacation</h4>
              <p>{managerData?.requestsByType?.vacation || 0}</p>
            </div>
          </div>
        </div>

        <div className="dashboard-section">
          <h2>Recent Requests</h2>
          {managerData?.recentRequests?.length > 0 ? (
            <div className="requests-list">
              {managerData.recentRequests.map((request) => (
                <div key={request._id} className="request-item">
                  <div className="request-info">
                    <span className="employee-name">{request.userId?.name}</span>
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

export default ManagerDashboard;


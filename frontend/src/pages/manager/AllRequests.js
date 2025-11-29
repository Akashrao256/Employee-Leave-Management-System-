import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllRequests } from '../../store/slices/leaveSlice';
import './AllRequests.css';

const AllRequests = () => {
  const dispatch = useDispatch();
  const { requests, loading } = useSelector((state) => state.leaves);

  useEffect(() => {
    dispatch(getAllRequests());
  }, [dispatch]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'approved';
      case 'rejected':
        return 'rejected';
      default:
        return 'pending';
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="all-requests">
      <h1>All Leave Requests</h1>
      
      {requests.length === 0 ? (
        <p className="no-requests">No leave requests found</p>
      ) : (
        <div className="requests-table">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Leave Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Total Days</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Manager Comment</th>
                <th>Applied On</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request) => (
                <tr key={request._id}>
                  <td className="employee-name">{request.userId?.name}</td>
                  <td className="leave-type">{request.leaveType}</td>
                  <td>{new Date(request.startDate).toLocaleDateString()}</td>
                  <td>{new Date(request.endDate).toLocaleDateString()}</td>
                  <td>{request.totalDays}</td>
                  <td className="reason-cell">{request.reason}</td>
                  <td>
                    <span className={`status-badge ${getStatusColor(request.status)}`}>
                      {request.status}
                    </span>
                  </td>
                  <td className="comment-cell">{request.managerComment || '-'}</td>
                  <td>{new Date(request.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AllRequests;


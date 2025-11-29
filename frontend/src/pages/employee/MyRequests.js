import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMyRequests, cancelLeave } from '../../store/slices/leaveSlice';
import { toast } from 'react-toastify';
import './MyRequests.css';

const MyRequests = () => {
  const dispatch = useDispatch();
  const { requests, loading } = useSelector((state) => state.leaves);

  useEffect(() => {
    dispatch(getMyRequests());
  }, [dispatch]);

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this leave request?')) {
      const result = await dispatch(cancelLeave(id));
      if (cancelLeave.fulfilled.match(result)) {
        toast.success('Leave request cancelled successfully');
        dispatch(getMyRequests());
      } else {
        toast.error('Failed to cancel leave request');
      }
    }
  };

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
    <div className="my-requests">
      <h1>My Leave Requests</h1>
      
      {requests.length === 0 ? (
        <p className="no-requests">No leave requests found</p>
      ) : (
        <div className="requests-table">
          <table>
            <thead>
              <tr>
                <th>Leave Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Total Days</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Manager Comment</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request) => (
                <tr key={request._id}>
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
                  <td>
                    {request.status === 'pending' && (
                      <button
                        className="btn-cancel"
                        onClick={() => handleCancel(request._id)}
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyRequests;


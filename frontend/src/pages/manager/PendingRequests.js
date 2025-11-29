import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getPendingRequests, approveLeave, rejectLeave } from '../../store/slices/leaveSlice';
import { toast } from 'react-toastify';
import './PendingRequests.css';

const PendingRequests = () => {
  const dispatch = useDispatch();
  const { requests, loading } = useSelector((state) => state.leaves);
  const [comment, setComment] = useState({});
  const [showModal, setShowModal] = useState({});

  useEffect(() => {
    dispatch(getPendingRequests());
  }, [dispatch]);

  const handleApprove = async (id) => {
    const result = await dispatch(approveLeave({
      id,
      managerComment: comment[id] || ''
    }));
    
    if (approveLeave.fulfilled.match(result)) {
      toast.success('Leave request approved');
      setShowModal({});
      setComment({});
      dispatch(getPendingRequests());
    } else {
      toast.error(result.payload || 'Failed to approve leave');
    }
  };

  const handleReject = async (id) => {
    if (!comment[id] || comment[id].trim() === '') {
      toast.error('Please provide a comment for rejection');
      return;
    }

    const result = await dispatch(rejectLeave({
      id,
      managerComment: comment[id]
    }));
    
    if (rejectLeave.fulfilled.match(result)) {
      toast.success('Leave request rejected');
      setShowModal({});
      setComment({});
      dispatch(getPendingRequests());
    } else {
      toast.error(result.payload || 'Failed to reject leave');
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="pending-requests">
      <h1>Pending Leave Requests</h1>
      
      {requests.length === 0 ? (
        <p className="no-requests">No pending requests</p>
      ) : (
        <div className="requests-grid">
          {requests.map((request) => (
            <div key={request._id} className="request-card">
              <div className="request-header">
                <h3>{request.userId?.name}</h3>
                <span className="leave-type">{request.leaveType}</span>
              </div>
              
              <div className="request-details">
                <div className="detail-item">
                  <label>Start Date:</label>
                  <span>{new Date(request.startDate).toLocaleDateString()}</span>
                </div>
                <div className="detail-item">
                  <label>End Date:</label>
                  <span>{new Date(request.endDate).toLocaleDateString()}</span>
                </div>
                <div className="detail-item">
                  <label>Total Days:</label>
                  <span>{request.totalDays}</span>
                </div>
                <div className="detail-item">
                  <label>Reason:</label>
                  <p className="reason">{request.reason}</p>
                </div>
              </div>

              {showModal[request._id] ? (
                <div className="comment-section">
                  <textarea
                    placeholder="Add a comment (required for rejection)"
                    value={comment[request._id] || ''}
                    onChange={(e) => setComment({ ...comment, [request._id]: e.target.value })}
                    rows="3"
                  />
                  <div className="action-buttons">
                    <button
                      className="btn-approve"
                      onClick={() => handleApprove(request._id)}
                    >
                      Approve
                    </button>
                    <button
                      className="btn-reject"
                      onClick={() => handleReject(request._id)}
                    >
                      Reject
                    </button>
                    <button
                      className="btn-cancel"
                      onClick={() => {
                        setShowModal({ ...showModal, [request._id]: false });
                        setComment({ ...comment, [request._id]: '' });
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="action-buttons">
                  <button
                    className="btn-approve"
                    onClick={() => setShowModal({ ...showModal, [request._id]: true })}
                  >
                    Approve
                  </button>
                  <button
                    className="btn-reject"
                    onClick={() => setShowModal({ ...showModal, [request._id]: true })}
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PendingRequests;


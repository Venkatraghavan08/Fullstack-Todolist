import React, { useEffect, useState } from 'react';

function AdminDashboard({ token }) {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/requests')
      .then(res => res.json())
      .then(setRequests);
  }, []);

  const approve = async (id) => {
    await fetch(`http://localhost:5000/api/requests/${id}`, { method: 'PUT' });
    setRequests(requests.map(r => r._id === id ? { ...r, status: 'approved' } : r));
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <h3>User Requests</h3>
      {requests.map(r => (
        <div key={r._id}>
          {r.type} - {r.message} - {r.status}
          {r.status === 'pending' && <button onClick={() => approve(r._id)}>Approve</button>}
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;

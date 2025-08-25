import React, { useEffect, useState } from 'react';

function UserDashboard({ token }) {
  const [tasks, setTasks] = useState([]);
  const [newRequest, setNewRequest] = useState('');

  useEffect(() => {
    // Replace with actual user ID decoding from token in real app
    const userId = JSON.parse(atob(token.split('.')[1])).id;
    fetch(`http://localhost:5000/api/tasks/${userId}`)
      .then(res => res.json())
      .then(setTasks);
  }, [token]);

  const submitRequest = async () => {
    const userId = JSON.parse(atob(token.split('.')[1])).id;
    await fetch('http://localhost:5000/api/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'leave', message: newRequest, createdBy: userId })
    });
    setNewRequest('');
  };

  return (
    <div>
      <h2>User Dashboard</h2>
      <h3>Tasks</h3>
      {tasks.map(t => (
        <div key={t._id}>
          {t.description} - {t.status}
        </div>
      ))}
      <h3>Request</h3>
      <input placeholder="Request message" value={newRequest} onChange={(e) => setNewRequest(e.target.value)} />
      <button onClick={submitRequest}>Submit Request</button>
    </div>
  );
}

export default UserDashboard;

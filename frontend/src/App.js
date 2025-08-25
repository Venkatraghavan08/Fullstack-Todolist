import React, { useState } from 'react';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';

function App() {
  const [role, setRole] = useState(null);
  const [token, setToken] = useState(null);

  if (!role) {
    return <Login setRole={setRole} setToken={setToken} />;
  }

  if (role === 'admin') return <AdminDashboard token={token} />;
  if (role === 'user') return <UserDashboard token={token} />;
}

export default App;

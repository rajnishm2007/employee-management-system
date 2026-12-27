import React, { useContext } from 'react';
import Login from './components/Auth/Login';
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import { AuthContext } from './context/AuthProvider';

const App = () => {
  const { loggedInUser, handleLogin, handleLogout, isLoading } = useContext(AuthContext);

  const onLogin = (email, password) => {
    console.log('Login attempt for:', email);
    const success = handleLogin(email, password);
    if (!success) {
      alert('Invalid credentials');
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!loggedInUser) {
    return <Login handleLogin={onLogin} />;
  }

  if (loggedInUser.role === 'admin') {
    return <AdminDashboard handleLogout={handleLogout} />;
  }

  return <EmployeeDashboard data={loggedInUser} handleLogout={handleLogout} />;

  if (isLoading) return <div>Loading...</div>;

  if (!loggedInUser) return <Login handleLogin={handleLogin} />;

  if (loggedInUser.role === 'admin') return <AdminDashboard handleLogout={handleLogout} />;

  if (loggedInUser.role === 'employee')
    return <EmployeeDashboard data={loggedInUser} handleLogout={handleLogout} />;

  return null;
};

export default App;








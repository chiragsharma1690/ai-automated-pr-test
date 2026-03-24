import React from 'react';
import { useNavigate } from 'react-router-dom';
import Login from '../components/Login';

const LoginPage = () => {
  const navigate = useNavigate();

  const onSubmit = (data) => {
    // Mock login logic
    if (data.email === 'user@example.com' && data.password === 'password') {
      localStorage.setItem('authToken', 'mocked-token');
      navigate('/dashboard');
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <Login onSubmit={onSubmit} />
    </div>
  );
};

export default LoginPage;
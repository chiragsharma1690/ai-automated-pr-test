import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    // Mock API call
    if (data.email === 'user@example.com' && data.password === 'password') {
      localStorage.setItem('authToken', 'mocked_token');
      navigate('/');
    } else {
      alert('Invalid Credentials');
    }
    setLoading(false);
  };

  return (
    <div id="loginForm">
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Email:</label>
          <input {...register("email", { required: true, pattern: /^\S+@\S+\.\S+$/ })} />
          {errors.email && <span>This field is required and must be a valid email</span>}
        </div>
        <div>
          <label>Password:</label>
          <input type="password" {...register("password", { required: true })} />
          {errors.password && <span>This field is required</span>}
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;

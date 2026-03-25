import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    // Mock API call
    setTimeout(() => {
      localStorage.setItem('authToken', 'mocked-token');
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Email:</label>
          <input type="email" {...register('email', { required: true, pattern: /^\S+@\S+\.\S+$/ })} />
          {errors.email && <p>Email is required and must be a valid email address.</p>}
        </div>
        <div>
          <label>Password:</label>
          <input type="password" {...register('password', { required: true, minLength: 6 })} />
          {errors.password && <p>Password is required and must be at least 6 characters long.</p>}
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginForm;

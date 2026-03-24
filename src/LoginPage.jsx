```javascript
import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './authContext';

const LoginPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const { login } = useAuth();

  const onSubmit = (data) => {
    // Mock API call
    setTimeout(() => {
      login('mockedToken');
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div id="login-form">
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Email:</label>
          <input {...register('email', { required: true, pattern: /^\S+@\S+\.\S+$/ })} />
          {errors.email && <p>Email is required and must be a valid email.</p>}
        </div>
        <div>
          <label>Password:</label>
          <input type="password" {...register('password', { required: true })} />
          {errors.password && <p>Password is required.</p>}
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginPage;
```
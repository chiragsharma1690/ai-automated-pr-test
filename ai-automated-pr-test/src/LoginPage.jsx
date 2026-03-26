import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import authContext from './authContext';

const LoginPage = () => {
  const [error, setError] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { setAuthStatus } = React.useContext(authContext);

  const onSubmit = (data) => {
    // Mock API call
    if (data.email === 'test@example.com' && data.password === 'password') {
      localStorage.setItem('authToken', 'mocked_token');
      setAuthStatus(true);
    } else {
      setError('Invalid Credentials');
    }
  };

  return (
    <div id="loginForm">
      <h2>Login</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="email"
          {...register('email', { required: true })}
          placeholder="Email"
        />
        {errors.email && <span>Email is required</span>}
        <br />
        <input
          type="password"
          {...register('password', { required: true })}
          placeholder="Password"
        />
        {errors.password && <span>Password is required</span>}
        <br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginPage;

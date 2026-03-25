import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await axios.post('https://api.example.com/login', data);
      localStorage.setItem('token', response.data.token);
      window.location.href = '/';
    } catch (err) {
      setError(err.response ? err.response.data.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Login</h1>
      {error && <p>{error}</p>}
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" {...register('email', { required: true, pattern: /^\S+@\S+\.\S+$/ })} />
        {errors.email && <p>Email is required and must be a valid email address</p>}
        <br />
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" {...register('password', { required: true })} />
        {errors.password && <p>Password is required</p>}
        <br />
        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Submit'}
        </button>
      </form>
    </div>
  );
};

export default Login;

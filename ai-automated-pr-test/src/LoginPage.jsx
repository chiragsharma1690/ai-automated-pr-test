import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import authContext from './authContext.js';

function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const { login } = React.useContext(authContext);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await login(data.email, data.password);
      setLoading(false);
    } catch (error) {
      console.error('Login failed:', error);
      setLoading(false);
    }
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
}

export default LoginPage;

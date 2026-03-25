import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import authContext from './authContext';

function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const { setAuthStatus } = React.useContext(authContext);

  const onSubmit = async (data) => {
    setLoading(true);
    // Mock API call
    if (data.email === 'user@example.com' && data.password === 'password') {
      localStorage.setItem('authToken', 'mocked_token');
      setAuthStatus(true);
    } else {
      alert('Invalid Credentials');
    }
    setLoading(false);
  };

  return (
    <div id="loginForm">
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="email" {...register("email", { required: true, pattern: /^\S+@\S+\.\S+$/ })} placeholder="Email" />
        {errors.email && <p>Email is required and must be a valid email address.</p>}
        <input type="password" {...register("password", { required: true })} placeholder="Password" />
        {errors.password && <p>Password is required.</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;

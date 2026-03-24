```jsx
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from './AuthProvider';

const LoginPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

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
    <div id="login-form">
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Email:</label>
          <input {...register("email", { required: true, pattern: /^\S+@\S+\.\S+$/ })} />
          {errors.email && <p>Error: Email is required and must be a valid email address.</p>}
        </div>
        <div>
          <label>Password:</label>
          <input type="password" {...register("password", { required: true })} />
          {errors.password && <p>Error: Password is required.</p>}
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
```
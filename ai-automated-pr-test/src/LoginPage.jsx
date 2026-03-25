import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import authContext from './authContext.js';

function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const { setAuthStatus } = React.useContext(authContext);

  const onSubmit = async (data) => {
    setLoading(true);
    // Mock API call
    if (data.email === 'test@example.com' && data.password === 'password') {
      localStorage.setItem('authToken', 'mocked_token');
      setAuthStatus(true);
      setLoading(false);
    } else {
      alert('Invalid Credentials');
      setLoading(false);
    }
  };

  return (
    <div id="loginForm" className="flex justify-center items-center h-screen">
      <form onSubmit={handleSubmit(onSubmit)} className="p-4 border rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <div className="mb-4">
          <label htmlFor="email" className="block text-gray-700">Email</label>
          <input type="email" id="email" {...register('email', { required: true, pattern: /^\S+@\S+\.\S+$/ })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" />
          {errors.email && <p className="text-red-500">Email is required and must be a valid email address.</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block text-gray-700">Password</label>
          <input type="password" id="password" {...register('password', { required: true })} className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:border-blue-500" />
          {errors.password && <p className="text-red-500">Password is required.</p>}
        </div>
        <button type="submit" disabled={loading} className={`bg-blue-500 text-white px-4 py-2 rounded-lg w-full ${loading ? 'opacity-75 cursor-not-allowed' : ''}`}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;

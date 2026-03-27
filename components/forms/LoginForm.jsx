'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { LogIn } from 'lucide-react';
import FormWrapper from './FormWrapper';
import Input from './Input';
import Button from './Button';

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Invalid credentials');
      }

      console.log('Logged in successfully:', data);
      localStorage.setItem('user', JSON.stringify(data.user || data));
      window.location.href = '/dashboard';
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormWrapper 
      title="Welcome Back" 
      subtitle="Sign in to your account to manage your appointments"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Email Address"
          id="email"
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <div className="space-y-1">
          <Input
            label="Password"
            id="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <div className="flex justify-end">
            <Link href="/forgot-password" size="sm" className="text-sm font-medium text-blue-600 hover:text-blue-500 underline underline-offset-4">
              Forgot password?
            </Link>
          </div>
        </div>
        
        {error && <p className="text-red-500 text-sm bg-red-50 p-3 rounded-lg border border-red-100 text-center">{error}</p>}

        <Button type="submit" loading={loading} className="py-3 text-lg h-14">
          SIGN IN
        </Button>

        <p className="text-center text-sm text-gray-600 mt-8">
          Don't have an account?{' '}
          <Link href="/register" className="font-bold text-blue-600 hover:underline">
            Create new account
          </Link>
        </p>
      </form>
    </FormWrapper>
  );
};

export default LoginForm;

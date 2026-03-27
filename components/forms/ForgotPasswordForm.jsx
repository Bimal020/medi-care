'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, CheckCircle, ArrowLeft } from 'lucide-react';
import FormWrapper from './FormWrapper';
import Input from './Input';
import Button from './Button';

const ForgotPasswordForm = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Logic for forgot password API call will go here
    console.log('Reset link requested for:', email);
    
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <FormWrapper 
        title="Check your email" 
        subtitle={`We've sent a password reset link to ${email}`}
      >
        <div className="flex flex-col items-center text-center space-y-6 pt-4">
          <div className="bg-green-100 p-4 rounded-full">
            <CheckCircle className="text-green-600 h-10 w-10" />
          </div>
          <p className="text-sm text-gray-600">
            Didn't receive the email? Check your spam folder or try another email address.
          </p>
          <Button onClick={() => setSubmitted(false)} variant="outline" className="w-full">
            Resend Email
          </Button>
          <Link href="/login" className="flex items-center text-sm font-bold text-blue-600 hover:underline">
            <ArrowLeft size={16} className="mr-2" />
            Back to Login
          </Link>
        </div>
      </FormWrapper>
    );
  }

  return (
    <FormWrapper 
      title="Forgot Password?" 
      subtitle="No worries! Enter your email and we'll send you reset instructions."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Email Address"
          id="email"
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        
        <div className="pt-2">
          <Button type="submit" loading={loading} className="py-2.5 text-base h-12">
            SEND RESET LINK
          </Button>
        </div>

        <p className="text-center text-sm text-gray-600 mt-8">
          Remember your password?{' '}
          <Link href="/login" className="font-bold text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </FormWrapper>
  );
};

export default ForgotPasswordForm;

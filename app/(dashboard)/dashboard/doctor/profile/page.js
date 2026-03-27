'use client';

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import ProfileForm from '@/components/doctor/ProfileForm';
import { ArrowLeft, User, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const DoctorProfilePage = () => {
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch('/api/doctors/me');
        if (res.ok) {
          const data = await res.json();
          setDoctor(data);
        } else if (res.status === 404) {
           // No profile yet, that's fine for the form
           setDoctor(null);
        } else {
           throw new Error('Failed to fetch profile');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSave = async (formData) => {
    // Determine if we need to POST (create) or PUT (update)
    const method = doctor ? 'PUT' : 'POST';
    const url = doctor ? '/api/doctors/me' : '/api/doctors';
    
    // If creating, we need the userId from the authenticated user
    let body = { ...formData };
    if (!doctor) {
      const userRes = await fetch('/api/auth/me');
      const userData = await userRes.json();
      body.userId = userData.id;
    }

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || 'Failed to save profile');
    }

    const savedDoctor = await res.json();
    setDoctor(savedDoctor);
    
    // If it was a new profile, redirect back to dashboard after a bit
    if (method === 'POST') {
       setTimeout(() => router.push('/dashboard/doctor'), 2000);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8 pb-20">
        <div className="flex items-center justify-between">
          <Link href="/dashboard/doctor" className="flex items-center text-sm font-bold text-gray-400 hover:text-blue-600 transition-colors group">
            <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Dashboard
          </Link>
          <div className="flex items-center space-x-2 text-emerald-500 bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100">
             <ShieldCheck size={16} />
             <span className="text-[10px] font-bold uppercase tracking-widest">Verified Specialist</span>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm">
          <div className="mb-12">
            <h1 className="text-3xl font-black text-gray-900 tracking-tighter mb-2">Professional Profile</h1>
            <p className="text-gray-500 font-medium tracking-tight">Manage your public information and consultation details.</p>
          </div>

          <ProfileForm initialData={doctor} onSave={handleSave} />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DoctorProfilePage;

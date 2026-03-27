'use client';

import React, { useEffect, useState } from 'react';
import AppointmentForm from '@/components/appointment/AppointmentForm';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function BookAppointmentPage() {
  const [doctors, setDoctors] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Get current user
        const userRes = await fetch('/api/auth/me');
        if (!userRes.ok) throw new Error('Auth failed');
        const userData = await userRes.json();
        setUser(userData);

        // 2. Get doctors
        const docRes = await fetch('/api/doctors');
        if (!docRes.ok) throw new Error('Fetch doctors failed');
        const docData = await docRes.json();
        setDoctors(docData);
      } catch (error) {
        console.error('Error fetching booking data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center space-y-4">
            <div className="h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-500 font-bold animate-pulse">Loading booking system...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link 
              href="/appointments" 
              className="h-12 w-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-gray-400 hover:text-blue-600 hover:border-blue-100 hover:shadow-lg transition-all"
            >
              <ArrowLeft size={20} />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Book Appointment</h1>
              <p className="text-sm text-gray-500 mt-1">Schedule a visit with your preferred specialist</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="relative z-10">
            <AppointmentForm doctors={doctors} patientId={user?.id} />
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-full blur-3xl -mr-32 -mt-32 opacity-50" />
        </div>
      </div>
    </DashboardLayout>
  );
}

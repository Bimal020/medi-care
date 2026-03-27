'use client';

import React, { useEffect, useState } from 'react';
import AppointmentCard from '@/components/appointment/AppointmentCard';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import Link from 'next/link';
import { Calendar, Plus } from 'lucide-react';

export default function AppointmentsListPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Get current user
        const userRes = await fetch('/api/auth/me');
        if (!userRes.ok) throw new Error('Auth failed');
        const userData = await userRes.json();
        setUser(userData);

        // 2. Get appointments
        const appRes = await fetch(`/api/appointments?userId=${userData.id}`);
        if (!appRes.ok) throw new Error('Fetch failed');
        const appData = await appRes.json();
        setAppointments(appData);
      } catch (error) {
        console.error('Error fetching data:', error);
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
            <p className="text-gray-500 font-bold animate-pulse">Loading your schedule...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">My Appointments</h1>
            <p className="text-sm text-gray-500 mt-1">Manage and track your medical visits</p>
          </div>
          <Link 
            href="/appointments/book" 
            className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-200 transition-all active:scale-95 group"
          >
            <Plus size={20} className="group-hover:rotate-90 transition-transform" />
            <span>Book New Appointment</span>
          </Link>
        </div>

        {appointments.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[40px] border border-gray-100 shadow-sm">
            <div className="h-24 w-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
              <Calendar size={48} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No appointments yet</h3>
            <p className="text-gray-500 mb-8 max-w-sm mx-auto">You haven't booked any medical visits yet. Start by finding a specialist.</p>
            <Link 
              href="/appointments/book" 
              className="text-white bg-blue-600 px-8 py-3 rounded-2xl font-bold hover:bg-blue-700 transition-colors"
            >
              Book your first visit
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {appointments.map(app => (
              <AppointmentCard key={app.id} appointment={app} />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

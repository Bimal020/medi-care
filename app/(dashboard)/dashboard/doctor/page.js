'use client';

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import StatCard from '@/components/dashboard/StatCard';
import AppointmentCard from '@/components/dashboard/AppointmentCard';
import Link from 'next/link';
import { 
  Users, 
  Calendar, 
  DollarSign, 
  ArrowRight,
  User,
  Clock,
  Settings,
  Plus
} from 'lucide-react';

const DoctorDashboard = () => {
  const [data, setData] = useState({
    doctor: null,
    appointments: [],
    loading: true,
    error: ''
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch doctor profile
        const profileRes = await fetch('/api/doctors/me');
        if (profileRes.status === 404) {
           setData(prev => ({ ...prev, loading: false, error: 'NO_PROFILE' }));
           return;
        }
        if (!profileRes.ok) throw new Error('Failed to fetch profile');
        const doctorData = await profileRes.json();

        // Fetch appointments for this doctor
        const appRes = await fetch(`/api/appointments?doctorId=${doctorData.id}`);
        if (!appRes.ok) throw new Error('Failed to fetch appointments');
        const appointmentsData = await appRes.json();

        setData({
          doctor: doctorData,
          appointments: appointmentsData,
          loading: false,
          error: ''
        });
      } catch (err) {
        console.error('Dashboard Load Error:', err);
        setData(prev => ({ ...prev, loading: false, error: err.message }));
      }
    };

    fetchDashboardData();
  }, []);

  if (data.loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center space-y-4">
            <div className="h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-500 font-bold animate-pulse">Loading dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (data.error === 'NO_PROFILE') {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto mt-20 p-12 bg-white rounded-[40px] shadow-xl border border-blue-50 text-center">
          <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8">
            <User size={40} />
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tighter">Complete Your Profile</h2>
          <p className="text-gray-500 mb-10 leading-relaxed font-medium">
            You're registered as a doctor, but you haven't set up your professional profile yet. 
            Add your bio, hospital, and fees to start receiving appointments.
          </p>
          <Link href="/dashboard/doctor/profile" className="inline-flex items-center px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
            Setup Profile <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const stats = [
    { 
      title: 'Total Patients', 
      value: new Set(data.appointments.map(a => a.userId)).size.toString(), 
      unit: 'Unique', 
      icon: Users, 
      colorClass: 'bg-blue-600', 
      trend: 'Patients' 
    },
    { 
      title: 'Appointments', 
      value: data.appointments.filter(a => a.status === 'PENDING' || a.status === 'APPROVED').length.toString(), 
      unit: 'Today', 
      icon: Calendar, 
      colorClass: 'bg-emerald-500', 
      trend: 'Upcoming' 
    },
    { 
      title: 'Daily Earnings', 
      value: (data.appointments.filter(a => a.status === 'COMPLETED').length * (data.doctor.consultationFee || 0)).toString(), 
      unit: 'Estimated', 
      icon: DollarSign, 
      colorClass: 'bg-rose-500', 
      trend: 'Revenue' 
    },
  ];

  const upcomingAppointments = data.appointments
    .filter(a => a.status === 'PENDING' || a.status === 'APPROVED')
    .slice(0, 5);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-10 pb-20">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tighter">Hello, Dr. {data.doctor.user.name}</h1>
            <p className="text-gray-500 font-medium tracking-tight">Here's what's happening today.</p>
          </div>
          <Link href="/dashboard/doctor/profile" className="p-4 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-blue-600 hover:shadow-lg transition-all">
            <Settings size={20} />
          </Link>
        </div>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} />
          ))}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Appointment Queue */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex justify-between items-end">
              <h3 className="text-xl font-bold text-gray-900 tracking-tight">Today's Queue</h3>
              <Link href="/appointments" className="text-xs font-bold text-blue-600 flex items-center hover:underline uppercase tracking-widest">
                View Full Calendar <ArrowRight size={14} className="ml-1" />
              </Link>
            </div>
            
            <div className="space-y-4">
              {upcomingAppointments.length === 0 ? (
                <div className="p-20 bg-white rounded-[40px] border border-dashed border-gray-200 text-center">
                  <div className="w-16 h-16 bg-gray-50 text-gray-300 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Clock size={32} />
                  </div>
                  <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">No pending appointments</p>
                  <button className="mt-6 text-sm font-bold text-blue-600 hover:underline">Check availability settings</button>
                </div>
              ) : (
                upcomingAppointments.map((app, i) => (
                  <AppointmentCard key={i} appointment={app} isDoctorView={true} />
                ))
              )}
            </div>
          </div>

          {/* Quick Actions & Tips */}
          <div className="space-y-10">
            <section className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
              <h3 className="font-bold text-lg text-gray-900 mb-6 tracking-tight">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-4">
                <Link href="/dashboard/doctor/availability" className="flex flex-col items-center justify-center p-6 bg-blue-50 text-blue-600 rounded-3xl hover:bg-blue-600 hover:text-white transition-all group">
                   <Calendar className="mb-2 group-hover:scale-110 transition-transform" />
                   <span className="text-[10px] font-bold uppercase tracking-widest">Schedule</span>
                </Link>
                <button className="flex flex-col items-center justify-center p-6 bg-gray-50 text-gray-400 rounded-3xl hover:bg-gray-900 hover:text-white transition-all group">
                   <Plus className="mb-2 group-hover:scale-110 transition-transform" />
                   <span className="text-[10px] font-bold uppercase tracking-widest">Add Notebar</span>
                </button>
              </div>
            </section>

            <section className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-8 rounded-[40px] shadow-xl shadow-indigo-100 relative overflow-hidden group">
              <h3 className="font-bold text-lg text-white mb-6 relative z-10">Weekly Insight</h3>
              <div className="relative z-10 space-y-4">
                <div className="p-5 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-sm">
                   <p className="text-xs text-indigo-50 leading-relaxed font-medium">
                     Your patient volume is up <strong>12%</strong> compared to last week. Thursday is your busiest day.
                   </p>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-16 -mt-16" />
            </section>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DoctorDashboard;

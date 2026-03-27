'use client';

import React from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import StatCard from '@/components/dashboard/StatCard';
import AppointmentCard from '@/components/dashboard/AppointmentCard';
import Link from 'next/link';
import { 
  Heart, 
  Clock, 
  CheckCircle, 
  ArrowRight,
  User,
  History,
  PlusCircle,
  FileText,
  Activity
} from 'lucide-react';

const DashboardPage = () => {
  const [appointments, setAppointments] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [user, setUser] = React.useState(null);

  const [doctors, setDoctors] = React.useState([]);

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const userRes = await fetch('/api/auth/me');
        if (!userRes.ok) throw new Error('Auth failed');
        const userData = await userRes.json();
        setUser(userData);

        const appRes = await fetch(`/api/appointments?userId=${userData.id}`);
        const appData = await appRes.json();
        setAppointments(appData);

        const drRes = await fetch('/api/doctors?limit=4');
        const drData = await drRes.json();
        setDoctors(drData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    { 
      title: 'Appointments', 
      value: appointments.filter(a => a.status === 'PENDING' || a.status === 'APPROVED').length.toString(), 
      unit: 'Upcoming', 
      icon: Clock, 
      colorClass: 'bg-blue-600', 
      trend: 'Real-time' 
    },
    { 
      title: 'Consultations', 
      value: appointments.filter(a => a.status === 'COMPLETED').length.toString(), 
      unit: 'Total', 
      icon: CheckCircle, 
      colorClass: 'bg-emerald-500', 
      trend: 'History' 
    },
    { 
      title: 'Heart Rate', 
      value: '72', 
      unit: 'BPM', 
      icon: Heart, 
      colorClass: 'bg-rose-500', 
      trend: 'Stable' 
    },
  ];

  const upcomingAppointments = appointments
    .filter(a => a.status === 'PENDING' || a.status === 'APPROVED')
    .slice(0, 3);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center space-y-4">
            <div className="h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-500 font-bold animate-pulse">Synchronizing health data...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-10 pb-20">
        
        {/* Overview Stats */}
        <section>
          <div className="flex justify-between items-end mb-6">
            <h3 className="text-xl font-bold text-gray-900 tracking-tight">Overview</h3>
            <Link href="/appointments" className="text-xs font-bold text-blue-600 flex items-center hover:underline uppercase tracking-widest">
              View All <ArrowRight size={14} className="ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <StatCard key={i} {...stat} />
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Main Content Area: Charts and History */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Health Activity Chart Placeholder */}
            <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm relative overflow-hidden group">
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">Health Activity</h3>
                  <p className="text-xs text-gray-400 font-medium">Your physical activity over the last 7 days</p>
                </div>
                <div className="flex bg-gray-50/50 p-1 rounded-2xl border border-gray-100">
                  <button className="px-4 py-1.5 text-[10px] font-bold text-gray-400 hover:text-blue-600 transition-colors">Day</button>
                  <button className="px-4 py-1.5 text-[10px] font-bold bg-white text-blue-600 rounded-xl shadow-sm border border-gray-100/50">Weekly</button>
                  <button className="px-4 py-1.5 text-[10px] font-bold text-gray-400 hover:text-blue-600 transition-colors">Monthly</button>
                </div>
              </div>
              
              <div className="h-64 flex items-end justify-between px-2">
                {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                  <div key={i} className="w-10 group/bar relative flex flex-col items-center">
                    <div className="absolute -top-10 bg-gray-900 text-white text-[10px] py-1.5 px-3 rounded-xl opacity-0 group-hover/bar:opacity-100 transition-all duration-300 mb-2 whitespace-nowrap shadow-xl">
                      {h*12} kcal
                    </div>
                    <div 
                      className="w-full bg-blue-50/50 rounded-2xl group-hover/bar:bg-blue-600 transition-all duration-500 cursor-pointer border border-blue-50/20"
                      style={{ height: `${h}%` }}
                    />
                    <span className="text-[10px] font-bold text-gray-400 mt-4 uppercase tracking-widest">
                      {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'][i]}
                    </span>
                  </div>
                ))}
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/30 rounded-full blur-3xl -mr-16 -mt-16 opacity-50" />
            </div>

            {/* Recommended Doctors Table */}
            <div>
              <div className="flex justify-between items-end mb-6">
                <h3 className="text-xl font-bold text-gray-900 tracking-tight">Recommended Doctors</h3>
                <button className="text-xs font-bold text-blue-600 flex items-center hover:underline uppercase tracking-widest">
                  See All
                </button>
              </div>
              <div className="overflow-hidden bg-white rounded-[40px] border border-gray-100 shadow-sm relative">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-50 bg-gray-50/30">
                      <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">Doctor</th>
                      <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-center">Specialty</th>
                      <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-center">Status</th>
                      <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doctors.map((dr, i) => (
                      <tr key={dr.id} className="hover:bg-gray-50/50 transition-colors group">
                        <td className="px-8 py-5">
                          <div className="flex items-center space-x-4">
                            <div className="h-12 w-12 bg-blue-50 rounded-2xl overflow-hidden flex items-center justify-center text-blue-600 border-2 border-white shadow-sm transition-all duration-300 group-hover:scale-110">
                              {dr.avatarUrl ? (
                                <img src={dr.avatarUrl} alt={dr.user?.name || 'Doctor'} className="h-full w-full object-cover" />
                              ) : (
                                <User size={20} />
                              )}
                            </div>
                            <span className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                               Dr. {dr.user?.name?.split(' ').pop() || 'Doctor'}
                            </span>
                          </div>
                        </td>
                        <td className="px-8 py-5 text-center">
                          <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-4 py-1.5 rounded-xl border border-blue-100/50">
                            {dr.specializations?.[0]?.name || 'Specialist'}
                          </span>
                        </td>
                        <td className="px-8 py-5 text-center">
                          <div className="flex items-center justify-center space-x-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-sm shadow-emerald-200 animate-pulse"></div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Available</span>
                          </div>
                        </td>
                        <td className="px-8 py-5 text-right">
                          <Link 
                            href={`/doctors/${dr.id}`}
                            className="inline-block bg-gray-900 text-white hover:bg-blue-600 px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-gray-200 hover:shadow-blue-100"
                          >
                            Consult
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Schedule and Tips */}
          <div className="space-y-10">
            <section>
              <div className="flex justify-between items-end mb-6">
                <h3 className="text-xl font-bold text-gray-900 tracking-tight">Upcoming</h3>
                <Link href="/appointments" className="p-2 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-blue-600 hover:shadow-md transition-all">
                  <History size={18} />
                </Link>
              </div>
              <div className="space-y-4">
                {upcomingAppointments.length === 0 ? (
                  <div className="p-10 bg-white rounded-[32px] border border-dashed border-gray-200 text-center">
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">No activities</p>
                  </div>
                ) : (
                  upcomingAppointments.map((app, i) => (
                    <AppointmentCard key={i} appointment={app} />
                  ))
                )}
              </div>
            </section>

            <section className="bg-gradient-to-br from-blue-600 to-blue-700 p-8 rounded-[40px] shadow-xl shadow-blue-100 relative overflow-hidden group">
              <h3 className="font-bold text-lg text-white mb-6 relative z-10">Health Insights</h3>
              <div className="relative z-10 space-y-4">
                <div className="p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-sm flex items-start space-x-4">
                  <div className="h-8 w-8 bg-white/20 rounded-xl flex items-center justify-center text-blue-50 shrink-0">
                    <Activity size={18} />
                  </div>
                  <p className="text-xs text-blue-50 leading-relaxed font-medium">
                    Drink 2L of water today to improve focus and energy.
                  </p>
                </div>
              </div>
              <PlusCircle className="absolute -bottom-4 -right-4 h-32 w-32 text-white/5 transform rotate-12 group-hover:scale-110 transition-transform" />
            </section>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;

'use client';

nimport React from 'react';
import { MapPin, Award, Star, Clock, DollarSign, MessageSquare, Calendar, ChevronRight, User } from 'lucide-react';

const DoctorProfile = ({ doctor }) => {
  const { id, userId, user, specializations, bio, experience, hospital, consultationFee, avatarUrl } = doctor;
  const specialty = specializations?.[0]?.name || 'Specialist';

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      {/* Header Profile Section */}
      <div className="bg-white rounded-[50px] border border-gray-100 p-12 shadow-sm relative overflow-hidden group">
        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-12">
          {/* Portrait */}
          <div className="relative">
            <div className="h-48 w-48 bg-blue-100 rounded-[40px] overflow-hidden border-8 border-white shadow-2xl group-hover:scale-105 transition-transform duration-700 flex items-center justify-center text-blue-600">
              {avatarUrl ? (
                <img src={avatarUrl} alt={user?.name} className="h-full w-full object-cover" />
              ) : (
                <User size={64} />
              )}
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white px-6 py-2 rounded-2xl shadow-xl border border-gray-100 flex items-center space-x-2">
              <div className="h-2.5 w-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">Online</span>
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 text-center md:text-left pt-4">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-6">
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-5 py-2 rounded-xl border border-blue-100/50">
                {specialty}
              </span>
              <div className="flex items-center text-amber-400 bg-amber-50 px-4 py-1.5 rounded-xl border border-amber-100">
                <Star size={14} fill="currentColor" className="mr-1" />
                <span className="text-xs font-black">4.9</span>
              </div>
            </div>
            <h1 className="text-5xl font-black text-gray-900 tracking-tighter mb-4">
              Dr. {user?.name}
            </h1>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-8 text-gray-500 font-bold tracking-tight mb-8">
              <div className="flex items-center">
                <MapPin size={18} className="mr-2 text-rose-400" /> {hospital || 'MedConnect Premium'}
              </div>
              <div className="flex items-center">
                <Award size={18} className="mr-2 text-blue-400" /> {experience || 8}+ Years Exp.
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-10 py-5 bg-blue-600 text-white font-black uppercase tracking-widest rounded-3xl hover:bg-blue-700 shadow-2xl shadow-blue-200 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center">
                <Calendar size={20} className="mr-3" /> Book Appointment
              </button>
              <button
                onClick={async () => {
                  try {
                    const res = await fetch('/api/conversations', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ otherUserId: userId }),
                    });
                    if (res.ok) window.location.href = '/dashboard/messages';
                  } catch (err) {
                    console.error(err);
                  }
                }}
                className="px-10 py-5 bg-white text-gray-900 border-2 border-gray-100 font-black uppercase tracking-widest rounded-3xl hover:border-blue-600 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center group/msg"
              >
                <MessageSquare size={20} className="mr-3 text-blue-600 group-hover/msg:scale-110 transition-transform" /> Message
              </button>
            </div>
          </div>
        </div>

        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/30 rounded-full blur-3xl -mr-32 -mt-32 opacity-50" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left: Bio and Details */}
        <div className="lg:col-span-2 space-y-10">
          <div className="bg-white rounded-[40px] border border-gray-100 p-10 shadow-sm">
            <h3 className="text-xl font-black text-gray-900 tracking-tighter mb-6 flex items-center">
              Biography <ChevronRight size={20} className="ml-2 text-blue-600" />
            </h3>
            <p className="text-gray-500 font-medium leading-[1.8] tracking-tight">
              {bio || `Dr. ${user?.name} is a highly accomplished ${specialty} with over ${experience || 8} years of experience in providing exceptional medical care. Known for a patient-centric approach and clinical excellence, Dr. ${user?.name.split(' ').pop()} has helped thousands of patients achieve better health outcomes through personalized treatment plans and cutting-edge medical practices.`}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-[40px] p-8 text-white shadow-xl shadow-emerald-100 relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="font-black uppercase tracking-widest text-[10px] text-emerald-100 mb-2">Consultation Fee</h4>
                <p className="text-4xl font-black">${consultationFee || 100}</p>
                <p className="text-xs font-bold text-emerald-100 mt-2">Insurance accepted for most plans.</p>
              </div>
              <DollarSign size={80} className="absolute -bottom-4 -right-4 text-white/10" />
            </div>
            <div className="bg-white rounded-[40px] border border-gray-100 p-8 shadow-sm flex items-center gap-6">
              <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                <Clock size={32} />
              </div>
              <div>
                <h4 className="font-black uppercase tracking-widest text-[10px] text-gray-400 mb-1">Availability</h4>
                <p className="text-lg font-black text-gray-900 tracking-tight">Mon - Fri, 09:00 - 17:00</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Quick Stats/Actions */}
        <div className="space-y-10">
          <div className="bg-gray-900 rounded-[40px] p-10 text-white shadow-2xl shadow-gray-200 relative overflow-hidden">
            <h3 className="text-xl font-black tracking-tighter mb-8">Patient Statistics</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Satisfied Patients</span>
                <span className="text-2xl font-black">2.5k+</span>
              </div>
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Review Score</span>
                <div className="flex items-center">
                  <Star size={18} fill="currentColor" className="text-amber-400 mr-2" />
                  <span className="text-2xl font-black">4.9</span>
                </div>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Successful Cases</span>
                <span className="text-2xl font-black">1.8k+</span>
              </div>
            </div>
            <Star className="absolute -bottom-10 -left-10 h-48 w-48 text-white/5 transform rotate-12" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;

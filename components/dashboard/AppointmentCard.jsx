'use client';

import React from 'react';
import { Calendar, Clock, MapPin, MoreHorizontal, User, FileText } from 'lucide-react';

const AppointmentCard = ({ appointment, isDoctorView = false }) => {
  const { doctor, user, appointmentDate, appointmentTime, status } = appointment;
  
  const displayName = isDoctorView 
    ? (user?.name || 'Patient') 
    : (doctor?.user?.name || appointment.doctorName || 'Doctor');
    
  const subText = isDoctorView
    ? (user?.email || 'Patient Records')
    : (doctor?.specializations?.[0]?.name || appointment.specialty || 'Specialist');

  const dateStr = appointmentDate ? new Date(appointmentDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : (appointment.date || '');
  const timeStr = appointmentTime || appointment.time || '';

  const statusStyles = {
    PENDING: 'bg-amber-50 text-amber-600',
    APPROVED: 'bg-blue-50 text-blue-600',
    COMPLETED: 'bg-emerald-50 text-emerald-600',
    CANCELLED: 'bg-rose-50 text-rose-600',
  };

  return (
    <div className="bg-white p-5 rounded-3xl border border-gray-100 hover:shadow-lg hover:shadow-gray-100 transition-all duration-300 group">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-4">
          <div className="h-12 w-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
            {isDoctorView ? <User size={20} /> : <Calendar size={20} />}
          </div>
          <div>
            <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
              {!isDoctorView && !displayName?.startsWith('Dr.') ? 'Dr. ' : ''}{displayName}
            </h4>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{subText}</p>
          </div>
        </div>
        {isDoctorView && (
          <button 
            onClick={() => window.location.href = `/dashboard/reports?patientId=${user?.id}&appointmentId=${appointment.id}`}
            className="p-2 text-gray-300 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all flex items-center text-[10px] font-bold uppercase tracking-widest"
          >
            <FileText size={16} className="mr-1" /> Report
          </button>
        )}
      </div>

      <div className="flex items-center justify-between mt-auto">
        <div className="flex flex-col space-y-1">
          <div className="flex items-center text-gray-500 space-x-1.5">
            <Clock size={12} className="text-gray-400" />
            <span className="text-xs font-semibold">{timeStr}</span>
          </div>
          <div className="flex items-center text-gray-500 space-x-1.5">
            <Calendar size={12} className="text-gray-400" />
            <span className="text-xs font-semibold">{dateStr}</span>
          </div>
        </div>
        <div className={`px-4 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider ${statusStyles[status] || 'bg-gray-50 text-gray-500'}`}>
          {status}
        </div>
      </div>
    </div>
  );
};

export default AppointmentCard;

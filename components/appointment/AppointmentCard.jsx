'use client';

import React from 'react';
import StatusBadge from './StatusBadge';
import { Calendar, Clock, User, ChevronRight } from 'lucide-react';

const AppointmentCard = ({ appointment }) => {
  const { doctor, appointmentDate, appointmentTime, status, reason } = appointment;
  
  const dateObj = new Date(appointmentDate);
  const day = dateObj.getDate();
  const month = dateObj.toLocaleString('default', { month: 'short' });
  const weekday = dateObj.toLocaleString('default', { weekday: 'short' });

  return (
    <div className="bg-white rounded-[32px] border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 group">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="h-14 w-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
            <User size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 leading-tight">
              {doctor?.user?.name?.startsWith('Dr.') ? '' : 'Dr. '}{doctor?.user?.name || 'Doctor'}
            </h3>
            <p className="text-xs font-semibold text-blue-500 uppercase tracking-wider">
              {doctor?.specializations?.[0]?.name || 'Specialist'}
            </p>
          </div>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex items-center space-x-3 bg-gray-50/50 p-3 rounded-2xl border border-gray-50">
          <Calendar size={18} className="text-blue-500" />
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">Date</p>
            <p className="text-sm font-bold text-gray-700">{weekday}, {month} {day}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 bg-gray-50/50 p-3 rounded-2xl border border-gray-50">
          <Clock size={18} className="text-blue-500" />
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">Time</p>
            <p className="text-sm font-bold text-gray-700">{appointmentTime}</p>
          </div>
        </div>
      </div>

      {reason && (
        <div className="mb-6 p-4 bg-blue-50/30 rounded-2xl border border-blue-50/50">
          <p className="text-xs text-gray-600 line-clamp-2 italic leading-relaxed">
            "{reason}"
          </p>
        </div>
      )}

      <button className="w-full py-3 bg-gray-50 text-gray-600 hover:bg-blue-600 hover:text-white rounded-2xl text-xs font-bold transition-all flex items-center justify-center space-x-2">
        <span>View Details</span>
        <ChevronRight size={14} />
      </button>
    </div>
  );
};

export default AppointmentCard;

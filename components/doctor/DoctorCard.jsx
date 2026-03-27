'use client';

import React from 'react';
import Link from 'next/link';
import { User, Award, MapPin, DollarSign, ArrowRight } from 'lucide-react';

const DoctorCard = ({ doctor }) => {
  const { id, user, specializations, experience, hospital, consultationFee, avatarUrl } = doctor;
  const specialty = specializations?.[0]?.name || 'Specialist';

  return (
    <div className="group bg-white rounded-[40px] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-blue-50 transition-all duration-500 overflow-hidden relative">
      <div className="p-8">
        <div className="flex items-center space-x-5 mb-8">
          <div className="h-20 w-20 bg-blue-50 rounded-3xl overflow-hidden border-4 border-white shadow-md group-hover:scale-105 transition-transform duration-500 flex items-center justify-center text-blue-600">
            {avatarUrl ? (
              <img src={avatarUrl} alt={user?.name} className="h-full w-full object-cover" />
            ) : (
              <User size={32} />
            )}
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-2 inline-block">
              {specialty}
            </span>
            <h3 className="text-xl font-black text-gray-900 tracking-tighter leading-none">
              Dr. {user?.name?.split(' ').pop()}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100/50 group-hover:bg-white transition-colors">
            <div className="flex items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
              <Award size={12} className="mr-1 text-blue-400" /> Experience
            </div>
            <p className="text-sm font-black text-gray-900">{experience || 5}+ Years</p>
          </div>
          <div className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100/50 group-hover:bg-white transition-colors">
            <div className="flex items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
              <DollarSign size={12} className="mr-1 text-emerald-400" /> Min. Fee
            </div>
            <p className="text-sm font-black text-gray-900">${consultationFee || 50}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-gray-500 mb-8 px-1">
          <MapPin size={14} className="text-rose-400" />
          <span className="text-xs font-bold truncate uppercase tracking-tight">{hospital || 'MedConnect Hospital'}</span>
        </div>

        <Link 
          href={`/doctors/${id}`}
          className="flex items-center justify-center w-full px-6 py-4 bg-gray-900 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-blue-600 transition-all transform active:scale-95 shadow-xl shadow-gray-100 hover:shadow-blue-100 group/btn"
        >
          View Profile <ArrowRight size={18} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50/50 rounded-full blur-3xl -mr-12 -mt-12 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
};

export default DoctorCard;

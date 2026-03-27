'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

const StatCard = ({ title, value, unit, icon: Icon, colorClass, trend }) => {
  return (
    <div className={`p-6 rounded-3xl relative overflow-hidden text-white shadow-xl ${colorClass}`}>
      <div className="relative z-10 flex flex-col justify-between h-full">
        <div className="flex items-center space-x-2 text-white/80 mb-6">
          <div className="bg-white/20 p-1.5 rounded-lg">
            <Icon size={16} />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider">{title}</span>
        </div>
        
        <div>
          <div className="flex items-baseline space-x-1">
            <span className="text-4xl font-extrabold">{value}</span>
            <span className="text-sm font-medium text-white/70">{unit}</span>
          </div>
          {trend && (
            <p className="text-[10px] mt-2 font-bold text-white/60">
              {trend} this month
            </p>
          )}
        </div>
      </div>
      
      {/* Decorative Background Circles */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-10 -mt-10" />
    </div>
  );
};

export default StatCard;

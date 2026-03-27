'use client';

import React from 'react';
import { Bell, Search, User, Calendar } from 'lucide-react';
import Link from 'next/link';

const Topbar = ({ user = { name: 'Jon Pantau', role: 'Patient' } }) => {
  return (
    <div className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-30">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {user ? `Good Morning, ${user.name?.split(' ')[0]}` : 'Connecting...'}
        </h1>
        <p className="text-xs text-gray-500">
          {user ? 'Welcome back, nice to see you again!' : 'Please wait while we sync your data...'}
        </p>
      </div>

        <div className="flex items-center space-x-6">
          <Link 
            href="/appointments" 
            className="hidden lg:flex items-center space-x-2 text-xs font-bold text-gray-500 hover:text-blue-600 transition-colors uppercase tracking-widest px-4 py-2 bg-gray-50 rounded-xl"
          >
            <Calendar className="h-4 w-4" />
            <span>View Appointments</span>
          </Link>
          
          <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search everything..." 
            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all w-64"
          />
        </div>

        <button className="p-2.5 bg-gray-50 rounded-xl text-gray-500 hover:text-blue-600 relative transition-colors shadow-sm">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center space-x-3 pl-4 border-l border-gray-100">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-900 leading-none mb-1">{user.name}</p>
            <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">{user.role}</p>
          </div>
          <div className="h-10 w-10 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 overflow-hidden border-2 border-white shadow-md">
            <User className="h-6 w-6" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;

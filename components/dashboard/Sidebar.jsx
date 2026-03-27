'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Calendar, 
  User, 
  MessageSquare, 
  Settings, 
  LogOut,
  Activity,
  PlusCircle,
  FileText,
  Clock,
  ChevronRight
} from 'lucide-react';

const Sidebar = () => {
  const pathname = usePathname();
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout');
      localStorage.removeItem('user');
      window.location.href = '/login';
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const isDoctor = user?.role === 'DOCTOR';

  const menuItems = isDoctor ? [
    { title: 'Overview', icon: LayoutDashboard, href: '/dashboard/doctor' },
    { title: 'Appointments', icon: Calendar, href: '/appointments' },
    { title: 'Profile', icon: User, href: '/dashboard/doctor/profile' },
    { title: 'Availability', icon: Clock, href: '/dashboard/doctor/availability' },
    { title: 'Reports', icon: FileText, href: '/dashboard/doctor/reports' },
    { title: 'Settings', icon: Settings, href: '/dashboard/settings' },
  ] : [
    { title: 'Overview', icon: LayoutDashboard, href: '/dashboard/patient' },
    { title: 'Appointments', icon: Calendar, href: '/appointments' },
    { title: 'Explore', icon: User, href: '/doctors' },
    { title: 'Reports', icon: FileText, href: '/dashboard/reports' },
    { title: 'Messages', icon: MessageSquare, href: '/dashboard/messages' },
    { title: 'Settings', icon: Settings, href: '/dashboard/settings' },
  ];

  return (
    <div className="w-64 bg-white min-h-screen border-r border-gray-100 flex flex-col p-6 sticky top-0 h-screen">
      <div className="flex items-center space-x-2 mb-10 px-2">
        <div className="bg-blue-600 p-1.5 rounded-lg">
          <Activity className="text-white h-5 w-5" />
        </div>
        <span className="text-xl font-bold tracking-tight text-blue-600">MedConnect</span>
      </div>

      <nav className="flex-1 space-y-1">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 px-2">Menu</p>
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.title}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-2xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-blue-50 text-blue-600 shadow-sm' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-blue-600'
              }`}
            >
              <item.icon className={`h-5 w-5 ${isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-blue-600'}`} />
              <span className="text-sm font-semibold flex-1">{item.title}</span>
              {isActive && <ChevronRight className="h-4 w-4 text-blue-600 animate-in fade-in slide-in-from-left-2 duration-300" />}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-10">
        <div className="bg-blue-50 p-5 rounded-3xl relative overflow-hidden group mb-6">
          <div className="relative z-10">
            <p className="text-blue-600 font-bold text-sm mb-1">Upgrade your plan</p>
            <p className="text-[10px] text-blue-400 mb-3">Get unlimited access to top specialists.</p>
            <button className="bg-blue-600 text-white text-[10px] font-bold py-2 px-4 rounded-xl shadow-lg shadow-blue-200 active:scale-95 transition-transform">
              Upgrade Now
            </button>
          </div>
          <PlusCircle className="absolute -bottom-2 -right-2 h-16 w-16 text-blue-100/50 transform rotate-12 group-hover:scale-110 transition-transform" />
        </div>

        <button 
          onClick={handleLogout}
          className="flex items-center space-x-3 px-4 py-3 w-full text-gray-500 hover:text-red-600 transition-colors"
        >
          <LogOut className="h-5 w-5" />
          <span className="text-sm font-semibold">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

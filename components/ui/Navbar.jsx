'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUser(JSON.parse(stored));

    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout');
      localStorage.removeItem('user');
      setUser(null);
      router.push('/login');
    } catch (err) { console.error(err); }
  };

  const navLinks = [
    { name: 'Find Doctors', href: '/doctors' },
    { name: 'Book', href: '/appointments/book' },
  ];

  const getDashboardLink = () => {
    if (!user) return null;
    if (user.role === 'DOCTOR') return '/dashboard/doctor';
    if (user.role === 'ADMIN') return '/dashboard/admin';
    return '/dashboard/patient';
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="text-2xl font-black text-gray-900 tracking-tighter flex items-center">
          <span className="w-8 h-8 bg-blue-600 rounded-xl mr-2 flex items-center justify-center text-white text-lg">M</span>
          MedConnect
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map(link => (
            <Link key={link.href} href={link.href} className={`text-sm font-bold tracking-tight hover:text-blue-600 transition-colors ${pathname === link.href ? 'text-blue-600' : 'text-gray-500'}`}>
              {link.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <Link href={getDashboardLink()} className="text-sm font-bold text-gray-900 px-4 py-2 rounded-xl hover:bg-gray-100 transition-all">
                Dashboard
              </Link>
              <button onClick={handleLogout} className="text-sm font-bold text-red-600 px-4 py-2 rounded-xl hover:bg-red-50 transition-all">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-bold text-gray-900 px-6 py-2">
                Login
              </Link>
              <Link href="/register" className="text-sm font-bold bg-gray-900 text-white px-6 py-2 rounded-xl hover:bg-gray-800 transition-all shadow-lg shadow-gray-200">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

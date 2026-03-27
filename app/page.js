'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/ui/Navbar';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-wrap items-center -mx-4">
            <div className="w-full lg:w-1/2 px-4 mb-16 lg:mb-0">
              <span className="inline-block py-1 px-3 mb-4 text-xs font-semibold text-blue-600 bg-blue-100 rounded-full uppercase tracking-widest">
                Trusted by 5000+ Patients
              </span>
              <h1 className="text-6xl lg:text-7xl font-extrabold text-gray-900 mb-8 leading-tight tracking-tighter">
                Healthcare that <span className="text-blue-600">moves</span> with you.
              </h1>
              <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
                Experience the next generation of doctor appointments. Seamless booking, real-time availability, and secure patient records.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/register" className="px-10 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                  Book Appointment
                </Link>
                <Link href="/doctors" className="px-10 py-4 bg-white text-gray-900 border-2 border-gray-100 font-bold rounded-2xl hover:border-blue-500 transition-all">
                  Find a Doctor
                </Link>
              </div>
            </div>
            <div className="w-full lg:w-1/2 px-4">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-200 rounded-full blur-3xl opacity-30 animate-pulse delay-700"></div>
                <div className="relative bg-white p-8 rounded-[40px] shadow-2xl border border-blue-50">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                    <span className="text-xs font-bold text-gray-400">PATIENT PORTAL</span>
                  </div>
                  <div className="space-y-6">
                    <div className="h-4 w-3/4 bg-gray-100 rounded-full"></div>
                    <div className="h-4 w-full bg-gray-100 rounded-full"></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-24 bg-blue-50 rounded-2xl border border-blue-100"></div>
                      <div className="h-24 bg-indigo-50 rounded-2xl border border-indigo-100"></div>
                    </div>
                    <div className="h-4 w-1/2 bg-gray-100 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Why Choose Our Platform?</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Built for modern medicine, our system streamlines the connection between patients and specialists.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="p-10 rounded-[40px] hover:bg-gray-50 transition-colors group">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-4">24/7 Slot Booking</h3>
              <p className="text-gray-500 leading-relaxed">View real-time doctor availability and secure your slot instantly from any device.</p>
            </div>
            <div className="p-10 rounded-[40px] hover:bg-gray-50 transition-colors group">
              <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Smart Notifications</h3>
              <p className="text-gray-500 leading-relaxed">Stay updated with instant alerts for appointment approvals, reminders, and completions.</p>
            </div>
            <div className="p-10 rounded-[40px] hover:bg-gray-50 transition-colors group">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform">
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <h3 className="text-xl font-bold mb-4">Secure RBAC</h3>
              <p className="text-gray-500 leading-relaxed">End-to-end encryption with role-based access for patients, doctors, and administrators.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100">
        <div className="container mx-auto px-6 text-center text-gray-400 text-sm">
          &copy; 2026 MedConnect. All rights reserved. Final Year Project Submission.
        </div>
      </footer>
    </div>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import DoctorCard from '@/components/doctor/DoctorCard';
import SearchBar from '@/components/doctor/SearchBar';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Search, Heart } from 'lucide-react';

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ query: '', specialization: '', maxFee: '' });

  useEffect(() => {
    fetchDoctors();
  }, [filters]);

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.query) params.append('search', filters.query);
      if (filters.specialization) params.append('specialization', filters.specialization);
      if (filters.maxFee) params.append('maxFee', filters.maxFee);

      const response = await fetch(`/api/doctors?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch doctors');
      const data = await response.json();
      setDoctors(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600 font-medium tracking-tight">Loading doctors...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center p-12 bg-white rounded-[40px] shadow-xl border border-red-50">
            <h2 className="text-2xl font-black text-red-600 mb-4 tracking-tighter">Oops! Something went wrong</h2>
            <p className="text-gray-500 mb-8 font-medium">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-10 py-4 bg-gray-900 text-white font-bold rounded-2xl hover:bg-blue-600 transition-all"
            >
              Try Again
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-12 pb-20">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[40px] p-12 relative overflow-hidden shadow-2xl shadow-blue-200">
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-5xl font-black text-white tracking-tighter mb-4">
              Find Your <span className="text-blue-200">Specialist</span>
            </h1>
            <p className="text-blue-100 font-bold tracking-tight text-lg mb-8 opacity-80 uppercase tracking-widest text-xs">
              Book consultations with top-rated medical experts in minutes.
            </p>
            <div className="flex bg-white/10 backdrop-blur-md p-2 rounded-3xl border border-white/10">
              <div className="relative flex-1">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-200 h-5 w-5" />
                <input 
                  type="text" 
                  placeholder="Search by name or specialty..."
                  value={filters.query}
                  onChange={(e) => setFilters(prev => ({ ...prev, query: e.target.value }))}
                  className="w-full bg-transparent pl-14 pr-6 py-4 text-white placeholder:text-blue-200 focus:outline-none font-bold"
                />
              </div>
              <button 
                onClick={fetchDoctors}
                className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-50 transition-all shadow-xl shadow-blue-900/20"
              >
                Search
              </button>
            </div>
          </div>
          <Heart className="absolute -bottom-10 -right-10 h-64 w-64 text-white/5 transform -rotate-12" />
        </div>

        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-gray-900 tracking-tighter">Recommended Specialists</h2>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Filter by:</span>
              <select 
                value={filters.specialization}
                onChange={(e) => setFilters(prev => ({ ...prev, specialization: e.target.value }))}
                className="bg-white border border-gray-100 px-4 py-2 rounded-xl text-xs font-bold text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all cursor-pointer"
              >
                <option value="">All Specialties</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Dermatology">Dermatology</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Neurology">Neurology</option>
              </select>
            </div>
          </div>
          
          {doctors.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-[40px] border border-gray-100 shadow-sm border-dashed">
              <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">No doctors found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {doctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

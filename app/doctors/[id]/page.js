'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import DoctorProfile from '@/components/doctor/DoctorProfile';
import Link from 'next/link';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { ArrowLeft } from 'lucide-react';

export default function DoctorDetailPage() {
  const params = useParams();
  const { id } = params;
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;

    const fetchDoctor = async () => {
      try {
        const response = await fetch(`/api/doctors/${id}`);
        if (!response.ok) throw new Error('Doctor not found');
        const data = await response.json();
        setDoctor(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [id]);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !doctor) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-6xl font-black text-gray-200 mb-4 tracking-tighter">404</h1>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{error || 'Doctor not found'}</h2>
            <Link href="/doctors" className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
              <ArrowLeft size={18} className="mr-2" /> Back to Search
            </Link>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-8 pb-20">
        <div>
          <Link href="/doctors" className="inline-flex items-center text-sm font-bold text-gray-400 hover:text-blue-600 transition-colors group">
            <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Specialists
          </Link>
        </div>
        
        <DoctorProfile doctor={doctor} />
      </div>
    </DashboardLayout>
  );
}

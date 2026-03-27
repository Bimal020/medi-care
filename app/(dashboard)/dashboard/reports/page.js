'use client';

import React, { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { 
  FileText, 
  Search, 
  Filter, 
  Download, 
  Plus, 
  Calendar, 
  User as UserIcon,
  ChevronRight,
  ExternalLink,
  Trash2,
  FileCheck
} from 'lucide-react';

import { useSearchParams } from 'next/navigation';

const ReportsPage = () => {
  const searchParams = useSearchParams();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Form state for new report
  const [formData, setFormData] = useState({
    title: '',
    category: 'Prescription',
    description: '',
    patientId: '',
    appointmentId: '',
    fileUrl: 'https://example.com/mock-report.pdf' // Mock upload
  });

  const [patients, setPatients] = useState([]);

  useEffect(() => {
    fetchReports();
    fetchUser();

    // Handle query params for auto-fill
    const patientId = searchParams.get('patientId');
    const appointmentId = searchParams.get('appointmentId');
    if (patientId || appointmentId) {
      setFormData(prev => ({
        ...prev,
        patientId: patientId || '',
        appointmentId: appointmentId || '',
      }));
      setShowUploadModal(true);
    }
  }, [searchParams]);

  const fetchUser = async () => {
    const res = await fetch('/api/auth/me');
    if (res.ok) {
      const userData = await res.json();
      setUser(userData);
      if (userData.role === 'DOCTOR') {
        fetchPatients();
      }
    }
  };

  const fetchPatients = async () => {
    // For simplicity, fetching users. In a real app, this would be "my patients"
    const res = await fetch('/api/auth/me'); // Placeholder, we need a "all users" or "my patients" endpoint
    // Actually, let's just mock a couple of patients if we don't have a list
    setPatients([
      { id: 'patient-1', name: 'Alice Walker' },
      { id: 'patient-2', name: 'Bob Smith' }
    ]);
  };

  const fetchReports = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/reports');
      if (res.ok) setReports(await res.json());
    } catch (err) {
      console.error('Fetch reports error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setShowUploadModal(false);
        fetchReports();
        setFormData({ ...formData, title: '', description: '' });
      }
    } catch (err) {
      console.error('Upload error:', err);
    }
  };

  const categories = ['All', 'Prescription', 'Lab Result', 'X-Ray', 'Consultation', 'Other'];

  const filteredReports = reports.filter(r => {
    const searchLower = search.toLowerCase();
    const titleMatch = r.title.toLowerCase().includes(searchLower);
    const patientMatch = r.patient?.name?.toLowerCase().includes(searchLower);
    const doctorMatch = r.doctor?.user?.name?.toLowerCase().includes(searchLower);
    
    const matchesSearch = titleMatch || patientMatch || doctorMatch;
    const matchesCategory = categoryFilter === 'All' || r.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-10 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black text-gray-900 tracking-tighter">
              Medical <span className="text-blue-600">Reports</span>
            </h1>
            <p className="mt-2 text-gray-500 font-medium tracking-tight">
              Access and manage your clinical documentation and test results.
            </p>
          </div>
          {user?.role === 'DOCTOR' && (
            <button 
              onClick={() => setShowUploadModal(true)}
              className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all flex items-center"
            >
              <Plus size={20} className="mr-2" /> Upload New Report
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by report name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-600 outline-none transition-all font-medium"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 w-full lg:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  categoryFilter === cat 
                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-100' 
                    : 'bg-white text-gray-500 border-gray-100 hover:border-blue-600 hover:text-blue-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Reports Grid */}
        {filteredReports.length === 0 ? (
          <div className="bg-white rounded-[40px] border border-gray-100 p-20 text-center shadow-sm border-dashed">
            <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
               <FileText size={40} className="text-gray-200" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Reports Found</h3>
            <p className="text-gray-400 font-medium">Try adjusting your filters or search query.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredReports.map((report) => (
              <div 
                key={report.id}
                className="group bg-white rounded-[40px] border border-gray-100 p-8 hover:shadow-2xl hover:shadow-blue-50 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="p-2 text-gray-300 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                </div>

                <div className="flex items-center space-x-4 mb-6">
                  <div className={`h-14 w-14 rounded-2xl flex items-center justify-center ${
                    report.category === 'Prescription' ? 'bg-emerald-50 text-emerald-600' :
                    report.category === 'Lab Result' ? 'bg-blue-50 text-blue-600' :
                    'bg-purple-50 text-purple-600'
                  }`}>
                    {report.category === 'Prescription' ? <FileCheck size={28} /> : <FileText size={28} />}
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 block">
                      {report.category}
                    </span>
                    <h3 className="text-lg font-black text-gray-900 tracking-tight leading-tight group-hover:text-blue-600 transition-colors">
                      {report.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  <div className="flex items-center text-xs font-bold text-gray-500">
                    <Calendar size={14} className="mr-2 text-blue-400" />
                    {report.createdAt ? new Date(report.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'N/A'}
                  </div>
                  <div className="flex items-center text-xs font-bold text-gray-500">
                    <UserIcon size={14} className="mr-2 text-blue-400" />
                    {user?.role === 'DOCTOR' ? `Patient: ${report.patient?.name || 'Unknown'}` : `Dr. ${report.doctor?.user?.name || 'Unknown'}`}
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
                  {report.fileUrl && (
                    <a 
                      href={report.fileUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-xs font-black text-blue-600 uppercase tracking-widest hover:translate-x-1 transition-transform"
                    >
                      View Report <ExternalLink size={12} className="ml-2" />
                    </a>
                  )}
                  <button className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:bg-blue-600 hover:text-white transition-all">
                    <Download size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Upload Modal (Simplified) */}
        {showUploadModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-xl p-10 transform scale-100 transition-all">
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-3xl font-black text-gray-900 tracking-tighter">Upload Report</h2>
                <button 
                  onClick={() => setShowUploadModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-900 border border-gray-100 rounded-xl"
                >
                  <Plus className="rotate-45" />
                </button>
              </div>

              <form onSubmit={handleUpload} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Report Title</label>
                  <input 
                    type="text" 
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                    placeholder="e.g., Annual Physical Result"
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Category</label>
                    <select 
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-600 outline-none appearance-none cursor-pointer"
                    >
                      {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Patient</label>
                    <select 
                      required
                      value={formData.patientId}
                      onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                      className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-600 outline-none appearance-none cursor-pointer"
                    >
                      <option value="">Select Patient</option>
                      {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Notes</label>
                  <textarea 
                    rows="3"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-600 outline-none transition-all resize-none"
                    placeholder="Brief description of the report..."
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-blue-600 text-white font-black uppercase tracking-widest rounded-[20px] hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all mt-4 transform active:scale-95"
                >
                  Confirm Upload
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

const ReportsPageWrapper = () => (
  <React.Suspense fallback={
    <DashboardLayout>
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    </DashboardLayout>
  }>
    <ReportsPage />
  </React.Suspense>
);

export default ReportsPageWrapper;

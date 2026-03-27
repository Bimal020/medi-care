'use client';

import React, { useState, useEffect } from 'react';
import { User, Briefcase, Building2, DollarSign, FileText, Check } from 'lucide-react';

const ProfileForm = ({ initialData, onSave }) => {
  const [formData, setFormData] = useState({
    bio: initialData?.bio || '',
    experience: initialData?.experience || '',
    hospital: initialData?.hospital || '',
    consultationFee: initialData?.consultationFee || '',
    specializationIds: initialData?.specializations?.map(s => s.id) || [],
  });

  const [specializations, setSpecializations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchSpecializations();
  }, []);

  const fetchSpecializations = async () => {
    try {
      const res = await fetch('/api/specializations');
      if (res.ok) {
        const data = await res.json();
        setSpecializations(data);
      }
    } catch (err) {
      console.error('Failed to fetch specializations:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSpecializationToggle = (id) => {
    setFormData(prev => {
      const ids = prev.specializationIds.includes(id)
        ? prev.specializationIds.filter(item => item !== id)
        : [...prev.specializationIds, id];
      return { ...prev, specializationIds: ids };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await onSave(formData);
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-bold border border-red-100 animate-shake">
          {error}
        </div>
      )}
      
      {success && (
        <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl text-sm font-bold border border-emerald-100 animate-fade-in">
          {success}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Professional Info */}
        <div className="space-y-6">
          <h3 className="text-lg font-bold text-gray-900 flex items-center">
            <Briefcase size={20} className="mr-2 text-blue-600" />
            Professional Details
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Hospital / Clinic</label>
              <div className="relative">
                <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                <input
                  type="text"
                  name="hospital"
                  value={formData.hospital}
                  onChange={handleChange}
                  placeholder="e.g. City General Hospital"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-600 transition-all outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Experience (Years)</label>
                <input
                  type="number"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="e.g. 10"
                  className="w-full px-4 py-4 bg-gray-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-600 transition-all outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Consultation Fee ($)</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                  <input
                    type="number"
                    name="consultationFee"
                    value={formData.consultationFee}
                    onChange={handleChange}
                    placeholder="e.g. 150"
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-600 transition-all outline-none"
                    required
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Specializations */}
        <div className="space-y-6">
          <h3 className="text-lg font-bold text-gray-900 flex items-center">
            <Check size={20} className="mr-2 text-blue-600" />
            Specializations
          </h3>
          
          <div className="flex flex-wrap gap-2">
            {specializations.map((spec) => (
              <button
                key={spec.id}
                type="button"
                onClick={() => handleSpecializationToggle(spec.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border-2 ${
                  formData.specializationIds.includes(spec.id)
                    ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200'
                    : 'bg-white border-gray-100 text-gray-400 hover:border-blue-200'
                }`}
              >
                {spec.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Biography */}
      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-bold text-gray-900 flex items-center">
          <FileText size={20} className="mr-2 text-blue-600" />
          Biography
        </h3>
        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          rows="4"
          placeholder="Tell patients about your background, education, and philosophy..."
          className="w-full px-6 py-4 bg-gray-50 border-none rounded-[32px] text-sm font-medium focus:ring-2 focus:ring-blue-600 transition-all outline-none resize-none"
          required
        ></textarea>
      </div>

      <div className="pt-8">
        <button
          type="submit"
          disabled={loading}
          className="w-full md:w-auto px-12 py-4 bg-gray-900 text-white font-black rounded-2xl hover:bg-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-gray-200 hover:shadow-blue-200"
        >
          {loading ? 'Saving Changes...' : 'Save Profile'}
        </button>
      </div>
    </form>
  );
};

export default ProfileForm;

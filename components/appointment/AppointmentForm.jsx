'use client';

import React, { useState, useEffect } from 'react';
import Input from '@/components/forms/Input';
import Button from '@/components/forms/Button';
import TimeSlotPicker from './TimeSlotPicker';
import { User, CheckCircle2, AlertCircle, ChevronRight, Calendar as CalendarIcon, Clock } from 'lucide-react';

const AppointmentForm = ({ doctors, patientId, onSubmit }) => {
  const [formData, setFormData] = useState({
    doctorId: '',
    appointmentDate: '',
    appointmentTime: '',
    notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (formData.doctorId && formData.appointmentDate) {
      fetchSlots();
    }
  }, [formData.doctorId, formData.appointmentDate]);

  const fetchSlots = async () => {
    setSlotsLoading(true);
    setAvailableSlots([]);
    try {
      const response = await fetch(`/api/availability/slots?doctorId=${formData.doctorId}&date=${formData.appointmentDate}`);
      if (response.ok) {
        const data = await response.json();
        setAvailableSlots(data);
      }
    } catch (err) {
      console.error('Fetch Slots Error:', err);
    } finally {
      setSlotsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.appointmentTime) {
      setMessage({ type: 'error', text: 'Please select a time slot' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, patientId }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to book');

      setMessage({ type: 'success', text: 'Appointment booked successfully! Redirecting...' });
      setTimeout(() => {
        window.location.href = '/appointments';
      }, 2000);
      
      if (onSubmit) onSubmit(data);
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-12">
      {message.text && (
        <div className={`p-5 rounded-[24px] border flex items-center space-x-3 transition-all animate-in fade-in slide-in-from-top-4 ${
          message.type === 'success' 
            ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
            : 'bg-rose-50 text-rose-700 border-rose-100'
        }`}>
          {message.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          <p className="text-sm font-bold">{message.text}</p>
        </div>
      )}

      {/* Step 1: Select Doctor */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3 mb-2">
          <div className="h-8 w-8 bg-blue-600 text-white rounded-lg flex items-center justify-center text-sm font-bold">1</div>
          <h3 className="text-xl font-bold text-gray-900">Select Specialist</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {doctors.map(d => {
            const isSelected = formData.doctorId === d.id;
            return (
              <div 
                key={d.id}
                onClick={() => setFormData({ ...formData, doctorId: d.id, appointmentTime: '' })}
                className={`cursor-pointer p-4 rounded-3xl border-2 transition-all duration-300 flex items-center space-x-4 ${
                  isSelected 
                    ? 'border-blue-600 bg-blue-50/50 shadow-lg shadow-blue-100' 
                    : 'border-gray-100 hover:border-blue-200 bg-white hover:shadow-md'
                }`}
              >
                <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                  isSelected ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'
                }`}>
                  <User size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-900 truncate">
                    {d.user?.name?.startsWith('Dr.') ? '' : 'Dr. '}{d.user?.name}
                  </p>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest truncate">
                    {d.specializations?.[0]?.name || 'Specialist'}
                  </p>
                </div>
                {isSelected && <CheckCircle2 size={20} className="text-blue-600 shrink-0" />}
              </div>
            );
          })}
        </div>
      </section>

      {/* Step 2: Date & Time */}
      <section className={`space-y-8 transition-opacity duration-500 ${!formData.doctorId ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}>
        <div className="flex items-center space-x-3 mb-2">
          <div className="h-8 w-8 bg-blue-600 text-white rounded-lg flex items-center justify-center text-sm font-bold">2</div>
          <h3 className="text-xl font-bold text-gray-900">Choose Schedule</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Preferred Date</label>
            <div className="relative">
              <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" size={18} />
              <input 
                type="date"
                required
                min={new Date().toISOString().split('T')[0]}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all cursor-pointer"
                value={formData.appointmentDate}
                onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value, appointmentTime: '' })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Available Times</label>
            {!formData.appointmentDate ? (
              <div className="p-4 bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-center text-xs text-gray-400 font-medium">
                Select a date to see available slots
              </div>
            ) : slotsLoading ? (
              <div className="p-4 flex items-center justify-center space-x-3 text-blue-600 text-xs font-bold">
                <div className="h-4 w-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <span>Syncing availability...</span>
              </div>
            ) : (
              <TimeSlotPicker 
                slots={availableSlots} 
                selectedSlot={formData.appointmentTime}
                onSelect={(time) => setFormData({ ...formData, appointmentTime: time })}
              />
            )}
          </div>
        </div>
      </section>

      {/* Step 3: Notes & Confirm */}
      <section className={`space-y-6 transition-opacity duration-500 ${!formData.appointmentTime ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}>
        <div className="flex items-center space-x-3 mb-2">
          <div className="h-8 w-8 bg-blue-600 text-white rounded-lg flex items-center justify-center text-sm font-bold">3</div>
          <h3 className="text-xl font-bold text-gray-900">Additional Details</h3>
        </div>
        
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Reason for Visit (Optional)</label>
          <textarea
            className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-3xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all h-32 text-sm font-medium resize-none shadow-inner"
            placeholder="Tell the doctor about your symptoms..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          ></textarea>
        </div>

        <div className="pt-4 px-2">
          <Button 
            type="submit" 
            loading={loading}
            className="w-full py-4 text-base font-bold shadow-xl shadow-blue-200 rounded-2xl flex items-center justify-center space-x-3 group active:scale-95 transition-all"
          >
            <span>Confirm and Book Appointment</span>
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-center text-[10px] text-gray-400 mt-4 uppercase tracking-[0.2em] font-bold">
            Secure Booking &bullet; MedConnect Official
          </p>
        </div>
      </section>
    </form>
  );
};

export default AppointmentForm;

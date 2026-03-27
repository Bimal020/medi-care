'use client';

import React, { useState } from 'react';
import Button from '@/components/forms/Button';

const AvailabilityForm = ({ doctorId, onAdded }) => {
  const [formData, setFormData] = useState({
    dayOfWeek: 'MONDAY',
    startTime: '09:00',
    endTime: '10:00',
  });
  const [loading, setLoading] = useState(false);

  const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, doctorId }),
      });
      if (response.ok) {
        setFormData({ ...formData, startTime: '', endTime: '' });
        if (onAdded) onAdded();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Add New Slot</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Day</label>
          <select 
            className="w-full px-4 py-2 border rounded-lg"
            value={formData.dayOfWeek}
            onChange={(e) => setFormData({...formData, dayOfWeek: e.target.value})}
          >
            {days.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
          <input 
            type="time" 
            className="w-full px-4 py-2 border rounded-lg"
            value={formData.startTime}
            onChange={(e) => setFormData({...formData, startTime: e.target.value})}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
          <input 
            type="time" 
            className="w-full px-4 py-2 border rounded-lg"
            value={formData.endTime}
            onChange={(e) => setFormData({...formData, endTime: e.target.value})}
            required
          />
        </div>
      </div>
      <Button type="submit" loading={loading} className="w-auto px-8">Add Availability</Button>
    </form>
  );
};

export default AvailabilityForm;

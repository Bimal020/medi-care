'use client';

import React from 'react';

const ScheduleTable = ({ availability }) => {
  const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-6 py-4 text-sm font-bold text-gray-900">Day</th>
            <th className="px-6 py-4 text-sm font-bold text-gray-900">Time Slots</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {days.map(day => {
            const slots = availability.filter(a => a.dayOfWeek === day);
            return (
              <tr key={day} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm font-semibold text-gray-700">{day}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-2">
                    {slots.length > 0 ? slots.map(s => (
                      <span key={s.id} className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-lg border border-blue-100">
                        {s.startTime} - {s.endTime}
                      </span>
                    )) : (
                      <span className="text-gray-400 text-xs italic">No slots defined</span>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ScheduleTable;

'use client';

import React from 'react';
import StatusBadge from '@/components/appointment/StatusBadge';

const AppointmentTable = ({ appointments, role, onAction }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">
                {role === 'DOCTOR' ? 'Patient' : 'Doctor'}
              </th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Date & Time</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {appointments.map((app) => (
              <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-bold text-gray-900">
                    {role === 'DOCTOR' ? app.user?.name : `Dr. ${app.doctor?.user?.name}`}
                  </div>
                  <div className="text-xs text-gray-500">{role === 'DOCTOR' ? app.user?.email : app.doctor?.specializations?.[0]?.name}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900 font-medium">
                    {new Date(app.appointmentDate).toLocaleDateString()}
                  </div>
                  <div className="text-xs text-gray-500">{app.appointmentTime}</div>
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={app.status} />
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    {role === 'DOCTOR' && app.status === 'PENDING' && (
                      <button 
                        onClick={() => onAction(app.id, 'APPROVED')}
                        className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                        title="Approve"
                      >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                      </button>
                    )}
                    {role === 'DOCTOR' && app.status === 'APPROVED' && (
                      <button 
                        onClick={() => onAction(app.id, 'COMPLETED')}
                        className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                        title="Complete"
                      >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      </button>
                    )}
                    {app.status === 'PENDING' && (
                      <button 
                        onClick={() => onAction(app.id, 'CANCELLED')}
                        className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                        title="Cancel"
                      >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AppointmentTable;

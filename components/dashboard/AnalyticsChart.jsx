'use client';

import React from 'react';

const AnalyticsChart = ({ data, title }) => {
  const maxVal = Math.max(...data.map(d => d.value)) || 1;

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-full">
      <h3 className="text-xl font-bold text-gray-900 mb-8">{title}</h3>
      <div className="flex items-end justify-between h-48 gap-4 px-2">
        {data.map((item, i) => (
          <div key={i} className="flex-1 flex flex-col items-center group">
            <div className="w-full relative flex items-end justify-center mb-4">
              <div 
                className={`w-full rounded-t-xl transition-all duration-500 group-hover:opacity-80 shadow-lg ${item.color || 'bg-blue-500'}`}
                style={{ height: `${(item.value / maxVal) * 100}%`, minHeight: '8px' }}
              >
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.value}
                </div>
              </div>
            </div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnalyticsChart;

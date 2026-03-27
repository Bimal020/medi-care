'use client';

import React from 'react';
import Link from 'next/link';

const QuickActionButton = ({ title, description, href, icon, color = 'blue' }) => {
  const bgClasses = {
    blue: 'bg-blue-600 hover:bg-blue-700 shadow-blue-100',
    green: 'bg-green-600 hover:bg-green-700 shadow-green-100',
    purple: 'bg-purple-600 hover:bg-purple-700 shadow-purple-100',
  };

  return (
    <Link 
      href={href}
      className={`p-6 rounded-2xl text-white shadow-lg transition-all transform hover:-translate-y-1 block ${bgClasses[color]}`}
    >
      <div className="mb-4 bg-white/20 w-fit p-3 rounded-xl">
        {icon}
      </div>
      <h4 className="text-xl font-bold mb-1">{title}</h4>
      <p className="text-white/80 text-sm">{description}</p>
    </Link>
  );
};

export default QuickActionButton;

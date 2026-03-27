'use client';

import React from 'react';
import { Activity, Star } from 'lucide-react';

const FormWrapper = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full flex flex-col md:flex-row bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Left Side: Promotional Section */}
        <div className="md:w-1/2 bg-blue-600 p-8 text-white flex flex-col justify-between items-start">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-white p-1.5 rounded-lg">
                <Activity className="text-blue-600 h-5 w-5" />
              </div>
              <span className="text-xl font-bold tracking-tight">MedConnect</span>
            </div>
            
            <h1 className="text-3xl font-extrabold leading-tight text-white">
              Start your healthcare journey with us.
            </h1>
            
            <p className="text-blue-100 text-base opacity-90">
              Join thousands of patients who trust MedConnect for seamless care management.
            </p>
          </div>

          <div className="mt-8 bg-blue-500/30 p-5 rounded-2xl backdrop-blur-sm border border-blue-400/20">
            <p className="text-white text-sm italic mb-3 opacity-95">
              "Using the MedConnect platform has transformed the way I manage my healthcare. The booking process is intuitive."
            </p>
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-blue-400 rounded-full flex items-center justify-center text-blue-900 text-xs font-bold">
                DR
              </div>
              <div>
                <p className="font-bold text-xs">Dr. Emily Smith</p>
                <p className="text-[10px] text-blue-200">Senior Cardiologist</p>
              </div>
            </div>
          </div>
          
          <div className="mt-6 flex space-x-2">
            <div className="h-1 w-4 bg-white rounded-full"></div>
            <div className="h-1 w-1 bg-blue-400 rounded-full"></div>
            <div className="h-1 w-1 bg-blue-400 rounded-full"></div>
          </div>
        </div>

        {/* Right Side: Form Section */}
        <div className="md:w-1/2 p-6 md:p-10 flex flex-col justify-center">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-1 text-xs text-gray-600">
                {subtitle}
              </p>
            )}
          </div>
          <div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormWrapper;

'use client';

import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [minFee, setMinFee] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch({ query, specialization, minFee });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 mb-10">
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Search Name/Hospital</label>
          <input 
            type="text" 
            placeholder="Search..." 
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
          <select 
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
          >
            <option value="">All Specializations</option>
            <option value="Cardiology">Cardiology</option>
            <option value="Dermatology">Dermatology</option>
            <option value="Neurology">Neurology</option>
            <option value="Pediatrics">Pediatrics</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Max Fee ($)</label>
          <input 
            type="number" 
            placeholder="Max Fee" 
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            value={minFee}
            onChange={(e) => setMinFee(e.target.value)}
          />
        </div>
        <button 
          type="submit" 
          className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
        >
          Apply Filters
        </button>
      </form>
    </div>
  );
};

export default SearchBar;

'use client';

import React from 'react';

const TimeSlotPicker = ({ slots, selectedSlot, onSelect }) => {
  if (slots.length === 0) {
    return (
      <div className="p-4 bg-gray-50 rounded-xl text-center text-sm text-gray-500 italic">
        No availability for this date.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {slots.map((slot) => (
        <button
          key={slot.id}
          type="button"
          disabled={slot.isBooked}
          onClick={() => onSelect(slot.time)}
          className={`px-4 py-3 text-sm font-bold rounded-xl border transition-all ${
            slot.isBooked 
              ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-50'
              : selectedSlot === slot.time
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-gray-700 border-gray-200 hover:border-blue-500 hover:bg-blue-50'
          }`}
        >
          {slot.time}
          {slot.isBooked && <span className="block text-[10px] uppercase mt-1">Booked</span>}
        </button>
      ))}
    </div>
  );
};

export default TimeSlotPicker;

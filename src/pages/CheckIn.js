import React from 'react';
import CheckInView from '../components/CheckIn/CheckInView';

export default function CheckIn() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Volunteer Check-In</h1>
        <p className="text-gray-600 mt-1">
          Track volunteer attendance and manage shift check-ins
        </p>
      </div>

      <CheckInView />
    </div>
  );
}
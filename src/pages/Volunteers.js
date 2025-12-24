import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import VolunteerTable from '../components/Volunteers/VolunteerTable';
import RegistrationForm from '../components/Registration/RegistrationForm';
import { useApp } from '../context/AppContext';

export default function Volunteers() {
  const { state } = useApp();
  const [showRegistration, setShowRegistration] = useState(false);

  // Only show this page to admins
  if (state.user.role !== 'admin') {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Access Restricted
          </h2>
          <p className="text-gray-600">
            This page is only available to administrators.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Volunteer Management</h1>
          <p className="text-gray-600 mt-1">
            Manage your volunteer roster and track their contributions
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0">
          <button
            onClick={() => setShowRegistration(true)}
            className="flex items-center px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md font-medium transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Volunteer
          </button>
        </div>
      </div>

      {/* Volunteer Table */}
      <VolunteerTable />

      {/* Registration Modal */}
      {showRegistration && (
        <RegistrationForm onClose={() => setShowRegistration(false)} />
      )}
    </div>
  );
}
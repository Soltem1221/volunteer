import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import EventCard from '../components/Events/EventCard';
import RegistrationForm from '../components/Registration/RegistrationForm';
import { useApp } from '../context/AppContext';

export default function Events() {
  const { state } = useApp();
  const [showRegistration, setShowRegistration] = useState(false);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Event Opportunities</h1>
          <p className="text-gray-600 mt-1">
            Find and sign up for volunteer opportunities in your community
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0">
          <button
            onClick={() => setShowRegistration(true)}
            className="flex items-center px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md font-medium transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Volunteer
          </button>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {state.events.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>

      {/* Empty State */}
      {state.events.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto h-24 w-24 text-gray-300 mb-4">
            <svg fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No events available</h3>
          <p className="text-gray-500">Check back later for new volunteer opportunities.</p>
        </div>
      )}

      {/* Registration Modal */}
      {showRegistration && (
        <RegistrationForm onClose={() => setShowRegistration(false)} />
      )}
    </div>
  );
}
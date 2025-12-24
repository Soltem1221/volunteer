import React from 'react';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function EventCard({ event }) {
  const { dispatch } = useApp();
  
  const slotsRemaining = event.slotsTotal - event.slotsFilledCount;
  const isFull = slotsRemaining === 0;

  const handleSignUp = () => {
    if (!isFull) {
      dispatch({ type: 'SIGN_UP_FOR_EVENT', eventId: event.id });
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex flex-col h-full">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 mb-3">
            {event.title}
          </h3>
          
          <p className="text-gray-600 mb-4 text-sm">
            {event.description}
          </p>

          <div className="space-y-2 mb-4">
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="h-4 w-4 mr-2 text-gray-400" />
              <span>{formatDate(event.date)}</span>
            </div>
            
            <div className="flex items-center text-sm text-gray-600">
              <Clock className="h-4 w-4 mr-2 text-gray-400" />
              <span>{event.time}</span>
            </div>
            
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="h-4 w-4 mr-2 text-gray-400" />
              <span>{event.location}</span>
            </div>
            
            <div className="flex items-center text-sm">
              <Users className="h-4 w-4 mr-2 text-gray-400" />
              <span className={`font-medium ${isFull ? 'text-red-600' : 'text-emerald-600'}`}>
                {slotsRemaining} of {event.slotsTotal} spots remaining
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <button
            onClick={handleSignUp}
            disabled={isFull}
            className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
              isFull
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {isFull ? 'Event Full' : 'Sign Up'}
          </button>
        </div>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { Clock, CheckCircle, XCircle, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function CheckInView() {
  const { state, dispatch } = useApp();
  const [selectedVolunteer, setSelectedVolunteer] = useState('');

  const handleCheckIn = () => {
    if (selectedVolunteer) {
      dispatch({ 
        type: 'CHECK_IN_VOLUNTEER', 
        volunteerId: parseInt(selectedVolunteer) 
      });
      setSelectedVolunteer('');
    }
  };

  const handleCheckOut = (volunteerId) => {
    dispatch({ 
      type: 'CHECK_OUT_VOLUNTEER', 
      volunteerId: volunteerId 
    });
  };

  const activeVolunteers = state.volunteers.filter(v => v.status === 'Active');
  const checkedInVolunteers = activeVolunteers.filter(v => 
    state.checkedInVolunteers.has(v.id)
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Check In Section */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
        <div className="flex items-center mb-4">
          <Clock className="h-6 w-6 text-emerald-600 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900">
            Volunteer Check-In
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Volunteer
            </label>
            <select
              value={selectedVolunteer}
              onChange={(e) => setSelectedVolunteer(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
            >
              <option value="">Choose a volunteer...</option>
              {activeVolunteers
                .filter(v => !state.checkedInVolunteers.has(v.id))
                .map(volunteer => (
                  <option key={volunteer.id} value={volunteer.id}>
                    {volunteer.name}
                  </option>
                ))
              }
            </select>
          </div>
          
          <div className="flex items-end">
            <button
              onClick={handleCheckIn}
              disabled={!selectedVolunteer}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                selectedVolunteer
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Check In
            </button>
          </div>
        </div>
      </div>

      {/* Currently Checked In */}
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
        <div className="flex items-center mb-4">
          <CheckCircle className="h-6 w-6 text-emerald-600 mr-2" />
          <h2 className="text-xl font-semibold text-gray-900">
            Currently Checked In
          </h2>
          <span className="ml-2 px-2 py-1 bg-emerald-100 text-emerald-800 text-sm font-medium rounded-full">
            {checkedInVolunteers.length}
          </span>
        </div>

        {checkedInVolunteers.length === 0 ? (
          <div className="text-center py-8">
            <User className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No volunteers currently checked in</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {checkedInVolunteers.map(volunteer => (
              <div
                key={volunteer.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                      <span className="text-sm font-medium text-emerald-800">
                        {volunteer.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {volunteer.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {volunteer.totalHours}h total
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-emerald-600">
                    <CheckCircle className="h-4 w-4 mr-1" />
                    <span>Checked In</span>
                  </div>
                  
                  <button
                    onClick={() => handleCheckOut(volunteer.id)}
                    className="flex items-center px-3 py-1 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
                  >
                    <XCircle className="h-4 w-4 mr-1" />
                    Check Out
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg mr-3">
              <User className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Active Volunteers</p>
              <p className="text-2xl font-bold text-gray-900">{activeVolunteers.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="p-2 bg-emerald-100 rounded-lg mr-3">
              <CheckCircle className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Checked In</p>
              <p className="text-2xl font-bold text-gray-900">{checkedInVolunteers.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg mr-3">
              <Clock className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Hours Today</p>
              <p className="text-2xl font-bold text-gray-900">{checkedInVolunteers.length * 2}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
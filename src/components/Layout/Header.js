import React from 'react';
import { Users, Calendar, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Header({ currentPage, onPageChange }) {
  const { state, dispatch } = useApp();

  const toggleRole = () => {
    const newRole = state.user.role === 'admin' ? 'volunteer' : 'admin';
    dispatch({ type: 'SET_USER_ROLE', role: newRole });
  };

  return (
    <header className="bg-navy-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Users className="h-8 w-8 text-emerald-500" />
              <h1 className="text-2xl font-bold">Volunteer Hub</h1>
            </div>
          </div>

          <nav className="flex items-center space-x-6">
            <button
              onClick={() => onPageChange('dashboard')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPage === 'dashboard'
                  ? 'bg-navy-800 text-white'
                  : 'text-gray-300 hover:text-white hover:bg-navy-800'
              }`}
            >
              Dashboard
            </button>
            
            <button
              onClick={() => onPageChange('events')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPage === 'events'
                  ? 'bg-navy-800 text-white'
                  : 'text-gray-300 hover:text-white hover:bg-navy-800'
              }`}
            >
              Events
            </button>

            {state.user.role === 'admin' && (
              <button
                onClick={() => onPageChange('volunteers')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentPage === 'volunteers'
                    ? 'bg-navy-800 text-white'
                    : 'text-gray-300 hover:text-white hover:bg-navy-800'
                }`}
              >
                Volunteers
              </button>
            )}

            <button
              onClick={() => onPageChange('checkin')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                currentPage === 'checkin'
                  ? 'bg-navy-800 text-white'
                  : 'text-gray-300 hover:text-white hover:bg-navy-800'
              }`}
            >
              Check-in
            </button>

            <div className="flex items-center space-x-3 ml-6 pl-6 border-l border-navy-700">
              <span className="text-sm text-gray-300">
                Role: <span className="font-medium text-white capitalize">{state.user.role}</span>
              </span>
              <button
                onClick={toggleRole}
                className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-sm rounded-md transition-colors"
              >
                Switch Role
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
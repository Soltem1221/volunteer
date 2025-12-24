import React, { createContext, useContext, useReducer } from 'react';
import { mockEvents, mockVolunteers, mockStats } from '../data/mockData';

const AppContext = createContext();

const initialState = {
  user: { role: 'admin', name: 'Admin User' }, // Can be 'admin' or 'volunteer'
  events: mockEvents,
  volunteers: mockVolunteers,
  stats: mockStats,
  checkedInVolunteers: new Set()
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SIGN_UP_FOR_EVENT':
      return {
        ...state,
        events: state.events.map(event =>
          event.id === action.eventId
            ? { ...event, slotsFilledCount: event.slotsFilledCount + 1 }
            : event
        )
      };
    
    case 'ADD_VOLUNTEER':
      return {
        ...state,
        volunteers: [...state.volunteers, action.volunteer],
        stats: {
          ...state.stats,
          totalVolunteers: state.stats.totalVolunteers + 1
        }
      };
    
    case 'CHECK_IN_VOLUNTEER':
      return {
        ...state,
        checkedInVolunteers: new Set([...state.checkedInVolunteers, action.volunteerId])
      };
    
    case 'CHECK_OUT_VOLUNTEER':
      const newCheckedIn = new Set(state.checkedInVolunteers);
      newCheckedIn.delete(action.volunteerId);
      return {
        ...state,
        checkedInVolunteers: newCheckedIn
      };
    
    case 'SET_USER_ROLE':
      return {
        ...state,
        user: { ...state.user, role: action.role }
      };
    
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
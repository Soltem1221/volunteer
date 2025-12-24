import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Header from './components/Layout/Header';
import Dashboard from './pages/Dashboard';
import Events from './pages/Events';
import Volunteers from './pages/Volunteers';
import CheckIn from './pages/CheckIn';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'events':
        return <Events />;
      case 'volunteers':
        return <Volunteers />;
      case 'checkin':
        return <CheckIn />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50">
        <Header currentPage={currentPage} onPageChange={setCurrentPage} />
        <main className="py-8 px-4 sm:px-6 lg:px-8">
          {renderPage()}
        </main>
      </div>
    </AppProvider>
  );
}

export default App;
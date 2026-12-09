import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import PlannerDashboard from './pages/PlannerDashboard';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    // Sync with initial URL hash or path if any
    const getPageFromHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      const path = window.location.pathname.toLowerCase();

      if (hash === 'planner' || path.includes('/planner')) {
        return 'planner';
      } else if (hash === 'admin' || hash === 'dashboard' || path.includes('/admin')) {
        return 'admin';
      } else if (hash === 'login' || path.includes('/login')) {
        return 'login';
      }
      return 'home';
    };

    setCurrentPage(getPageFromHash());

    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ErrorBoundary>
      <div className="w-full min-h-screen bg-white">
        {currentPage === 'planner' ? (
          <PlannerDashboard onNavigate={handleNavigate} />
        ) : currentPage === 'admin' ? (
          <AdminDashboard onNavigate={handleNavigate} />
        ) : currentPage === 'login' ? (
          <Login onNavigate={handleNavigate} />
        ) : (
          <Home onNavigate={handleNavigate} />
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;

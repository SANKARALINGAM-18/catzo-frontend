import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import LandingPage from './components/LandingPage';
import LoginForm from './components/LoginForm';
import ProductCatalog from './components/ProductCatalog';
import { useApp } from './context/AppContext';

const AppContent: React.FC = () => {
  const { state } = useApp();
  const [currentPage, setCurrentPage] = useState<'landing' | 'login' | 'catalog'>('landing');

  // If user is logged in, show catalog
  if (state.user) {
    return <ProductCatalog />;
  }

  // Show appropriate page based on state
  switch (currentPage) {
    case 'landing':
      return <LandingPage onGetStarted={() => setCurrentPage('login')} />;
    case 'login':
      return <LoginForm onBack={() => setCurrentPage('landing')} />;
    default:
      return <LandingPage onGetStarted={() => setCurrentPage('login')} />;
  }
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
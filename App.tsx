
import React, { useState, useCallback } from 'react';
import type { Page } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import MotorList from './components/MotorList';
import RentalList from './components/RentalList';

const pageTitles: Record<Page, string> = {
  dashboard: 'Dashboard',
  motors: 'Manajemen Motor',
  rentals: 'Manajemen Sewa',
  maintenance: 'Perawatan',
  customers: 'Pelanggan',
  accounting: 'Akuntansi',
};

const UnderConstruction: React.FC<{ moduleName: string }> = ({ moduleName }) => (
    <div className="flex items-center justify-center h-full bg-gray-100 rounded-lg">
        <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-700">Modul {moduleName}</h2>
            <p className="text-gray-500 mt-2">Halaman ini sedang dalam tahap pengembangan.</p>
        </div>
    </div>
);

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const handlePageChange = useCallback((page: Page) => {
    setCurrentPage(page);
    if (window.innerWidth < 768) {
        setSidebarOpen(false);
    }
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarOpen(prev => !prev);
  }, []);
  
  const renderContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'motors':
        return <MotorList />;
      case 'rentals':
        return <RentalList />;
      case 'maintenance':
        return <UnderConstruction moduleName="Perawatan" />;
      case 'customers':
        return <UnderConstruction moduleName="Pelanggan" />;
      case 'accounting':
        return <UnderConstruction moduleName="Akuntansi" />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar 
        currentPage={currentPage} 
        onPageChange={handlePageChange}
        isOpen={isSidebarOpen}
        setOpen={setSidebarOpen}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={pageTitles[currentPage]} onMenuClick={toggleSidebar} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 md:p-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;

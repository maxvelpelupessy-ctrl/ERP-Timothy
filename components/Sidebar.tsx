
import React from 'react';
import type { Page } from '../types';
import { 
    DashboardIcon, 
    MotorIcon, 
    RentalIcon, 
    MaintenanceIcon, 
    CustomerIcon, 
    AccountingIcon 
} from './icons/Icons';

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  page: Page;
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, page, currentPage, onPageChange }) => {
  const isActive = currentPage === page;
  return (
    <button
      onClick={() => onPageChange(page)}
      className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
        isActive
          ? 'bg-blue-600 text-white shadow-md'
          : 'text-gray-600 hover:bg-gray-200'
      }`}
    >
      <Icon className="w-6 h-6 mr-3" />
      <span>{label}</span>
    </button>
  );
};

interface SidebarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onPageChange, isOpen, setOpen }) => {
  const navItems: { icon: React.ElementType; label: string; page: Page }[] = [
    { icon: DashboardIcon, label: 'Dashboard', page: 'dashboard' },
    { icon: MotorIcon, label: 'Manajemen Motor', page: 'motors' },
    { icon: RentalIcon, label: 'Manajemen Sewa', page: 'rentals' },
    { icon: MaintenanceIcon, label: 'Perawatan', page: 'maintenance' },
    { icon: CustomerIcon, label: 'Pelanggan', page: 'customers' },
    { icon: AccountingIcon, label: 'Akuntansi', page: 'accounting' },
  ];

  return (
    <>
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden transition-opacity ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setOpen(false)}
      ></div>
      <aside
        className={`fixed md:relative top-0 left-0 h-full bg-white text-gray-800 w-64 p-4 flex flex-col shadow-lg z-30 transform transition-transform duration-300 ease-in-out md:transform-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center mb-8">
          <MotorIcon className="w-8 h-8 text-blue-600" />
          <h1 className="text-2xl font-bold ml-2">RentalMotor ERP</h1>
        </div>
        <nav className="flex-1">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.page}>
                <NavItem {...item} currentPage={currentPage} onPageChange={onPageChange} />
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto text-center text-xs text-gray-400">
            <p>&copy; 2024 RentalMotor ERP</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

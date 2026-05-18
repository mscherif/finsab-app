import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, Home, Wallet, CreditCard, Upload, Settings } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/budgets', label: 'Budgets', icon: Wallet },
    { path: '/settings', label: 'Paramètres', icon: Settings },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <nav
        className={`fixed left-0 top-0 h-full w-64 bg-primary-700 text-white transition-transform duration-300 transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } md:relative md:h-screen md:w-64 z-40`}
      >
        <div className="p-6">
          <h1 className="text-2xl font-bold">💰 Finsab</h1>
          <p className="text-sm text-gray-300 mt-1">Gestion Budgétaire</p>
        </div>

        <div className="px-6 py-4 border-t border-primary-600">
          <p className="text-sm text-gray-300">Connecté en tant que</p>
          <p className="font-semibold mt-1">{user?.name}</p>
          <p className="text-xs text-gray-400 mt-1">{user?.email}</p>
        </div>

        <ul className="mt-8 space-y-2 px-4">
          {navItems.map(({ path, label, icon: Icon }) => (
            <li key={path}>
              <Link
                to={path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  isActive(path)
                    ? 'bg-white text-primary-700 font-semibold'
                    : 'text-white hover:bg-primary-600'
                }`}
              >
                <Icon size={20} />
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="absolute bottom-6 left-4 right-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
          >
            <LogOut size={20} />
            Déconnexion
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

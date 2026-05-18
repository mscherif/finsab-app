import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';
import { api } from './services/api';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import BudgetsPage from './pages/BudgetsPage';
import TransactionsPage from './pages/TransactionsPage';
import OFXImportPage from './pages/OFXImportPage';
import SettingsPage from './pages/SettingsPage';

// Components
import Navigation from './components/Navigation';

function App() {
  const { isAuthenticated, setUser, setToken, token } = useAuthStore();

  useEffect(() => {
    // Load user on app start if token exists
    if (token && !useAuthStore.getState().user) {
      api
        .getCurrentUser()
        .then((user) => {
          setUser(user);
        })
        .catch(() => {
          useAuthStore.getState().logout();
        });
    }
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        {isAuthenticated() && <Navigation />}

        <div className={isAuthenticated() ? 'md:ml-64' : ''}>
          <Routes>
            {/* Public routes */}
            <Route
              path="/login"
              element={isAuthenticated() ? <Navigate to="/" /> : <LoginPage />}
            />
            <Route
              path="/register"
              element={isAuthenticated() ? <Navigate to="/" /> : <RegisterPage />}
            />

            {/* Protected routes */}
            <Route
              path="/"
              element={isAuthenticated() ? <DashboardPage /> : <Navigate to="/login" />}
            />
            <Route
              path="/budgets"
              element={isAuthenticated() ? <BudgetsPage /> : <Navigate to="/login" />}
            />
            <Route
              path="/budgets/:budgetId/transactions"
              element={
                isAuthenticated() ? <TransactionsPage /> : <Navigate to="/login" />
              }
            />
            <Route
              path="/budgets/:budgetId/import-ofx"
              element={isAuthenticated() ? <OFXImportPage /> : <Navigate to="/login" />}
            />
            <Route
              path="/settings"
              element={isAuthenticated() ? <SettingsPage /> : <Navigate to="/login" />}
            />

            {/* 404 */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { useBudgetStore } from '../store/useBudgetStore';
import { api } from '../services/api';

export default function BudgetsPage() {
  const navigate = useNavigate();
  const { budgets, setBudgets, addBudget, deleteBudget } = useBudgetStore();
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    monthlyIncome: '',
    budgetStartDate: new Date().toISOString().split('T')[0],
    budgetDayOfMonth: 1,
  });

  useEffect(() => {
    loadBudgets();
  }, []);

  const loadBudgets = async () => {
    try {
      const data = await api.getBudgets();
      setBudgets(data);
    } catch (error) {
      console.error('Failed to load budgets:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newBudget = await api.createBudget({
        ...formData,
        monthlyIncome: parseFloat(formData.monthlyIncome),
      });
      addBudget(newBudget);
      setFormData({
        name: '',
        monthlyIncome: '',
        budgetStartDate: new Date().toISOString().split('T')[0],
        budgetDayOfMonth: 1,
      });
      setShowForm(false);
    } catch (error) {
      console.error('Failed to create budget:', error);
    }
  };

  const handleDelete = async (budgetId: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce budget ?')) {
      try {
        await api.deleteBudget(budgetId);
        deleteBudget(budgetId);
      } catch (error) {
        console.error('Failed to delete budget:', error);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-700"></div>
          <p className="mt-4 text-gray-600">Chargement des budgets...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Mes budgets</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800 transition"
        >
          <Plus size={20} />
          Nouveau budget
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Créer un nouveau budget</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom du budget
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                placeholder="Budget mensuel"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Revenu mensuel (€)
              </label>
              <input
                type="number"
                value={formData.monthlyIncome}
                onChange={(e) => setFormData({ ...formData, monthlyIncome: e.target.value })}
                required
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                placeholder="3000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date de début
              </label>
              <input
                type="date"
                value={formData.budgetStartDate}
                onChange={(e) => setFormData({ ...formData, budgetStartDate: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Jour du mois budgétaire
              </label>
              <input
                type="number"
                value={formData.budgetDayOfMonth}
                onChange={(e) =>
                  setFormData({ ...formData, budgetDayOfMonth: parseInt(e.target.value) })
                }
                min="1"
                max="31"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>

            <div className="md:col-span-2 flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-primary-700 hover:bg-primary-800 text-white font-semibold py-2 rounded-lg transition"
              >
                Créer le budget
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-900 font-semibold py-2 rounded-lg transition"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Budgets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.map((budget) => (
          <div key={budget.id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition">
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900">{budget.name}</h3>
              <p className="text-gray-600 text-sm mt-1">
                {budget.monthlyIncome.toFixed(2)}€ / mois
              </p>

              <div className="mt-4 space-y-2 text-sm text-gray-600">
                <p>📊 {budget.envelopes?.length || 0} enveloppes</p>
                <p>💰 {budget.savingsGoals?.length || 0} objectifs</p>
                <p>📝 {budget.transactions?.length || 0} transactions</p>
              </div>

              <div className="mt-6 flex gap-2">
                <button
                  onClick={() => navigate(`/budgets/${budget.id}/transactions`)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition"
                >
                  <Edit2 size={18} />
                  Voir
                </button>
                <button
                  onClick={() => handleDelete(budget.id)}
                  className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {budgets.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">Aucun budget créé</p>
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800 transition"
          >
            Créer le premier budget
          </button>
        </div>
      )}
    </main>
  );
}

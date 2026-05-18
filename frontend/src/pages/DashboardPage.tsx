import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, TrendingUp, Wallet, Target } from 'lucide-react';
import { useBudgetStore, Budget } from '../store/useBudgetStore';
import { api } from '../services/api';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { budgets, setBudgets, currentBudget, setCurrentBudget } = useBudgetStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadBudgets();
  }, []);

  const loadBudgets = async () => {
    try {
      setIsLoading(true);
      const data = await api.getBudgets();
      setBudgets(data);
      if (data.length > 0 && !currentBudget) {
        setCurrentBudget(data[0]);
      }
    } catch (error) {
      console.error('Failed to load budgets:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const budget = currentBudget || budgets[0];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-700"></div>
          <p className="mt-4 text-gray-600">Chargement du budget...</p>
        </div>
      </div>
    );
  }

  if (!budget) {
    return (
      <div className="p-8">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Aucun budget créé</p>
          <button
            onClick={() => navigate('/budgets')}
            className="px-6 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800 transition"
          >
            Créer un budget
          </button>
        </div>
      </div>
    );
  }

  const totalSpent = budget.transactions
    .filter((t) => t.isChecked)
    .reduce((sum, t) => sum + t.amount, 0);

  const remainingAmount = budget.monthlyIncome - totalSpent;
  const remainingPercentage = (remainingAmount / budget.monthlyIncome) * 100;

  const totalSaved = budget.savingsGoals.reduce((sum, g) => sum + Number(g.currentAmount), 0);

  return (
    <main className="p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{budget.name}</h1>
        <p className="text-gray-600">Mois démarrant le {budget.budgetDayOfMonth}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Revenu mensuel</p>
              <p className="text-2xl font-bold text-gray-900">
                {budget.monthlyIncome.toFixed(2)}€
              </p>
            </div>
            <Wallet className="text-primary-700" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Dépensé</p>
              <p className="text-2xl font-bold text-red-600">
                {totalSpent.toFixed(2)}€
              </p>
            </div>
            <TrendingUp className="text-red-500" size={32} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Reste à vivre</p>
              <p className={`text-2xl font-bold ${remainingAmount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {remainingAmount.toFixed(2)}€
              </p>
            </div>
            <div className="text-primary-700 font-bold text-xl">
              {remainingPercentage.toFixed(1)}%
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Épargne totale</p>
              <p className="text-2xl font-bold text-green-600">
                {totalSaved.toFixed(2)}€
              </p>
            </div>
            <Target className="text-green-500" size={32} />
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Reste à vivre</h2>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className={`h-4 rounded-full transition-all ${
              remainingPercentage > 50
                ? 'bg-green-500'
                : remainingPercentage > 25
                ? 'bg-yellow-500'
                : 'bg-red-500'
            }`}
            style={{ width: `${Math.max(0, Math.min(100, remainingPercentage))}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          {remainingAmount.toFixed(2)}€ restants sur {budget.monthlyIncome.toFixed(2)}€
        </p>
      </div>

      {/* Envelopes */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Enveloppes budgétaires</h2>
          <button
            onClick={() => navigate(`/budgets/${budget.id}/transactions`)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800 transition"
          >
            <Plus size={20} />
            Ajouter
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {budget.envelopes.map((envelope) => {
            const envelopeTotal = budget.transactions
              .filter((t) => t.envelopeId === envelope.id && t.isChecked)
              .reduce((sum, t) => sum + t.amount, 0);

            const percentage = (envelopeTotal / envelope.limit) * 100;
            const isOverBudget = envelopeTotal > envelope.limit;

            return (
              <div key={envelope.id} className="bg-white rounded-lg shadow p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: envelope.color }}
                    ></div>
                    <h3 className="font-semibold text-gray-900">{envelope.name}</h3>
                  </div>
                  <span className={`text-sm font-bold ${isOverBudget ? 'text-red-600' : 'text-gray-600'}`}>
                    {envelopeTotal.toFixed(2)}€ / {envelope.limit.toFixed(2)}€
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      isOverBudget ? 'bg-red-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(100, percentage)}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => navigate(`/budgets/${budget.id}/transactions`)}
            className="p-4 border-2 border-primary-200 rounded-lg hover:bg-primary-50 transition"
          >
            <p className="font-semibold text-gray-900">Ajouter une transaction</p>
            <p className="text-sm text-gray-600 mt-1">Enregistrer une nouvelle dépense</p>
          </button>
          <button
            onClick={() => navigate(`/budgets/${budget.id}/import-ofx`)}
            className="p-4 border-2 border-primary-200 rounded-lg hover:bg-primary-50 transition"
          >
            <p className="font-semibold text-gray-900">Importer OFX</p>
            <p className="text-sm text-gray-600 mt-1">Importer depuis votre banque</p>
          </button>
          <button
            onClick={() => navigate('/budgets')}
            className="p-4 border-2 border-primary-200 rounded-lg hover:bg-primary-50 transition"
          >
            <p className="font-semibold text-gray-900">Gérer les budgets</p>
            <p className="text-sm text-gray-600 mt-1">Voir tous les budgets</p>
          </button>
        </div>
      </div>
    </main>
  );
}

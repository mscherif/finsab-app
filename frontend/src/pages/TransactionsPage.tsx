import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Trash2, Check } from 'lucide-react';
import { useBudgetStore } from '../store/useBudgetStore';
import { api } from '../services/api';

export default function TransactionsPage() {
  const { budgetId } = useParams<{ budgetId: string }>();
  const navigate = useNavigate();
  const { budgets, currentBudget, setCurrentBudget } = useBudgetStore();

  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    envelopeId: '',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    loadBudget();
  }, [budgetId]);

  const loadBudget = async () => {
    if (!budgetId) return;
    try {
      const data = await api.getBudget(budgetId);
      setCurrentBudget(data);
    } catch (error) {
      console.error('Failed to load budget:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const budget = currentBudget;

  if (isLoading || !budget) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-700"></div>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!budgetId) return;

    try {
      await api.createTransaction(budgetId, {
        ...formData,
        amount: parseFloat(formData.amount),
      });
      setFormData({
        envelopeId: '',
        amount: '',
        description: '',
        date: new Date().toISOString().split('T')[0],
      });
      setShowForm(false);
      loadBudget();
    } catch (error) {
      console.error('Failed to create transaction:', error);
    }
  };

  const handleToggleCheck = async (transaction: any) => {
    if (!budgetId) return;
    try {
      await api.updateTransaction(budgetId, transaction.id, {
        isChecked: !transaction.isChecked,
      });
      loadBudget();
    } catch (error) {
      console.error('Failed to update transaction:', error);
    }
  };

  const handleDelete = async (transactionId: string) => {
    if (!budgetId) return;
    if (window.confirm('Supprimer cette transaction ?')) {
      try {
        await api.deleteTransaction(budgetId, transactionId);
        loadBudget();
      } catch (error) {
        console.error('Failed to delete transaction:', error);
      }
    }
  };

  const sortedTransactions = [...(budget.transactions || [])].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <main className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{budget.name} - Transactions</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800 transition"
        >
          Ajouter
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enveloppe
              </label>
              <select
                value={formData.envelopeId}
                onChange={(e) => setFormData({ ...formData, envelopeId: e.target.value })}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              >
                <option value="">Sélectionner</option>
                {budget.envelopes?.map((env) => (
                  <option key={env.id} value={env.id}>
                    {env.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Montant (€)
              </label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                required
                step="0.01"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              />
            </div>

            <div className="md:col-span-2 flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-primary-700 hover:bg-primary-800 text-white font-semibold py-2 rounded-lg transition"
              >
                Ajouter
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

      {/* Transactions List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Date</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Catégorie</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Description</th>
                <th className="px-6 py-3 text-right text-sm font-medium text-gray-900">Montant</th>
                <th className="px-6 py-3 text-center text-sm font-medium text-gray-900">Pointé</th>
                <th className="px-6 py-3 text-center text-sm font-medium text-gray-900">Action</th>
              </tr>
            </thead>
            <tbody>
              {sortedTransactions.map((transaction) => {
                const envelope = budget.envelopes?.find((e) => e.id === transaction.envelopeId);
                return (
                  <tr key={transaction.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm">{transaction.date}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ backgroundColor: `${envelope?.color}20`, color: envelope?.color }}>
                        {envelope?.name}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">{transaction.description}</td>
                    <td className="px-6 py-4 text-sm text-right font-semibold">
                      {transaction.amount.toFixed(2)}€
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleToggleCheck(transaction)}
                        className={`p-2 rounded ${
                          transaction.isChecked
                            ? 'bg-green-100 text-green-600'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        <Check size={18} />
                      </button>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleDelete(transaction.id)}
                        className="p-2 text-red-600 hover:bg-red-100 rounded transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {sortedTransactions.length === 0 && (
          <div className="p-8 text-center text-gray-600">
            <p>Aucune transaction pour ce budget</p>
          </div>
        )}
      </div>
    </main>
  );
}

import React from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { FileText, Shield, User } from 'lucide-react';

export default function SettingsPage() {
  const { user } = useAuthStore();

  return (
    <main className="p-4 md:p-8 max-w-2xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Paramètres</h1>

      {/* Profile */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-primary-700 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{user?.name}</h2>
            <p className="text-gray-600">{user?.email}</p>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <User size={20} />
            Informations du compte
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600">Nom</label>
              <p className="text-gray-900 font-medium">{user?.name}</p>
            </div>
            <div>
              <label className="block text-sm text-gray-600">Email</label>
              <p className="text-gray-900 font-medium">{user?.email}</p>
            </div>
            <div>
              <label className="block text-sm text-gray-600">ID du compte</label>
              <p className="text-gray-900 font-medium text-sm font-mono">{user?.id}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Security */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Shield size={20} />
          Sécurité
        </h3>

        <div className="space-y-4">
          <button className="w-full px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-left">
            <p className="font-medium text-gray-900">Modifier le mot de passe</p>
            <p className="text-sm text-gray-600 mt-1">Changez votre mot de passe pour sécuriser votre compte</p>
          </button>

          <button className="w-full px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition text-left">
            <p className="font-medium text-gray-900">Authentification à deux facteurs</p>
            <p className="text-sm text-gray-600 mt-1">Activez 2FA pour renforcer la sécurité</p>
          </button>
        </div>
      </div>

      {/* About */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <FileText size={20} />
          À propos
        </h3>

        <div className="space-y-3 text-sm text-gray-600">
          <div>
            <p className="font-medium text-gray-900">Finsab v1.0.0</p>
            <p>Gestion budgétaire simple et efficace</p>
          </div>

          <div className="pt-3 border-t space-y-2">
            <a href="#" className="block text-primary-700 hover:underline">
              📖 Documentation
            </a>
            <a href="#" className="block text-primary-700 hover:underline">
              📧 Contact support
            </a>
            <a href="#" className="block text-primary-700 hover:underline">
              📋 Conditions d'utilisation
            </a>
            <a href="#" className="block text-primary-700 hover:underline">
              🔒 Politique de confidentialité
            </a>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Questions fréquentes</h3>

        <div className="space-y-4">
          <div>
            <h4 className="font-medium text-gray-900">Comment importer un relevé bancaire ?</h4>
            <p className="text-sm text-gray-600 mt-1">
              Allez dans Dashboard, cliquez sur "Importer OFX", puis téléchargez le fichier OFX depuis votre banque en ligne.
            </p>
          </div>

          <div className="border-t pt-4">
            <h4 className="font-medium text-gray-900">Comment fonctionne le budget base zéro ?</h4>
            <p className="text-sm text-gray-600 mt-1">
              Chaque euro de votre revenu doit être alloué à une catégorie (enveloppe). Vous divisez votre budget en catégories et définissez une limite pour chacune.
            </p>
          </div>

          <div className="border-t pt-4">
            <h4 className="font-medium text-gray-900">Comment vérifier une transaction ?</h4>
            <p className="text-sm text-gray-600 mt-1">
              Dans la page Transactions, cliquez sur le bouton ✓ pour marquer une transaction comme vérifiée. Seules les transactions vérifiées comptent pour le "Reste à vivre".
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

import React, { useParams, useState } from 'react';
import { Upload, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

export default function OFXImportPage() {
  const { budgetId } = useParams<{ budgetId: string }>();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<any[]>([]);
  const [selectedEnvelope, setSelectedEnvelope] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [envelopes, setEnvelopes] = useState<any[]>([]);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;

    setFile(f);

    const content = await f.text();
    try {
      const result = await api.uploadOFX(budgetId!, content);
      setPreview(result.transactions || []);
      setMessage(`${result.transactionCount} transactions trouvées`);
    } catch (error: any) {
      setMessage(error.response?.data?.error || 'Erreur lors du parsing');
    }
  };

  const handleImport = async () => {
    if (!selectedEnvelope || !preview.length) return;

    setIsLoading(true);
    try {
      const result = await api.confirmOFXImport(
        'importId', // Would be obtained from upload response
        budgetId!,
        selectedEnvelope,
        preview
      );
      setMessage(`✅ ${result.successCount} transactions importées`);
      setPreview([]);
      setFile(null);
    } catch (error: any) {
      setMessage(`❌ ${error.response?.data?.error || 'Erreur lors de l\'import'}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="p-4 md:p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Importer un fichier OFX</h1>

      <div className="bg-white rounded-lg shadow p-8">
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Étape 1: Télécharger un fichier OFX</h2>

          <div className="border-2 border-dashed border-primary-300 rounded-lg p-8 text-center cursor-pointer hover:bg-primary-50 transition">
            <input
              type="file"
              accept=".ofx,.txt"
              onChange={handleFileSelect}
              className="hidden"
              id="file-input"
            />
            <label htmlFor="file-input" className="cursor-pointer">
              <Upload className="mx-auto mb-4 text-primary-700" size={48} />
              <p className="text-gray-900 font-semibold">Cliquez ou glissez un fichier OFX</p>
              <p className="text-sm text-gray-600 mt-1">.ofx ou .txt depuis votre banque</p>
            </label>
          </div>

          {file && (
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-700">✅ Fichier sélectionné: {file.name}</p>
            </div>
          )}
        </div>

        {preview.length > 0 && (
          <>
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Étape 2: Sélectionner la catégorie</h2>
              <p className="text-gray-600 mb-4">Où souhaitez-vous importer ces transactions ?</p>

              <select
                value={selectedEnvelope}
                onChange={(e) => setSelectedEnvelope(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              >
                <option value="">Sélectionner une catégorie</option>
                {envelopes.map((env) => (
                  <option key={env.id} value={env.id}>
                    {env.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Étape 3: Aperçu des transactions</h2>
              <div className="bg-gray-50 rounded-lg overflow-hidden overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-200">
                    <tr>
                      <th className="px-4 py-2 text-left">Date</th>
                      <th className="px-4 py-2 text-left">Description</th>
                      <th className="px-4 py-2 text-right">Montant</th>
                    </tr>
                  </thead>
                  <tbody>
                    {preview.map((txn, idx) => (
                      <tr key={idx} className="border-t hover:bg-white">
                        <td className="px-4 py-2">{txn.date}</td>
                        <td className="px-4 py-2">{txn.description}</td>
                        <td className="px-4 py-2 text-right">{txn.amount.toFixed(2)}€</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <button
              onClick={handleImport}
              disabled={!selectedEnvelope || isLoading}
              className="w-full bg-primary-700 hover:bg-primary-800 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
            >
              {isLoading ? 'Import en cours...' : `Importer ${preview.length} transactions`}
            </button>
          </>
        )}

        {message && (
          <div className={`mt-8 p-4 rounded-lg ${message.startsWith('✅') ? 'bg-green-50 border border-green-200' : 'bg-blue-50 border border-blue-200'}`}>
            <p className={message.startsWith('✅') ? 'text-green-700' : 'text-blue-700'}>
              {message}
            </p>
          </div>
        )}

        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex gap-3">
            <AlertCircle className="text-blue-600 flex-shrink-0" size={20} />
            <div className="text-sm text-blue-700">
              <p className="font-semibold mb-1">Comment obtenir un fichier OFX ?</p>
              <p>Connectez-vous à votre banque en ligne et cherchez "Télécharger relevé" ou "Export OFX".</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

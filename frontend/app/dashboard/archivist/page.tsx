"use client";

import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function ArchivistPage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute requiredRole="archivist">
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white p-6 rounded-lg">
          <h1 className="text-2xl font-bold">Espace Archiviste</h1>
          <p className="text-green-100">Bienvenue, {user?.email}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
            <div className="flex items-center">
              <div>
                <p className="text-sm font-medium text-gray-600">Documents à traiter</p>
                <p className="text-2xl font-bold text-gray-900">156</p>
              </div>
              <div className="ml-auto">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">📄</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
            <div className="flex items-center">
              <div>
                <p className="text-sm font-medium text-gray-600">Archives créées</p>
                <p className="text-2xl font-bold text-gray-900">89</p>
              </div>
              <div className="ml-auto">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">📦</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-purple-500">
            <div className="flex items-center">
              <div>
                <p className="text-sm font-medium text-gray-600">Recherches</p>
                <p className="text-2xl font-bold text-gray-900">234</p>
              </div>
              <div className="ml-auto">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">🔍</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Gestion des Documents</h2>
            <div className="space-y-3">
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded border">
                📤 Importer de nouveaux documents
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded border">
                🔍 Rechercher dans les archives
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded border">
                📋 Indexer les documents
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded border">
                📝 Ajouter métadonnées
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Archives et Classification</h2>
            <div className="space-y-3">
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded border">
                🗂️ Créer nouvelle archive
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded border">
                📊 Organiser par catégorie
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded border">
                🏷️ Gestion des tags
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded border">
                📈 Rapports d'archivage
              </button>
            </div>
          </div>
        </div>

        {/* Recent Documents */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Documents Récents</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex items-center">
                <span className="text-blue-500 mr-3">📄</span>
                <div>
                  <p className="text-sm font-medium">Contrat_2026_001.pdf</p>
                  <p className="text-xs text-gray-500">Ajouté il y a 1 heure</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600">
                  Voir
                </button>
                <button className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600">
                  Éditer
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex items-center">
                <span className="text-green-500 mr-3">📄</span>
                <div>
                  <p className="text-sm font-medium">Rapport_Financier_Q1.xlsx</p>
                  <p className="text-xs text-gray-500">Ajouté il y a 3 heures</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600">
                  Voir
                </button>
                <button className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600">
                  Éditer
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex items-center">
                <span className="text-purple-500 mr-3">📄</span>
                <div>
                  <p className="text-sm font-medium">Archive_Historique_2025.zip</p>
                  <p className="text-xs text-gray-500">Ajouté il y a 5 heures</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="text-xs bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600">
                  Voir
                </button>
                <button className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600">
                  Éditer
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Search */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recherche Rapide</h2>
          <div className="flex space-x-3">
            <input
              type="text"
              placeholder="Rechercher dans les archives..."
              className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600">
              🔍 Rechercher
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">Contrats</span>
            <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">Factures</span>
            <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">Rapports</span>
            <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">2026</span>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
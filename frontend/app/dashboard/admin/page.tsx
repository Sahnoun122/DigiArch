"use client";

import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AdminPage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute requiredRole="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg">
          <h1 className="text-2xl font-bold">Tableau de Bord Administrateur</h1>
          <p className="text-blue-100">Bienvenue, {user?.email}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
            <div className="flex items-center">
              <div>
                <p className="text-sm font-medium text-gray-600">Utilisateurs</p>
                <p className="text-2xl font-bold text-gray-900">1,234</p>
              </div>
              <div className="ml-auto">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">👥</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
            <div className="flex items-center">
              <div>
                <p className="text-sm font-medium text-gray-600">Documents</p>
                <p className="text-2xl font-bold text-gray-900">5,678</p>
              </div>
              <div className="ml-auto">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">📄</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-yellow-500">
            <div className="flex items-center">
              <div>
                <p className="text-sm font-medium text-gray-600">Archives</p>
                <p className="text-2xl font-bold text-gray-900">890</p>
              </div>
              <div className="ml-auto">
                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">📦</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-red-500">
            <div className="flex items-center">
              <div>
                <p className="text-sm font-medium text-gray-600">Alertes</p>
                <p className="text-2xl font-bold text-gray-900">12</p>
              </div>
              <div className="ml-auto">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">🚨</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Admin Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Gestion des Utilisateurs</h2>
            <div className="space-y-3">
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded border">
                👤 Créer un nouvel utilisateur
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded border">
                📋 Gérer les rôles et permissions
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded border">
                📊 Rapport d'activité des utilisateurs
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Administration Système</h2>
            <div className="space-y-3">
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded border">
                ⚙️ Configuration système
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded border">
                🔧 Maintenance de la base
              </button>
              <button className="w-full text-left p-3 hover:bg-gray-50 rounded border">
                📈 Analytiques et rapports
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Activité Récente</h2>
          <div className="space-y-3">
            <div className="flex items-center p-3 bg-gray-50 rounded">
              <span className="text-green-500 mr-3">✅</span>
              <div>
                <p className="text-sm font-medium">Nouvel utilisateur créé</p>
                <p className="text-xs text-gray-500">Il y a 2 heures</p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-gray-50 rounded">
              <span className="text-blue-500 mr-3">📄</span>
              <div>
                <p className="text-sm font-medium">Document archivé</p>
                <p className="text-xs text-gray-500">Il y a 4 heures</p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-gray-50 rounded">
              <span className="text-yellow-500 mr-3">⚠️</span>
              <div>
                <p className="text-sm font-medium">Maintenance programmée</p>
                <p className="text-xs text-gray-500">Il y a 6 heures</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
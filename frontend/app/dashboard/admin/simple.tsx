"use client";

export default function SimpleAdminPage() {
  return (
    <div className="space-y-6">
      <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
        <h1 className="text-2xl font-bold">✅ PAGE ADMIN SIMPLE ACCESSIBLE !</h1>
        <p>Si vous voyez cette page, les routes dashboard fonctionnent parfaitement !</p>
      </div>

      <div className="bg-blue-500 text-white p-6 rounded-lg">
        <h2 className="text-xl font-bold">Tableau de Bord Administrateur (Version Simple)</h2>
        <p>Accès direct sans ProtectedRoute - Ceci est un test de fonctionnement</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 border border-gray-200 rounded">
          <h3 className="font-semibold text-gray-800">Statistiques</h3>
          <p className="text-2xl font-bold text-blue-600">1,234</p>
        </div>
        
        <div className="bg-white p-4 border border-gray-200 rounded">
          <h3 className="font-semibold text-gray-800">Utilisateurs</h3>
          <p className="text-2xl font-bold text-green-600">567</p>
        </div>
      </div>
      
      <button 
        onClick={() => window.location.href = '/dashboard/admin/protected'}
        className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
      >
        Tester Version Avec ProtectedRoute
      </button>
    </div>
  );
}
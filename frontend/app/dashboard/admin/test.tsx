"use client";

export default function AdminTestPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-blue-600 mb-4">
            ✅ PAGE ADMIN TEST - ACCÈS DIRECT FONCTIONNEL
          </h1>
          <p className="text-lg text-gray-700">
            Si vous voyez cette page, cela signifie que les routes dashboard fonctionnent !
          </p>
          
          <div className="mt-8 space-y-4">
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
              <strong>✅ Succès :</strong> La route /dashboard/admin/test est accessible
            </div>
            
            <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded">
              <strong>📍 URL actuelle :</strong> {typeof window !== 'undefined' ? window.location.href : 'Loading...'}
            </div>
            
            <button 
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.location.href = '/dashboard/admin';
                }
              }}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded"
            >
              Tester Page Admin Normale
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
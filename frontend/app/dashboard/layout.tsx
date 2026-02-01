"use client";

import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/dashboard" className="text-xl font-bold text-blue-600">
                DigiArch
              </Link>
                
                <nav className="hidden md:ml-8 md:flex md:space-x-8">
                  <Link
                    href="/dashboard"
                    className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                  >
                    Tableau de bord
                  </Link>
                  
                  {user?.role === "admin" && (
                    <>
                      <Link
                        href="/dashboard/admin"
                        className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                      >
                        Administration
                      </Link>
                      <Link
                        href="/dashboard/users"
                        className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                      >
                        Utilisateurs
                      </Link>
                    </>
                  )}
                  
                  {user?.role === "archivist" && (
                    <>
                      <Link
                        href="/dashboard/documents"
                        className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                      >
                        Documents
                      </Link>
                      <Link
                        href="/dashboard/archives"
                        className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                      >
                        Archives
                      </Link>
                    </>
                  )}
                </nav>
              </div>

              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-700">
                  {user?.email}
                </span>
                <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                  {user?.role}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm"
                >
                  Déconnexion
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
  );
}
"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function DebugAuth() {
  const { user, isAuthenticated, isLoading, getRedirectPath } = useAuth();
  const router = useRouter();

  const goToAdmin = () => {
    console.log("🔄 Navigation manuelle vers /dashboard/admin");
    router.push("/dashboard/admin");
  };

  const goToArchivist = () => {
    console.log("🔄 Navigation manuelle vers /dashboard/archivist");
    router.push("/dashboard/archivist");
  };

  const goToAdminForce = () => {
    console.log("🔄 Navigation forcée vers /dashboard/admin");
    window.location.href = "/dashboard/admin";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-xl font-bold mb-4">🔍 Debug Authentification</h1>
        
        <div className="space-y-3 text-sm">
          <div><strong>Loading:</strong> {isLoading ? "Oui" : "Non"}</div>
          <div><strong>Authenticated:</strong> {isAuthenticated ? "Oui" : "Non"}</div>
          <div><strong>User:</strong> {user ? JSON.stringify(user, null, 2) : "Null"}</div>
          {user && (
            <div><strong>Redirect Path:</strong> {getRedirectPath(user.role)}</div>
          )}
          
          <div className="pt-4 space-y-2">
            <h3 className="font-semibold">Test Navigation:</h3>
            <button
              onClick={goToAdmin}
              className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
            >
              → Admin (router.push)
            </button>
            <button
              onClick={goToArchivist}
              className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
            >
              → Archivist (router.push)
            </button>
            <button
              onClick={goToAdminForce}
              className="w-full bg-red-500 text-white p-2 rounded hover:bg-red-600"
            >
              → Admin (window.location)
            </button>
          </div>

          <div className="pt-4">
            <h3 className="font-semibold">LocalStorage:</h3>
            <div className="text-xs bg-gray-100 p-2 rounded">
              <div><strong>Token:</strong> {localStorage.getItem("token")?.substring(0, 30)}...</div>
              <div><strong>User:</strong> {localStorage.getItem("user")}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
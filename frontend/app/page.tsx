"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const { isAuthenticated, isLoading, getRedirectPath, user } = useAuth();
  const router = useRouter();
  const [debugInfo, setDebugInfo] = useState<any>({});

  console.log("🏠 HomePage - État:", { isAuthenticated, isLoading, user });

  useEffect(() => {
    // REDIRECTION IMMÉDIATE DÉSACTIVÉE POUR TEST
    // // Vérification immédiate du localStorage
    // const token = localStorage.getItem("token");
    // const userData = localStorage.getItem("user");
    
    // console.log("🔍 Vérification immédiate localStorage:");
    // console.log("- Token:", token?.substring(0, 20) + "...");
    // console.log("- UserData:", userData);

    // if (token && userData) {
    //   try {
    //     const user = JSON.parse(userData);
    //     console.log("- User parsé:", user);
        
    //     if (user.id && user.email && user.role) {
    //       const path = user.role === "admin" ? "/dashboard/admin" : "/dashboard/archivist";
    //       console.log("🚀 REDIRECTION IMMÉDIATE vers:", path);
    //       window.location.href = path;
    //       return;
    //     }
    //   } catch (e) {
    //     console.error("Erreur parsing user:", e);
    //   }
    // }

    const info = {
      isLoading,
      isAuthenticated,
      user,
      userRole: user?.role,
      redirectPath: user ? getRedirectPath(user.role) : null,
      localStorage_token: localStorage.getItem("token")?.substring(0, 20) + "...",
      localStorage_user: localStorage.getItem("user")
    };
    setDebugInfo(info);
    console.log("🔍 Debug info complet:", info);

    if (!isLoading && (!isAuthenticated || !user)) {
      console.log("🔄 Redirection vers login");
      router.push("/login");
    }
  }, [isAuthenticated, isLoading, user, getRedirectPath, router]);

  const testAdminAccess = () => {
    console.log("🧪 Test d'accès admin direct");
    window.location.href = "/dashboard/admin";
  };

  const testArchivistAccess = () => {
    console.log("🧪 Test d'accès archivist direct");
    window.location.href = "/dashboard/archivist";
  };

  const clearAllData = () => {
    console.log("🧹 Nettoyage complet des données");
    localStorage.clear();
    window.location.reload();
  };

  const testNavigation = () => {
    console.log("🧪 Test navigation avec router.push");
    router.push("/dashboard/admin");
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4 max-w-md">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Chargement...</p>
        
        {/* Debug Info */}
        <div className="bg-gray-100 p-4 rounded text-left text-xs">
          <h3 className="font-bold mb-2">🔍 Debug Info:</h3>
          <pre>{JSON.stringify(debugInfo, null, 2)}</pre>
        </div>

        {/* Boutons de test */}
        <div className="space-y-2">
          <button
            onClick={testAdminAccess}
            className="w-full bg-red-500 text-white p-2 rounded hover:bg-red-600"
          >
            🔐 Tester Accès Admin
          </button>
          <button
            onClick={testArchivistAccess}
            className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
          >
            🔐 Tester Accès Archivist
          </button>
          <button
            onClick={clearAllData}
            className="w-full bg-gray-500 text-white p-2 rounded hover:bg-gray-600"
          >
            🧹 Nettoyer Données
          </button>
        </div>
      </div>
    </div>
  );
}

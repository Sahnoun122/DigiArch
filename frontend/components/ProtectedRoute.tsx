"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
  requiredRole?: string;
}

export default function ProtectedRoute({ children, allowedRoles, requiredRole }: ProtectedRouteProps) {
  const { user, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();
  const [localAuth, setLocalAuth] = useState<any>(null);

  // Combiner allowedRoles et requiredRole
  const roles = allowedRoles || (requiredRole ? [requiredRole] : []);

  // Vérification immédiate du localStorage
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    
    if (token && userData) {
      try {
        const user = JSON.parse(userData);
        setLocalAuth({ token, user });
        console.log("🛡️ ProtectedRoute - Auth localStorage détectée:", user);
      } catch (e) {
        console.error("🛡️ Erreur parsing localStorage:", e);
      }
    }
  }, []);

  console.log("🛡️ ProtectedRoute État complet:", {
    isLoading,
    isAuthenticated,
    user,
    localAuth,
    roles,
    requiredRole
  });

  // Si on a des données locales valides, laisser passer
  const hasValidLocalAuth = localAuth?.token && localAuth?.user?.role;
  const currentUserRole = user?.role || localAuth?.user?.role;

  console.log("🛡️ Vérification accès:", {
    hasValidLocalAuth,
    currentUserRole,
    rolesRequired: roles,
    shouldAllow: hasValidLocalAuth && (!roles.length || (currentUserRole && roles.includes(currentUserRole)))
  });

  // Redirection seulement si vraiment nécessaire
  useEffect(() => {
    if (!isLoading) {
      const hasAnyAuth = isAuthenticated || hasValidLocalAuth;
      
      if (!hasAnyAuth) {
        console.log("🛡️ Aucune authentification, redirection login");
        router.push("/login");
        return;
      }

      if (roles.length > 0 && currentUserRole && !roles.includes(currentUserRole)) {
        console.log("🛡️ Rôle incorrect:", currentUserRole, "vs requis:", roles);
        router.push("/");
        return;
      }

      console.log("🛡️ ✅ ACCÈS AUTORISÉ pour rôle:", currentUserRole);
    }
  }, [isAuthenticated, isLoading, hasValidLocalAuth, currentUserRole, roles, router]);

  // Affichage en cours de chargement
  if (isLoading && !hasValidLocalAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Vérification des permissions...</p>
        </div>
      </div>
    );
  }

  // Si on a une auth valide (Context OU localStorage), autoriser l'accès
  const shouldAllowAccess = isAuthenticated || hasValidLocalAuth;
  const hasRequiredRole = !roles.length || (currentUserRole && roles.includes(currentUserRole));

  if (shouldAllowAccess && hasRequiredRole) {
    return <>{children}</>;
  }

  // Sinon, afficher un message d'erreur
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center max-w-md">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Accès Refusé</h1>
        <p className="text-gray-600 mb-4">
          Rôle requis: {roles.join(" ou ")}<br/>
          Votre rôle: {currentUserRole || "Non défini"}
        </p>
        <button 
          onClick={() => router.push("/")}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Retour à l'accueil
        </button>
      </div>
    </div>
  );
}
"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const { login, isAuthenticated, getRedirectPath, user } = useAuth();
  const router = useRouter();

  // Rediriger si déjà connecté selon le rôle
  useEffect(() => {
    if (isAuthenticated && user) {
      const redirectPath = getRedirectPath(user.role);
      router.push(redirectPath);
    }
  }, [isAuthenticated, user, getRedirectPath, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      // La redirection est maintenant gérée directement dans la fonction login
    } catch (err: any) {
      setError(err.response?.data?.message || "Email ou mot de passe incorrect");
    } finally {
      setLoading(false);
    }
  };
  const quickTestLogin = async (testEmail: string, testPassword: string) => {
    setEmail(testEmail);
    setPassword(testPassword);
    setError("");
    setLoading(true);

    try {
      await login(testEmail, testPassword);
      router.push("/dashboard");
    } catch (error: any) {
      setError(error.message || "Erreur de connexion");
    } finally {
      setLoading(false);
    }
  };

  const clearStorage = () => {
    console.log("🧹 Nettoyage manuel déclenché");
    
    // Nettoyage super agressif
    localStorage.clear();
    sessionStorage.clear();
    
    // Nettoyer les cookies
    document.cookie.split(";").forEach(function(c) { 
      document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
    });
    
    // Forcer le nettoyage du cache avec cache API si disponible
    if ('caches' in window) {
      caches.keys().then(function(names) {
        names.forEach(function(name) {
          caches.delete(name);
        });
      });
    }
    
    setError("");
    console.log("✅ Nettoyage manuel terminé");
    
    // Redirection forcée avec timestamp pour éviter le cache
    window.location.href = window.location.origin + "/login?t=" + Date.now();
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            DigiArch
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Connectez-vous à votre compte
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Votre email"
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Mot de passe
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder="Votre mot de passe"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? "Connexion..." : "Se connecter"}
            </button>
          </div>

          {/* Boutons de test rapide */}
          <div className="space-y-2">
            <p className="text-sm text-gray-600 text-center">Tests rapides :</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => quickTestLogin("admin@digiarch.com", "admin123")}
                disabled={loading}
                className="flex-1 py-2 px-3 text-xs bg-green-500 text-white rounded hover:bg-green-600 disabled:bg-gray-400"
              >
                Admin
              </button>
              <button
                type="button"
                onClick={() => quickTestLogin("archivist@digiarch.com", "archivist123")}
                disabled={loading}
                className="flex-1 py-2 px-3 text-xs bg-yellow-500 text-white rounded hover:bg-yellow-600 disabled:bg-gray-400"
              >
                Archivist
              </button>
              <button
                type="button"
                onClick={() => quickTestLogin("test@test.com", "test123")}
                disabled={loading}
                className="flex-1 py-2 px-3 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-400"
              >
                Test
              </button>
            </div>
          </div>

          {/* Test de redirection directe */}
          <div className="space-y-2">
            <p className="text-sm text-gray-600 text-center">Test redirection :</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => window.location.href = "/dashboard/admin"}
                className="flex-1 py-2 px-3 text-xs bg-purple-500 text-white rounded hover:bg-purple-600"
              >
                → Admin
              </button>
              <button
                type="button"
                onClick={() => window.location.href = "/dashboard/archivist"}
                className="flex-1 py-2 px-3 text-xs bg-orange-500 text-white rounded hover:bg-orange-600"
              >
                → Archivist
              </button>
            </div>
          </div>

          <div className="text-center">
            <Link 
              href="/test-accounts"
              className="text-sm text-blue-600 hover:text-blue-500"
            >
              📋 Voir les comptes de test disponibles
            </Link>
          </div>

          {/* Bouton de nettoyage plus visible */}
          <div className="text-center bg-red-50 border border-red-200 rounded p-3">
            <p className="text-xs text-red-600 mb-2">Problème de connexion ?</p>
            <button
              type="button"
              onClick={clearStorage}
              className="text-sm bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              🧹 NETTOYER COMPLÈTEMENT
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
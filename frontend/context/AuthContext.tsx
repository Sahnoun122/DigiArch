"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { User } from "@/types/user";
import api from "@/lib/axios";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  getRedirectPath: (role: "admin" | "archivist") => string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Calculer isAuthenticated basé sur user ET token
  const isAuthenticated = !!user && !!localStorage.getItem("token");

  console.log("🔍 AuthProvider State:", { user, isLoading, isAuthenticated });

  // Vérifier l'authentification au chargement
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    try {
      const token = localStorage.getItem("token");
      const userData = localStorage.getItem("user");

      console.log("🔍 checkAuth - token:", token?.substring(0, 20) + "...");
      console.log("🔍 checkAuth - userData:", userData);

      if (token && token !== "undefined" && token !== "null" && userData && userData !== "null" && userData !== "undefined") {
        const user = JSON.parse(userData);
        
        console.log("🔍 checkAuth - user parsé:", user);
        
        // Vérifier que c'est un format valide (nouveau format avec id)
        if (user.id && user.email && user.role) {
          console.log("✅ checkAuth - User valide, mise à jour du state");
          setUser(user);
          
          // Redirection automatique si on est sur la page d'accueil
          setTimeout(() => {
            const currentPath = window.location.pathname;
            console.log("🔍 Chemin actuel:", currentPath);
            
            if (currentPath === "/" || currentPath === "/login") {
              const targetPath = user.role === "admin" ? "/dashboard/admin" : "/dashboard/archivist";
              console.log("🚀 Redirection automatique vers:", targetPath);
              window.location.href = targetPath;
            }
          }, 2000); // Délai plus long pour s'assurer que tout est chargé
        } else {
          console.log("🧹 checkAuth - Format de données incorrect détecté");
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setUser(null);
        }
      } else {
        console.log("🔍 checkAuth - Pas de données valides, user = null");
        setUser(null);
      }
    } catch (error) {
      console.error("❌ Erreur lors de la vérification auth:", error);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
    } finally {
      setIsLoading(false);
      console.log("✅ checkAuth - isLoading = false");
    }
  };

  const login = async (email: string, password: string) => {
    try {
      // Tentative avec le backend réel
      try {
        const response = await api.post("/auth/login", { email, password });
        const { accessToken, user: userData } = response.data; // Corriger: accessToken au lieu de access_token
        
        console.log("✅ Backend réponse:", { accessToken, userData });
        
        // Adapter le format backend vers le format frontend
        const adaptedUser: User = {
          id: userData.email, // Utiliser email comme ID temporaire
          email: userData.email,
          role: userData.role as "admin" | "archivist",
        };
        
        console.log("🔄 User adapté:", adaptedUser);
        
        localStorage.setItem("token", accessToken);
        localStorage.setItem("user", JSON.stringify(adaptedUser));
        setUser(adaptedUser);
        
        console.log("✅ User mis à jour dans le state:", adaptedUser);
        console.log("✅ localStorage mis à jour");
        
        // Redirection immédiate après connexion - plus simple
        setTimeout(() => {
          const path = adaptedUser.role === "admin" ? "/dashboard/admin" : "/dashboard/archivist";
          console.log("🚀 Redirection immédiate vers:", path);
          window.location.href = path;
        }, 500);
        
        return;
      } catch (backendError) {
        console.warn("Backend non disponible, utilisation du mode test:", backendError);
      }

      // Mode test/fallback si le backend n'est pas disponible
      const testUsers = [
        { email: "admin@digiarch.com", password: "admin123", role: "admin" },
        { email: "archivist@digiarch.com", password: "archivist123", role: "archivist" },
        { email: "test@test.com", password: "test123", role: "archivist" },
      ];

      console.log("🔍 Debug login - Email reçu:", `"${email}"`);
      console.log("🔍 Debug login - Password reçu:", `"${password}"`);
      console.log("🔍 Debug login - Comptes disponibles:", testUsers.map(u => ({ email: u.email, password: u.password })));

      const testUser = testUsers.find(u => u.email === email && u.password === password);
      
      if (!testUser) {
        throw new Error("Email ou mot de passe incorrect");
      }

      const mockUser: User = {
        id: Date.now().toString(),
        email: testUser.email,
        role: testUser.role as "admin" | "archivist",
      };

      const mockToken = `test_token_${Date.now()}`;

      localStorage.setItem("token", mockToken);
      localStorage.setItem("user", JSON.stringify(mockUser));
      setUser(mockUser);

      // Redirection immédiate pour les comptes de test aussi - plus simple
      setTimeout(() => {
        const path = mockUser.role === "admin" ? "/dashboard/admin" : "/dashboard/archivist";
        console.log("🚀 Redirection test immédiate vers:", path);
        window.location.href = path;
      }, 500);

    } catch (error) {
      console.error("Erreur de connexion:", error);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  const getRedirectPath = (role: "admin" | "archivist") => {
    switch (role) {
      case "admin":
        return "/dashboard/admin";
      case "archivist":
        return "/dashboard/archivist";
      default:
        return "/dashboard";
    }
  };

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    getRedirectPath,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth doit être utilisé dans un AuthProvider");
  }
  return context;
}

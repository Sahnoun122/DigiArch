"use client";

import { useEffect } from "react";

export default function ForceCleanup({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Vérification immédiate au montage du composant
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");
    
    console.log("🔍 Vérification token:", token);
    console.log("🔍 Vérification user:", user);
    
    let needsCleanup = false;
    
    // Vérifier spécifiquement pour "undefined" string
    if (token === "undefined") {
      console.log("❌ Token 'undefined' string détecté");
      needsCleanup = true;
    }
    
    // Vérifier UNIQUEMENT les anciennes données avec fullName ET sans id
    if (user && user.includes('"fullName"')) {
      try {
        const userData = JSON.parse(user);
        // Seulement nettoyer si c'est l'ancien format (fullName + pas d'id)
        if (userData.fullName && !userData.id) {
          console.log("❌ ANCIEN format user avec fullName et sans id détecté");
          needsCleanup = true;
        } else {
          console.log("✅ Format user valide (avec id) - pas de nettoyage");
        }
      } catch (e) {
        console.log("❌ User data corrompu");
        needsCleanup = true;
      }
    }
    
    if (needsCleanup) {
      console.log("🧹 NETTOYAGE SPÉCIFIQUE EN COURS...");
      
      // Nettoyage ciblé seulement
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      
      console.log("✅ Nettoyage spécifique terminé");
      return;
    }
    
    console.log("✅ Données propres, pas de nettoyage nécessaire");
  }, []);

  return <>{children}</>;
}
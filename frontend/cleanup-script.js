// Script de nettoyage forcé - à exécuter dans la console du navigateur (F12)

console.log("🧹 DÉMARRAGE DU NETTOYAGE FORCÉ...");

// 1. Nettoyer localStorage
console.log("📋 localStorage avant:", { ...localStorage });
localStorage.clear();
console.log("✅ localStorage nettoyé");

// 2. Nettoyer sessionStorage
sessionStorage.clear();
console.log("✅ sessionStorage nettoyé");

// 3. Nettoyer tous les cookies
document.cookie.split(";").forEach(function(c) { 
  document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
});
console.log("✅ Cookies nettoyés");

// 4. Vérification finale
console.log("📋 localStorage après:", { ...localStorage });
console.log("📋 sessionStorage après:", { ...sessionStorage });

console.log("🎉 NETTOYAGE TERMINÉ ! Redirection vers login...");

// 5. Redirection forcée
window.location.href = window.location.origin + "/login";
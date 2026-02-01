import { AuthProvider } from "@/context/AuthContext";
import ForceCleanup from "@/components/ForceCleanup";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <ForceCleanup>
          <AuthProvider>
            {children}
          </AuthProvider>
        </ForceCleanup>
      </body>
    </html>
  );
}

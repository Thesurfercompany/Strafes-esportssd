// src/app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { AuthContextProvider } from "@/context/AuthContext"; // assuming context is here
import LayoutShell from "@/components/LayoutShell";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  title: "Strafe",
  description: "Valorant stats dashboard with AI analysis",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div id="portal" />
        {/* AuthProvider must be a client component */}
        <AuthContextProvider>
          <LanguageProvider>
            <LayoutShell>{children}</LayoutShell>
          </LanguageProvider>
        </AuthContextProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { DashboardProvider } from "@/components/providers/dashboard-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SlidePop - Création de Carrousels avec IA",
  description: "Créez des carrousels professionnels en quelques clics grâce à l'intelligence artificielle",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <DashboardProvider>
          {children}
        </DashboardProvider>
      </body>
    </html>
  );
}

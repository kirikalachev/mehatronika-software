import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "AquaSense — Black Sea Environmental Monitoring",
  description:
    "Real-time environmental monitoring dashboard for the Black Sea Varna Coast",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-navy text-gray-200 min-h-screen">
        <Navbar />
        <main className="pt-16">{children}</main>
        <div className="fixed bottom-3 right-4 text-[10px] text-gray-600 font-mono z-50">
          AquaSense v1.0 | Hackathon 2024
        </div>
      </body>
    </html>
  );
}

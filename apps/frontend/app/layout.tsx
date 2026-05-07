import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nortflank Monitoring Dashboard",
  description: "Real-time monitoring dashboard for Nortflank infrastructure",
  keywords: ["monitoring", "dashboard", "nortflank", "infrastructure"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col min-h-screen">
          {/* Header */}
          <header className="border-b bg-white dark:bg-slate-900 sticky top-0 z-40">
            <div className="container-custom py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">NM</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold">Monitoring Dashboard</h1>
                  <p className="text-xs text-muted-foreground">
                    {process.env.NEXT_PUBLIC_APP_NAME || "Nortflank Infrastructure"}
                  </p>
                </div>
              </div>
              <div className="text-sm text-muted-foreground">
                Last updated: {new Date().toLocaleTimeString()}
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 container-custom py-8">
            {children}
          </main>

          {/* Footer */}
          <footer className="border-t bg-white dark:bg-slate-900 mt-12">
            <div className="container-custom py-6 text-center text-sm text-muted-foreground">
              <p>Nortflank Monitoring Dashboard v1.0 • Built with Next.js + TypeScript</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}

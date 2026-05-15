import React from 'react';
import { Navbar } from '../navbar';
import { Footer } from '../footer';
import { Providers } from '../providers';

export function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <div className="min-h-screen bg-midnight text-stadium-white selection:bg-electric selection:text-midnight">
        <Navbar />
        <main className="pt-24 min-h-[calc(100vh-80px)]">
          {children}
        </main>
        <Footer />
      </div>
    </Providers>
  );
}

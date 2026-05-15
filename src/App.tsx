import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import { HelmetProvider } from 'react-helmet-async';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { RootLayout } from './components/layout/RootLayout';

// Lazy Load Pages
const Home = lazy(() => import('./pages/Home'));
const Matches = lazy(() => import('./pages/Matches'));
const News = lazy(() => import('./pages/News'));
const ArticleDetail = lazy(() => import('./pages/ArticleDetail'));
const TeamDetail = lazy(() => import('./pages/TeamDetail'));
const PlayerDetail = lazy(() => import('./pages/PlayerDetail'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const DesignSystem = lazy(() => import('./pages/DesignSystem'));
// const TestLoader = lazy(() => import('./pages/TestLoader'));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function AppContent() {
  return (
    <Router>
      <RootLayout>
        <Suspense fallback={<div className="min-h-screen bg-midnight flex items-center justify-center"><div className="w-8 h-8 border-2 border-electric border-t-transparent rounded-full animate-spin" /></div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/matches" element={<Matches />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:slug" element={<ArticleDetail />} />
            <Route path="/team/:slug" element={<TeamDetail />} />
            <Route path="/player/:slug" element={<PlayerDetail />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/design-system" element={<DesignSystem />} />
            {/* <Route path="/test-loader" element={<TestLoader />} /> */}
          </Routes>
        </Suspense>
      </RootLayout>
    </Router>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <SocketProvider>
            <AppContent />
            <Analytics />
            <SpeedInsights />
          </SocketProvider>
        </AuthProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

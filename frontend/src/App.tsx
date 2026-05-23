import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatedRoutes } from "@/components/AnimatedRoutes";
import { PageTransition } from "@/components/PageTransition";
import { AuthProvider, useAuth } from "./lib/AuthContext";
import Index from "./pages/Index";
import LoginPage from "./pages/LoginPage";
import AuthCallback from "./pages/AuthCallback";
import Dashboard from "./pages/Dashboard";
import DatesPage from "./pages/DatesPage";
import GuidancePage from "./pages/GuidancePage";
import MilestonesPage from "./pages/MilestonesPage";
import AnalysisPage from "./pages/AnalysisPage";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
    mutations: {
      retry: 1,
    },
  },
});

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  if (!user) return <Navigate to="/login" replace />
  return <>{children}</>
}

function GuestRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  if (user) return <Navigate to="/dashboard" replace />
  return <>{children}</>
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<GuestRoute><PageTransition transition="fade"><Index /></PageTransition></GuestRoute>} />
      <Route path="/login" element={<GuestRoute><PageTransition transition="fade"><LoginPage /></PageTransition></GuestRoute>} />
      <Route path="/auth/callback" element={<PageTransition transition="fade"><AuthCallback /></PageTransition>} />
      <Route path="/dashboard" element={<ProtectedRoute><PageTransition transition="slide-up"><Dashboard /></PageTransition></ProtectedRoute>} />
      <Route path="/dates" element={<ProtectedRoute><PageTransition transition="slide-up"><DatesPage /></PageTransition></ProtectedRoute>} />
      <Route path="/guidance" element={<ProtectedRoute><PageTransition transition="slide-up"><GuidancePage /></PageTransition></ProtectedRoute>} />
      <Route path="/milestones" element={<ProtectedRoute><PageTransition transition="slide-up"><MilestonesPage /></PageTransition></ProtectedRoute>} />
      <Route path="/analysis" element={<ProtectedRoute><PageTransition transition="slide-up"><AnalysisPage /></PageTransition></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><PageTransition transition="slide-up"><SettingsPage /></PageTransition></ProtectedRoute>} />
      <Route path="*" element={<PageTransition transition="fade"><NotFound /></PageTransition>} />
    </Routes>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <AuthProvider>
            <AnimatedRoutes>
              <AppRoutes />
            </AnimatedRoutes>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App

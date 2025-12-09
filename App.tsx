import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Layout from './components/ui/Layout';
import PublicLayout from './components/ui/PublicLayout';
import Dashboard from './views/Dashboard';
import LearningPathView from './views/LearningPath';
import Resources from './views/Resources';
import QuizView from './views/Quiz';
import Profile from './views/Profile';
import LandingPage from './views/LandingPage';
import Login from './views/auth/Login';
import Signup from './views/auth/Signup';
import Onboarding from './views/Onboarding';
import { LearningProvider, useLearning } from './context/LearningContext';

// Protected Route Wrapper
const ProtectedRoute = () => {
  const { isAuthenticated, hasOnboarded } = useLearning();
  
  if (!isAuthenticated) {
    return <Navigate to="/welcome" replace />;
  }

  if (!hasOnboarded) {
    return <Navigate to="/onboarding" replace />;
  }

  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

// Onboarding Route Wrapper (Auth required, but skip onboarding check to avoid loop)
const OnboardingRoute = () => {
  const { isAuthenticated, hasOnboarded } = useLearning();
  
  if (!isAuthenticated) {
    return <Navigate to="/welcome" replace />;
  }
  
  if (hasOnboarded) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

// Public Route Wrapper (Redirect to dashboard if already logged in)
const PublicRoute = () => {
  const { isAuthenticated, hasOnboarded } = useLearning();

  if (isAuthenticated && hasOnboarded) {
    return <Navigate to="/dashboard" replace />;
  }
  
  if (isAuthenticated && !hasOnboarded) {
    return <Navigate to="/onboarding" replace />;
  }

  return (
    <PublicLayout>
      <Outlet />
    </PublicLayout>
  );
};

const AppRoutes = () => {
  return (
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicRoute />}>
            <Route path="/welcome" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Route>
          
          {/* Onboarding */}
          <Route element={<OnboardingRoute />}>
            <Route path="/onboarding" element={<Onboarding />} />
          </Route>

          {/* Protected App Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/path" element={<LearningPathView />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/quiz/:moduleId" element={<QuizView />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          
          {/* Catch all */}
          <Route path="*" element={<Navigate to="/welcome" replace />} />
        </Routes>
      </Router>
  );
}

const App: React.FC = () => {
  return (
    <LearningProvider>
      <AppRoutes />
    </LearningProvider>
  );
};

export default App;
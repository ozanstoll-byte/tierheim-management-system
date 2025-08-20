import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthProvider } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { useAuth } from './contexts/AuthContext';
import Layout from './components/Layout/Layout';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import Animals from './pages/Animals/Animals';
import AnimalDetail from './pages/Animals/AnimalDetail';
import AnimalForm from './pages/Animals/AnimalForm';
import Missions from './pages/Missions/Missions';
import MissionDetail from './pages/Missions/MissionDetail';
import MissionForm from './pages/Missions/MissionForm';
import Calls from './pages/Calls/Calls';
import CallDetail from './pages/Calls/CallDetail';
import CallForm from './pages/Calls/CallForm';
import Analytics from './pages/Analytics/Analytics';
import Settings from './pages/Settings/Settings';
import Profile from './pages/Profile/Profile';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

const AppRoutes = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center' }}
        >
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🐾</div>
          <div style={{ fontSize: '24px', fontWeight: 600 }}>Tierheim Management 2.0</div>
          <div style={{ fontSize: '16px', opacity: 0.8, marginTop: '8px' }}>Wird geladen...</div>
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          {/* Animals Routes */}
          <Route path="/animals" element={
            <ProtectedRoute>
              <Animals />
            </ProtectedRoute>
          } />
          <Route path="/animals/new" element={
            <ProtectedRoute>
              <AnimalForm />
            </ProtectedRoute>
          } />
          <Route path="/animals/:id" element={
            <ProtectedRoute>
              <AnimalDetail />
            </ProtectedRoute>
          } />
          <Route path="/animals/:id/edit" element={
            <ProtectedRoute>
              <AnimalForm />
            </ProtectedRoute>
          } />

          {/* Missions Routes */}
          <Route path="/missions" element={
            <ProtectedRoute>
              <Missions />
            </ProtectedRoute>
          } />
          <Route path="/missions/new" element={
            <ProtectedRoute>
              <MissionForm />
            </ProtectedRoute>
          } />
          <Route path="/missions/:id" element={
            <ProtectedRoute>
              <MissionDetail />
            </ProtectedRoute>
          } />
          <Route path="/missions/:id/edit" element={
            <ProtectedRoute>
              <MissionForm />
            </ProtectedRoute>
          } />

          {/* Calls Routes */}
          <Route path="/calls" element={
            <ProtectedRoute>
              <Calls />
            </ProtectedRoute>
          } />
          <Route path="/calls/new" element={
            <ProtectedRoute>
              <CallForm />
            </ProtectedRoute>
          } />
          <Route path="/calls/:id" element={
            <ProtectedRoute>
              <CallDetail />
            </ProtectedRoute>
          } />
          <Route path="/calls/:id/edit" element={
            <ProtectedRoute>
              <CallForm />
            </ProtectedRoute>
          } />

          {/* Analytics & Settings */}
          <Route path="/analytics" element={
            <ProtectedRoute>
              <Analytics />
            </ProtectedRoute>
          } />
          <Route path="/settings" element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </Layout>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AppRoutes />
      </NotificationProvider>
    </AuthProvider>
  );
};

export default App;
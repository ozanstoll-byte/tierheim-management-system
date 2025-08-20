import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { useAuth } from './contexts/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Animals from './pages/Animals';
import Missions from './pages/Missions';
import Calls from './pages/Calls';
import AnimalForm from './pages/AnimalForm';
import MissionForm from './pages/MissionForm';
import CallForm from './pages/CallForm';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  return user ? <>{children}</> : <Navigate to="/login" />;
};

const AppRoutes: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return <Login />;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/animals" element={<Animals />} />
        <Route path="/animals/new" element={<AnimalForm />} />
        <Route path="/animals/:id/edit" element={<AnimalForm />} />
        <Route path="/missions" element={<Missions />} />
        <Route path="/missions/new" element={<MissionForm />} />
        <Route path="/calls" element={<Calls />} />
        <Route path="/calls/new" element={<CallForm />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
};

export default App;
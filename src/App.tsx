import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import GatekeeperPage from './pages/GatekeeperPage';
import DashboardPage from './pages/DashboardPage';
import FinancePage from './pages/FinancePage';
import ShortLinkPage from './pages/ShortLinkPage';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './hooks/useAuth';
import { Toaster } from './components/ui/sonner';

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <GatekeeperPage />} />
        <Route path="/s/:id" element={<ShortLinkPage />} />
        
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/finance" element={<FinancePage />} />
        </Route>

      </Routes>
    </Router>
    <Toaster richColors position="bottom-right" />
    </>
  );
}

export default App;

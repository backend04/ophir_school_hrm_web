import {createBrowserRouter, Navigate, RouterProvider, useNavigate} from 'react-router-dom';
import { useAuth } from './hooks/Auth/useAuth';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard/Index';
import { Employee } from './pages/Employee/Index';
import { MainLayout } from './layout/Main/MainLayout';
import { ProtectedRoute } from './components/ProtectedRoute';

function DashboardRouteWrapper() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <ProtectedRoute isAuthenticated={isAuthenticated}>
      <MainLayout user={user} onLogout={handleLogout} />
    </ProtectedRoute>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    path: 'login',
    element: <Login />,
  },
  {
    path: 'dashboard',
    element: <DashboardRouteWrapper />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'employees',
        element: <Employee />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/login" replace />,
  },
]);

export function App() {
  return <RouterProvider router={router} />;
}

export default App;
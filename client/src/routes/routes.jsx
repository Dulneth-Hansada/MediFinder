import HomePage from '../pages/Home/HomePage.jsx';
import ScanPage from '../pages/scan/ScanPage.jsx';
import PortalPage from '../pages/portal/PortalPage.jsx';
import AdminDashboard from '../pages/admin/AdminDashboard.jsx';

export const routes = [
  { path: '#home', element: <HomePage /> },
  { path: '#scan', element: <ScanPage /> },
  { path: '#portal', element: <PortalPage /> },
  { path: '#admin', element: <AdminDashboard /> },
];
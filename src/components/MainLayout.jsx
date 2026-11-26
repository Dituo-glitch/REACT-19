import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import { SettingsProvider } from '../context/SettingsContext';
import { ToastProvider } from '../context/ToastContext';

const MainLayout = () => (
  <SettingsProvider>
    <ToastProvider>
      <Navbar />
      <Outlet />
    </ToastProvider>
  </SettingsProvider>
);

export default MainLayout;

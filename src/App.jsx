import { createBrowserRouter, RouterProvider } from 'react-router';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Gastos from './pages/Gastos';
import GastoNuevo from './pages/GastoNuevo';
import GastoDetalle from './pages/GastoDetalle';
import GastoEditar from './pages/GastoEditar';
import NotFound from './pages/NotFound';

// Loaders
const gastosLoader = async () => {
  const res = await fetch('/api/expenses?_sort=date&_order=desc');
  if (!res.ok) throw new Error('Error al cargar gastos');
  return res.json();
};

const gastoLoader = async ({ params }) => {
  const res = await fetch(`/api/expenses/${params.id}`);
  if (!res.ok) throw new Error('Gasto no encontrado');
  return res.json();
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Gastos />, loader: gastosLoader },
      { path: 'gastos', element: <Gastos />, loader: gastosLoader },
      { path: 'gastos/nuevo', element: <GastoNuevo /> },
      { path: 'gastos/:id', element: <GastoDetalle />, loader: gastoLoader },
      { path: 'gastos/:id/editar', element: <GastoEditar />, loader: gastoLoader },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
// src/App.jsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from './components/MainLayout';
import ErrorPage from './components/ErrorPage';
import ExpensesPage from './pages/ExpensesPage';
import AddExpensePage from './pages/AddExpensePage';
import EditExpensePage from './pages/EditExpensePage';
import NotFoundPage from './pages/NotFoundPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        // Ruta sin path: los errores se muestran dentro del layout (con el menú)
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <ExpensesPage /> },
          { path: 'add', element: <AddExpensePage /> },
          { path: 'edit/:id', element: <EditExpensePage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}

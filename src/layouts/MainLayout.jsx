import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <ToastContainer position="bottom-right" autoClose={3000} />
      <footer className="bg-gray-800 text-white text-center py-4 text-sm mt-auto">
        CookBook &copy; 2026 - Hecho con React 19
      </footer>
    </div>
  )
}
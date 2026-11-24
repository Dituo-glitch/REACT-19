import { NavLink } from 'react-router'

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
      isActive
        ? 'border-orange-500 text-gray-900'
        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
    }`

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex space-x-8 h-16 items-center">
          <NavLink to="/" end className={linkClass}>Inicio</NavLink>
          <NavLink to="/recipes" className={linkClass}>Recetas</NavLink>
          <NavLink to="/add-recipe" className={linkClass}>Nueva Receta</NavLink>
          <NavLink to="/favorites" className={linkClass}>Favoritas</NavLink>
        </div>
      </div>
    </nav>
  )
}
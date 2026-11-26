import { NavLink } from 'react-router-dom';
import { FaWallet } from 'react-icons/fa';
import { CURRENCIES } from '../utils/format';
import { useSettings } from '../context/SettingsContext';

const linkClass = ({ isActive }) =>
  isActive
    ? 'bg-brand-900 text-white hover:bg-neutral-900 rounded-md px-3 py-2'
    : 'text-white hover:bg-neutral-900 rounded-md px-3 py-2';

const Navbar = () => {
  const { currency, setCurrency } = useSettings();

  return (
    <nav className="bg-brand-700 border-b border-brand-500">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-2">
          <NavLink className="flex items-center mr-4" to="/">
            <span className="bg-white text-brand-700 rounded-full p-2">
              <FaWallet />
            </span>
            <span className="hidden md:block text-white text-2xl font-bold ml-2">
              Mis Gastos
            </span>
          </NavLink>

          <div className="flex items-center space-x-2">
            <NavLink to="/" end className={linkClass}>
              Inicio
            </NavLink>
            <NavLink to="/add" className={linkClass}>
              Añadir gasto
            </NavLink>
            <select
              aria-label="Moneda"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="rounded-md px-2 py-2 text-sm"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import { CATEGORIES } from '../utils/format';

const fieldClass = 'border border-black rounded py-2 px-3 bg-white';

const Filters = ({ category, month, search, onCategory, onMonth, onSearch }) => (
  <div className="flex flex-col sm:flex-row gap-3 mb-6">
    <input
      type="search"
      aria-label="Buscar gasto"
      placeholder="Buscar por concepto..."
      value={search}
      onChange={(e) => onSearch(e.target.value)}
      className={`${fieldClass} flex-1`}
    />
    <select
      aria-label="Filtrar por categoría"
      value={category}
      onChange={(e) => onCategory(e.target.value)}
      className={fieldClass}
    >
      <option value="Todas">Todas las categorías</option>
      {CATEGORIES.map((c) => (
        <option key={c} value={c}>
          {c}
        </option>
      ))}
    </select>
    <input
      type="month"
      aria-label="Filtrar por mes"
      value={month}
      onChange={(e) => onMonth(e.target.value)}
      className={fieldClass}
    />
  </div>
);

export default Filters;

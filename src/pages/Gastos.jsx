import { useState, useEffect } from 'react';
import { getExpenses } from '../services/expensesApi';
import ExpenseCard from '../components/ExpenseCard';
import { useTransition } from 'react';

export default function Gastos() {
  const [expenses, setExpenses] = useState([]);
  const [filters, setFilters] = useState({ status: 'all' });
  const [loading, setLoading] = useState(true);

  // Cargar datos
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        setLoading(true);
        const data = await getExpenses(filters);
        if (!cancelled) setExpenses(data);
      } catch (error) {
        console.error('Error al cargar gastos:', error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [filters]);

  // Filtrar gastos
  const filteredExpenses = expenses.filter(exp => {
    if (filters.status === 'all') return true;
    if (filters.status === 'pending' && exp.status === 'pending') return true;
    if (filters.status === 'paid' && exp.status === 'paid') return true;
    return false;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Gastos</h1>
      
      {/* Filtros */}
      <div className="mb-6 flex space-x-4">
        <button 
          onClick={() => setFilters({ status: 'all' })}
          className="px-4 py-2 bg-gray-100 rounded hover:bg-gray-300 text-gray-700"
          aria-pressed={filters.status === 'all'}
        >
          Todas
        </button>
        <button 
          onClick={() => setFilters({ status: 'pending' })}
          className="px-4 py-2 bg-red-100 rounded hover:bg-red-300 text-gray-700"
          aria-pressed={filters.status === 'pending'}
        >
          Pendiente
        </button>
        <button 
          onClick={() => setFilters({ status: 'paid' })}
          className="px-4 py-2 bg-green-100 rounded hover:bg-green-300 text-gray-700"
          aria-pressed={filters.status === 'paid'}
        >
          Pagadas
        </button>
      </div>

      {loading ? (
        <div className="text-center py-10">Cargando...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredExpenses.map(exp => (
            <ExpenseCard 
                key={exp.id} 
                expense={exp} 
                onToggleStatus={() => {
                  // Usamos useOptimistic en el componente, no aquí
                  // Este es un ejemplo simplificado para ilustrar
                  // En la implementación real, el toggleStatus se define en ExpenseCard
                }} 
              />
            ))}
          </div>
        )}

      {/* Totales */}
      <div className="mt-8 text-center text-gray-600">
        <p>Total Pagado: ${expenses.filter(e => e.status === 'paid').reduce((sum, e) => sum + e.amount, 0)}</p>
        <p>Total Pendiente: ${expenses.filter(e => e.status === 'pending').reduce((sum, e) => sum + e.amount, 0)}</p>
      </div>
    </div>
  );
}
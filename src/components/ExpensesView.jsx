// Lista de gastos con filtros, resumen y acciones optimistas.
// React 19: useOptimistic + useTransition + useDeferredValue.
import {
  startTransition,
  useDeferredValue,
  useOptimistic,
  useState,
} from 'react';
import { Link } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';
import ExpenseItem from './ExpenseItem';
import Filters from './Filters';
import Summary from './Summary';
import { deleteExpense, updateExpense } from '../api/expenses';
import { useToast } from '../context/ToastContext';

function optimisticReducer(current, action) {
  switch (action.type) {
    case 'delete':
      return current.filter((e) => e.id !== action.id);
    case 'toggle':
      return current.map((e) =>
        e.id === action.id ? { ...e, paid: !e.paid } : e
      );
    default:
      return current;
  }
}

const ExpensesView = ({ initialExpenses }) => {
  const { showToast } = useToast();
  const [expenses, setExpenses] = useState(initialExpenses);
  const [optimisticExpenses, applyOptimistic] = useOptimistic(
    expenses,
    optimisticReducer
  );

  const [category, setCategory] = useState('Todas');
  const [month, setMonth] = useState('');
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);

  // Se ejecutan como acciones de <form>: el cambio se ve al instante y,
  // si la API falla, React lo revierte solo.
  async function toggleAction(expense) {
    applyOptimistic({ type: 'toggle', id: expense.id });
    try {
      const saved = await updateExpense(expense.id, {
        ...expense,
        paid: !expense.paid,
      });
      // Después de un await, el cambio de estado se envuelve en startTransition
      startTransition(() =>
        setExpenses((current) =>
          current.map((e) => (e.id === saved.id ? saved : e))
        )
      );
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  async function deleteAction(expense) {
    if (!window.confirm(`¿Borrar "${expense.title}"?`)) return;
    applyOptimistic({ type: 'delete', id: expense.id });
    try {
      await deleteExpense(expense.id);
      startTransition(() =>
        setExpenses((current) => current.filter((e) => e.id !== expense.id))
      );
      showToast('Gasto eliminado');
    } catch (error) {
      showToast(error.message, 'error');
    }
  }

  const query = deferredSearch.trim().toLowerCase();
  const visible = optimisticExpenses.filter(
    (e) =>
      (category === 'Todas' || e.category === category) &&
      (!month || e.date.startsWith(month)) &&
      (!query || e.title.toLowerCase().includes(query))
  );

  return (
    <section className="bg-brand-50 px-4 py-10 min-h-screen">
      <div className="container m-auto max-w-5xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-brand-500">Mis gastos</h1>
          <Link
            to="/add"
            className="bg-brand-500 hover:bg-brand-600 text-white font-bold py-2 px-4 rounded-full flex items-center gap-2"
          >
            <FaPlus /> Añadir gasto
          </Link>
        </div>

        <Summary expenses={visible} />

        <Filters
          category={category}
          month={month}
          search={search}
          onCategory={setCategory}
          onMonth={setMonth}
          onSearch={setSearch}
        />

        {visible.length === 0 ? (
          <p className="text-center text-neutral-500 py-12">
            No hay gastos que mostrar.
          </p>
        ) : (
          <ul className="space-y-4">
            {visible.map((expense) => (
              <ExpenseItem
                key={expense.id}
                expense={expense}
                onToggle={toggleAction}
                onDelete={deleteAction}
              />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default ExpensesView;

// Los botones de pagar y borrar son <form action={...}>:
// React 19 ejecuta la acción dentro de una transición, lo que permite useOptimistic.
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaRegClock, FaEdit, FaTrash } from 'react-icons/fa';
import { CATEGORY_STYLES, formatDate } from '../utils/format';
import { useMoney } from '../hooks/useMoney';

const ExpenseItem = ({ expense, onToggle, onDelete }) => {
  const money = useMoney();

  return (
    <li
      className="bg-white rounded-xl shadow-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      data-testid="expense"
    >
      <div>
        <h3 className="text-lg font-bold">{expense.title}</h3>
        <div className="flex flex-wrap items-center gap-2 text-sm mt-1">
          <span
            className={`px-2 py-1 rounded ${
              CATEGORY_STYLES[expense.category] ?? CATEGORY_STYLES.Otros
            }`}
          >
            {expense.category}
          </span>
          <span className="text-neutral-600">{formatDate(expense.date)}</span>
        </div>
        {expense.note && (
          <p className="text-neutral-600 text-sm mt-2">{expense.note}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xl font-bold">
          {money(expense.amount)}
        </span>

        <form action={() => onToggle(expense)}>
          <button
            type="submit"
            className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold ${
              expense.paid
                ? 'bg-success-100 text-success-800'
                : 'bg-warning-100 text-warning-800'
            }`}
            aria-label={
              expense.paid ? 'Marcar como pendiente' : 'Marcar como pagado'
            }
          >
            {expense.paid ? <FaCheckCircle /> : <FaRegClock />}
            {expense.paid ? 'Pagado' : 'Pendiente'}
          </button>
        </form>

        <Link
          to={`/edit/${expense.id}`}
          className="text-brand-600 hover:text-brand-800 p-2"
          aria-label={`Editar ${expense.title}`}
        >
          <FaEdit />
        </Link>

        <form action={() => onDelete(expense)}>
          <button
            type="submit"
            className="text-danger-600 hover:text-danger-800 p-2"
            aria-label={`Borrar ${expense.title}`}
          >
            <FaTrash />
          </button>
        </form>
      </div>
    </li>
  );
};

export default ExpenseItem;

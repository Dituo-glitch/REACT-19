import { useLoaderData, Link } from 'react-router';
import { deleteExpense } from '../services/expensesApi';
import { useTransition } from 'react';
import { toast } from 'react-toastify';

export default function GastoDetalle() {
  const gasto = useLoaderData();
  const [isPending, startTransition] = useTransition();

  const handleDelete = async () => {
    if (!window.confirm('¿Estás seguro de eliminar este gasto?')) return;

    startTransition(async () => {
      try {
        await deleteExpense(gasto.id);
        toast.success('Gasto eliminado correctamente');
        window.location.href = '/gastos';
      } catch (error) {
        toast.error('Error al eliminar el gasto');
        console.error(error);
      }
    });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Detalle del Gasto</h1>
        <Link to="/gastos" className="text-gray-500 hover:text-gray-700">
          ← Volver al listado
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <span className={`text-4xl font-bold ${
            gasto.status === 'paid' ? 'text-green-600' : 'text-red-600'
          }`}>
            ${gasto.amount}
          </span>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
            gasto.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {gasto.status === 'paid' ? 'Pagado' : 'Pendiente'}
          </span>
        </div>

        <dl className="grid grid-cols-2 gap-4 mb-8">
          <dt className="text-sm font-medium text-gray-500">Descripción</dt>
          <dd className="text-gray-800">{gasto.description}</dd>

          <dt className="text-sm font-medium text-gray-500">Categoría</dt>
          <dd className="text-gray-800">{gasto.category}</dd>

          <dt className="text-sm font-medium text-gray-500">Fecha</dt>
          <dd className="text-gray-800">{gasto.date}</dd>

          <dt className="text-sm font-medium text-gray-500">Método de pago</dt>
          <dd className="text-gray-800">{gasto.paymentMethod}</dd>
        </dl>

        <div className="flex gap-3">
          <Link
            to={`/gastos/${gasto.id}/editar`}
            className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-center font-medium transition-colors"
          >
            Editar gasto
          </Link>
          <button
            onClick={handleDelete}
            className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 text-center font-medium transition-colors disabled:opacity-50"
            disabled={isPending}
          >
            {isPending ? 'Eliminando...' : 'Eliminar gasto'}
          </button>
        </div>
      </div>
    </div>
  );
}
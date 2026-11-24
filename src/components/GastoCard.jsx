import { useOptimistic, useTransition } from 'react';
import { updateExpenseStatus } from '../services/expensesApi';

export default function GastoCard({ gasto }) {
  // ✨ React 19: Estado optimista
  const [optimisticStatus, setOptimisticStatus] = useOptimistic(gasto.status, {
    [gasto.id]: gasto.status
  });
  const [isPending, startTransition] = useTransition();

  const toggleStatus = () => {
    const nuevoEstado = gasto.status === 'pending' ? 'paid' : 'pending';

    // UI cambia al instante
    setOptimisticStatus(prev => ({
      ...prev,
      [gasto.id]: nuevoEstado
    }));

    // Llamada real al servidor en segundo plano
    startTransition(async () => {
      try {
        await updateExpenseStatus(gasto.id, nuevoEstado);
      } catch (error) {
        console.error('Error al actualizar:', error);
        // React revierte automáticamente al estado original si falla
      }
    });
  };

  const esPagado = optimisticStatus === 'paid';

  return (
    <div className="bg-white rounded-lg shadow p-4 mt-4 border-l-4 transition-colors duration-300"
         style={{ borderColor: esPagado ? '#10b981' : '#ef4444' }}>
      <div className="flex justify-between items-start mb-2">
        <span className="text-lg font-bold">{gasto.amount}</span>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
          esPagado ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {esPagado ? 'Pagado' : 'Pendiente'}
        </span>
      </div>
      
      <p className="text-gray-600 mb-2">{gasto.description}</p>
      
      <div className="flex items-center gap-4 text-sm text-gray-500">
        <span>📅 {gasto.date}</span>
        <span>💳 {gasto.paymentMethod}</span>
        <span>📂 {gasto.category}</span>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={toggleStatus}
          className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
            esPagado
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-red-500 text-white hover:bg-red-600'
          }`}
          disabled={isPending}
        >
          {isPending ? 'Actualizando...' : esPagado ? 'Marcar como Pendiente' : 'Marcar como Pagado'}
        </button>

        <button
          onClick={() => window.confirm('¿Eliminar este gasto?') && window.location.assign(`/gastos/${gasto.id}/editar`)}
          className="px-4 py-2 rounded text-sm font-medium bg-gray-500 text-white hover:bg-gray-600 disabled:opacity-50"
          disabled={isPending}
        >
          Editar
        </button>
      </div>
    </div>
  );
}
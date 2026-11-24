import { useOptimistic, useTransition } from 'react';

export default function ExpenseCard({ expense, onToggleStatus }) {
  const [optimisticStatus, setOptimisticStatus] = useOptimistic(expense.status, {
    [expense.id]: expense.status
  });
  const [isPending, startTransition] = useTransition();

  const toggleStatus = () => {
    const newStatus = expense.status === 'pending' ? 'paid' : 'pending';
    
    // ✨ OPTIMISTIC UPDATE (UI cambia al instante)
    setOptimisticStatus(prev => ({
      ...prev,
      [expense.id]: newStatus
    }));

    startTransition(async () => {
      try {
        await updateExpenseStatus(expense.id, newStatus);
        // Si falla, useOptimistic revierte automáticamente
      } catch (error) {
        console.error('Error al actualizar:', error);
      }
    });
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 mt-4">
      <div className="flex justify-between items-center mb-2">
        <span className={`text-lg font-bold ${expense.status === 'paid' ? 'text-green-600' : 'text-red-600'}`}>
          ${expense.amount}
        </span>
        
        <span className={`text-sm text-gray-500 ${expense.status === 'paid' ? 'text-green-500' : 'text-red-500'}`}>
          {expense.status === 'paid' ? 'Pagado' : 'Pendiente'}
        </span>
      </div>
      
      <div className="flex items-center gap-2">
        <span className="text-gray-500">{expense.description}</span>
        <button 
          onClick={toggleStatus}
          className="mt-2 text-red-600 hover:text-red-500 px-3 py-1 rounded"
        >
          {isPending 
            ? 'Actualizando...' 
            : expense.status === 'pending' 
              ? 'Marcar como Pagado' 
              : 'Marcar como Pendiente'
          }
        </button>
      </div>
    </div>
  );
}
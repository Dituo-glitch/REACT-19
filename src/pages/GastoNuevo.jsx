import { useActionState, useState } from 'react';
import { addExpense } from '../services/expensesApi';
import Spinner from '../components/Spinner'; 
import { useFormStatus } from 'react';

export default function GastosNuevo() {
  const [state, action, isPending] = useActionState(addExpense, {
    success: false,
    errors: {},
    data: {}
  });

  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    category: 'Comida',
    status: 'pending',
    date: new Date().toISOString().split('T')[0]
  });

  const { pending } = useFormStatus();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newExpense = {
        ...formData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
      };
      await action(newExpense);
      // Resetear formulario
      setFormData({
        amount: '',
        description: '',
        category: 'Comida',
        status: 'pending',
        date: new Date().toISOString().split('T')[0]
      });
    } catch (error) {
      console.error('Error al crear gasto:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-6 space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Monto ($)
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
            className="mt-1 w-full border rounded px-3 py-2 focus:ring-2 focus:ring-indigo-500"
            min="0.01"
          />
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Descripción
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            className="mt-1 w-full border rounded px-3 py-2 focus:ring-2 focus:ring-indigo-500"
            required
          />
        </label>
      </div>

      <div className="flex">
        <div className="w-1/2">
          <label className="block text-sm font-medium text-gray-700">
            Categoría
            <select 
              name="category" 
              value={formData.category} 
              onChange={handleChange}
              className="mt-1 w-full border rounded px-3 py-2 focus:ring-2 focus:ring-indigo-500"
            >
              <option value="Comida">Comida</option>
              <option value="Vivienda">Vivienda</option>
              <option value="Entretenimiento">Entretenimiento</option>
            </select>
          </label>
        </div>
        <div className="w-1/2">
          <label className="block text-sm font-medium text-gray-700">
            Estado
            <select 
              name="status" 
              value={formData.status} 
              onChange={handleChange}
              className="mt-1 w-full border rounded px-3 py-2 focus:ring-2 focus:ring-indigo-500"
            >
              <option value="pending">Pendiente</option>
              <option value="paid">Pagado</option>
            </select>
          </label>
        </div>
      </div>

      <SubmitButton />
    </form>
  );
}
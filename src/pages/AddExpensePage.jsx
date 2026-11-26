import { useNavigate } from 'react-router-dom';
import ExpenseForm from '../components/ExpenseForm';
import { createExpense } from '../api/expenses';
import { useToast } from '../context/ToastContext';

const AddExpensePage = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleSave = async (expense) => {
    await createExpense(expense);
    showToast('Gasto añadido correctamente');
    navigate('/');
  };

  return (
    <>
      <title>Añadir gasto | Mis Gastos</title>
      <ExpenseForm
        heading="Añadir gasto"
        submitLabel="Añadir gasto"
        onSave={handleSave}
      />
    </>
  );
};

export default AddExpensePage;

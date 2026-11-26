import { Suspense, use } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ExpenseForm from '../components/ExpenseForm';
import Spinner from '../components/Spinner';
import { fetchExpense, updateExpense } from '../api/expenses';
import { useToast } from '../context/ToastContext';

const EditLoader = ({ id }) => {
  const expense = use(fetchExpense(id));
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleSave = async (data) => {
    await updateExpense(expense.id, data);
    showToast('Gasto actualizado correctamente');
    navigate('/');
  };

  return (
    <>
      <title>{`Editar: ${expense.title} | Mis Gastos`}</title>
      <ExpenseForm
        key={expense.id}
        heading="Editar gasto"
        submitLabel="Guardar cambios"
        expense={expense}
        onSave={handleSave}
      />
    </>
  );
};

const EditExpensePage = () => {
  const { id } = useParams();

  return (
    <Suspense fallback={<Spinner />}>
      <EditLoader id={id} />
    </Suspense>
  );
};

export default EditExpensePage;

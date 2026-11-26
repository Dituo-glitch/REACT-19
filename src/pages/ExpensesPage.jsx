// React 19: use(promesa) + <Suspense> reemplaza el useEffect + estado "loading".
// Los <title> y <meta> se pueden escribir en cualquier componente: React los sube al <head>.
import { Suspense, use } from 'react';
import ExpensesView from '../components/ExpensesView';
import Spinner from '../components/Spinner';
import { fetchExpenses } from '../api/expenses';

const ExpensesLoader = () => {
  const expenses = use(fetchExpenses());
  return <ExpensesView initialExpenses={expenses} />;
};

const ExpensesPage = () => (
  <>
    <title>Mis Gastos</title>
    <meta
      name="description"
      content="Registra y controla tus gastos personales por categoría."
    />
    <Suspense fallback={<Spinner />}>
      <ExpensesLoader />
    </Suspense>
  </>
);

export default ExpensesPage;

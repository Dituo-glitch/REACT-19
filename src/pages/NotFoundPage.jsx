import { Link } from 'react-router-dom';
import { FaExclamationTriangle } from 'react-icons/fa';

const NotFoundPage = () => (
  <section className="text-center flex flex-col justify-center items-center h-96 px-4">
    <FaExclamationTriangle className="text-yellow-400 text-6xl mb-4" />
    <h1 className="text-5xl font-bold mb-4">404</h1>
    <p className="text-xl mb-5">Esta página no existe</p>
    <Link
      to="/"
      className="text-white bg-brand-700 hover:bg-brand-900 rounded-md px-3 py-2 mt-4"
    >
      Volver al inicio
    </Link>
  </section>
);

export default NotFoundPage;

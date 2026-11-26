import { isRouteErrorResponse, useRouteError, Link } from 'react-router-dom';

const ErrorPage = () => {
  const error = useRouteError();

  let title = 'Algo salió mal';
  let message = 'Ocurrió un error inesperado.';

  if (error?.status === 404) {
    title = 'No encontrado';
    message = 'El gasto que buscas no existe o fue eliminado.';
  } else if (isRouteErrorResponse(error)) {
    message = error.statusText || message;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <section className="text-center flex flex-col justify-center items-center h-96 px-4">
      <h1 className="text-5xl font-bold mb-4">{title}</h1>
      <p className="text-xl mb-5">{message}</p>
      <Link
        to="/"
        className="text-white bg-brand-700 hover:bg-brand-900 rounded-md px-3 py-2 mt-4"
      >
        Volver al inicio
      </Link>
    </section>
  );
};

export default ErrorPage;

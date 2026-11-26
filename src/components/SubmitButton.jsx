// React 19: useFormStatus lee el estado del <form> que lo contiene,
// sin pasar "pending" por props.
import { useFormStatus } from 'react-dom';

const SubmitButton = ({ children, pendingText = 'Guardando...' }) => {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-brand-500 hover:bg-brand-600 text-white font-bold py-2 px-4 rounded-full w-full focus:outline-none focus:shadow-outline disabled:opacity-60"
    >
      {pending ? pendingText : children}
    </button>
  );
};

export default SubmitButton;

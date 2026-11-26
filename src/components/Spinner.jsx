const Spinner = () => (
  <div className="flex justify-center py-24" role="status" aria-label="Cargando">
    <div className="h-16 w-16 rounded-full border-4 border-brand-200 border-t-brand-700 animate-spin" />
  </div>
);

export default Spinner;

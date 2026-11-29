export function Campo({
  id,
  nombre,
  etiqueta,
  tipo = 'text',
  autoComplete,
  value,
  onChange,
  placeholder,
  accionEtiqueta,
}) {
  return (
    <div className="mb-3">
      <div className="d-flex justify-content-between align-items-center mb-1">
        <label htmlFor={id} className="form-label mb-0">{etiqueta}</label>
        {accionEtiqueta}
      </div>
      <input
        id={id}
        name={nombre}
        type={tipo}
        autoComplete={autoComplete}
        className="form-control"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
}
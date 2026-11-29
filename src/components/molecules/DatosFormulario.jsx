import { useState } from 'react';
import { Campo } from '../atoms/Campo';

export function DatosFormulario({ registro = false }) {
  const [mostrarContrasena, setMostrarContrasena] = useState(false);
  const prefijo = registro ? 'registro' : 'login';
  const tipoContrasena = mostrarContrasena ? 'text' : 'password';

  const botonOjo = (
    <button
      type="button"
      onClick={() => setMostrarContrasena((prev) => !prev)}
      className="btn btn-link p-0 text-white-50 d-flex align-items-center text-decoration-none"
      aria-label={mostrarContrasena ? 'Ocultar contraseña' : 'Mostrar contraseña'}
      title={mostrarContrasena ? 'Ocultar contraseña' : 'Mostrar contraseña'}
    >
      {mostrarContrasena ? (
        /* Ojo tachado (Ocultar) */
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
          <line x1="1" y1="1" x2="23" y2="23" />
        </svg>
      ) : (
        /* Ojo abierto (Mostrar) */
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )}
    </button>
  );

  return (
    <>
      {registro && (
        <Campo id="registro-nombre" nombre="nombre" etiqueta="Nombre" autoComplete="name" />
      )}
      <Campo id={`${prefijo}-correo`} nombre="correo" etiqueta="Correo" tipo="email" autoComplete="email" />
      <Campo
        id={`${prefijo}-contrasena`}
        nombre="contrasena"
        etiqueta="Contraseña"
        tipo={tipoContrasena}
        autoComplete={registro ? 'new-password' : 'current-password'}
        accionEtiqueta={botonOjo}
      />
      {registro && (
        <Campo
          id={`${prefijo}-confirmar-contrasena`}
          nombre="confirmarContrasena"
          etiqueta="Confirmar contraseña"
          tipo={tipoContrasena}
          autoComplete="new-password"
          accionEtiqueta={botonOjo}
        />
      )}
    </>
  );
}
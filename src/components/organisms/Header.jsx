import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dropdown } from 'react-bootstrap';
import { Enlace } from '../atoms/Enlace';
import { Boton } from '../atoms/Boton';
import { Navbar } from '../molecules/Navbar';
import { obtenerUsuario, cerrarSesion } from '../../context/validacionesLogin';
import '../../../style/Navbar.css';

export function Header({ items = [], admin = false }) {
  const [usuario, setUsuario] = useState(obtenerUsuario);
  const navegar = useNavigate();

  useEffect(() => {
    const actualizarUsuario = () => setUsuario(obtenerUsuario());
    window.addEventListener('sesion-actualizada', actualizarUsuario);
    window.addEventListener('storage', actualizarUsuario);
    return () => {
      window.removeEventListener('sesion-actualizada', actualizarUsuario);
      window.removeEventListener('storage', actualizarUsuario);
    };
  }, []);

  function salir() {
    cerrarSesion();
    setUsuario(null);
    navegar('/');
  }

  return (
    <header className="site-header">
      <Enlace href="/" className="site-brand">
        {admin ? (<>TIENDA JDR <span className="text-danger">ADMIN</span></>) : 'TIENDA JDR'}
      </Enlace>
      {admin ? (
        <Enlace href="/" className="header-button">
          Volver a la tienda
        </Enlace>
      ) : (
        <Navbar items={items} />
      )}
      <div className="header-account">
        {usuario ? (
          <Dropdown align="end">
            <Dropdown.Toggle
              id="dropdown-usuario"
              aria-label={`Cuenta de ${usuario.nombre}`}
              className="header-button d-inline-flex align-items-center gap-2 border-secondary bg-dark"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-danger"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              <span className="text-white-50">Hola,</span>
              <span className="fw-semibold text-white">{usuario.nombre}</span>
            </Dropdown.Toggle>

            <Dropdown.Menu variant="dark" className="shadow border-secondary mt-2">
              <Dropdown.Item onClick={() => navegar('/mis-compras')}>
                Mis compras
              </Dropdown.Item>

              {usuario.rol === 'ADMIN' && (
                <Dropdown.Item onClick={() => navegar('/admin/productos')}>
                  Administrar productos
                </Dropdown.Item>
              )}

              <Dropdown.Divider />

              <Dropdown.Item onClick={salir} className="text-danger fw-semibold">
                Cerrar sesión
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        ) : (
          <Boton
            className="header-button header-button-login d-inline-flex align-items-center gap-2"
            onClick={() => navegar('/login')}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>Iniciar sesión</span>
          </Boton>
        )}
      </div>
    </header>
  );
}

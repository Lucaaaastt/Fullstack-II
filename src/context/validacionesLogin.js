import { useSyncExternalStore } from 'react';

function datosPublicos(usuario) {
  return { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol };
}

function notificarCambioSesion() {
  window.dispatchEvent(new Event('sesion-actualizada'));
}

let sesion = null;
let vencimiento;

export function obtenerUsuario() {
  return obtenerToken() ? sesion.usuario : null;
}

function escucharSesion(actualizar) {
  window.addEventListener('sesion-actualizada', actualizar);
  return () => window.removeEventListener('sesion-actualizada', actualizar);
}

export function useUsuario() {
  return useSyncExternalStore(escucharSesion, obtenerUsuario);
}

export function obtenerToken() {
  return sesion && Date.now() < sesion.expiraEn ? sesion.token : null;
}

export function guardarUsuario(usuario) {
  clearTimeout(vencimiento);
  const duracion = usuario.expiresIn * 1000;
  sesion = { usuario: datosPublicos(usuario), token: usuario.accessToken, expiraEn: Date.now() + duracion };
  vencimiento = setTimeout(cerrarSesion, duracion);
  localStorage.removeItem('usuario');
  localStorage.removeItem('Admin');
  notificarCambioSesion();
  return sesion.usuario;
}

export function cerrarSesion() {
  clearTimeout(vencimiento);
  sesion = null;
  localStorage.removeItem('usuario');
  localStorage.removeItem('Admin');
  notificarCambioSesion();
}

export function esAdmin() {
  return obtenerUsuario()?.rol === 'ADMIN';
}

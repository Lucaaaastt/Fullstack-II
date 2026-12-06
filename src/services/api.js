import { cerrarSesion, obtenerToken } from '../context/validacionesLogin.js';

export async function solicitarApi(ruta, { body, autenticada = false, ...opciones } = {}) {
  const base = (import.meta.env?.VITE_API_URL || '').trim().replace(/\/+$/, '');
  const token = autenticada ? obtenerToken() : null;
  if (autenticada && !token) throw new Error('Inicia sesión para continuar.');
  const headers = new Headers(opciones.headers);
  if (token) headers.set('Authorization', `Bearer ${token}`);
  if (body !== undefined) headers.set('Content-Type', 'application/json');
  let respuesta;
  try {
    respuesta = await fetch(`${base}/api${ruta}`, {
      ...opciones,
      headers,
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error('No se pudo conectar con el servidor. Intenta nuevamente.', { cause: error });
  }
  if (respuesta.status === 401 && token) {
    if (token === obtenerToken()) cerrarSesion();
    throw new Error('Tu sesión venció. Inicia sesión nuevamente.');
  }
  if (respuesta.status === 204) return null;
  const datos = await respuesta.json().catch(() => null);
  if (!respuesta.ok) {
    throw new Error(datos?.detail || datos?.mensaje || 'No se pudo completar la solicitud. Revisa los datos e intenta nuevamente.');
  }
  if (datos === null) throw new Error('El servidor devolvió una respuesta inválida.');
  return datos;
}

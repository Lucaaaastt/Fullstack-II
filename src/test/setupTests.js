import { cleanup, fireEvent, screen } from '@testing-library/react';
import { cerrarSesion } from '../context/validacionesLogin.js';

export function respuestaSesion(usuario) {
  return { ...usuario, accessToken: 'token-de-prueba', expiresIn: 900 };
}

export function confirmarPagoDePrueba() {
  fireEvent.click(screen.getByRole('button', { name: 'Proceder al Pago' }));
  for (const [campo, value] of [
    ['Nombre del titular', 'Cliente Prueba'],
    ['Número de tarjeta', '4111111111111111'],
    ['Vencimiento (MM/AA)', '1299'],
    ['CVV', '123'],
  ]) {
    fireEvent.change(screen.getByLabelText(campo), { target: { value } });
  }
  fireEvent.click(screen.getByRole('button', { name: /Confirmar Pago/ }));
}

// Limpio lo que se dibujó para que una prueba no afecte a la siguiente.
afterEach(() => {
  cleanup();
  cerrarSesion();
});

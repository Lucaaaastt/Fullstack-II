import { useState } from 'react';
import { Campo } from '../atoms/Campo';
import { Boton } from '../atoms/Boton';

export default function FormularioProducto({
  producto,
  onGuardar,
  onCerrar,
  procesando = false,
  error = '',
  textoBoton = 'Guardar cambios',
  textoProcesando = 'Guardando...'
}) {
  const [nombre, setNombre] = useState(producto?.name || '');
  const [descripcion, setDescripcion] = useState(producto?.description || '');
  const [precio, setPrecio] = useState(String(producto?.price ?? ''));
  const [imagen, setImagen] = useState(producto?.image || '');
  const [novedad, setNovedad] = useState(producto?.novedad === true);
  const [mensaje, setMensaje] = useState('');

  const idPrefijo = producto?.id ? `editar-${producto.id}` : 'crear';

  function guardar(evento) {
    evento.preventDefault();
    if (procesando) return;
    if (!nombre.trim() || nombre.trim().length > 150) return setMensaje('Ingresa un nombre de hasta 150 caracteres.');
    if (!descripcion.trim() || descripcion.trim().length > 500) return setMensaje('Ingresa una descripción de hasta 500 caracteres.');
    if (!Number.isSafeInteger(Number(precio)) || Number(precio) <= 0) return setMensaje('El precio debe ser un número entero positivo.');
    if (!imagen.trim() || imagen.trim().length > 500) return setMensaje('Ingresa una imagen de hasta 500 caracteres.');
    setMensaje('');
    onGuardar({ ...producto, name: nombre, description: descripcion, price: Number(precio), image: imagen, novedad });
  }

  return (
    <form onSubmit={guardar}>
      <fieldset disabled={procesando}>
        <Campo id={`nombre-producto-${idPrefijo}`} nombre="nombre" etiqueta="Nombre" placeholder="Ej: Deadlock" value={nombre} onChange={e => setNombre(e.target.value)} />
        <Campo id={`descripcion-producto-${idPrefijo}`} nombre="descripcion" etiqueta="Descripción" placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." value={descripcion} onChange={e => setDescripcion(e.target.value)} />
        <Campo id={`precio-producto-${idPrefijo}`} nombre="precio" etiqueta="Precio" placeholder="49990" tipo="number" value={precio} onChange={e => setPrecio(e.target.value)} />
        <Campo id={`imagen-producto-${idPrefijo}`} nombre="imagen" etiqueta="Imagen (URL o ruta)" value={imagen} onChange={e => setImagen(e.target.value)} />
        <label><input type="checkbox" checked={novedad} onChange={e => setNovedad(e.target.checked)} /> Mostrar en novedades</label>
      </fieldset>
      {(mensaje || error) && <p role="alert">{mensaje || error}</p>}
      <div className="d-flex gap-2 mt-3">
        {onCerrar && (
          <Boton onClick={onCerrar} disabled={procesando}>Cancelar</Boton>
        )}
        <Boton type="submit" disabled={procesando}>{procesando ? textoProcesando : textoBoton}</Boton>
      </div>
    </form>
  );
}

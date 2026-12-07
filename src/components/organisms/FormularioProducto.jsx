import { useState } from 'react';
import { Campo } from '../atoms/Campo';
import { Boton } from '../atoms/Boton';
import { subirImagenImgBB } from '../../services/imgbbService';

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
  const [archivoImagen, setArchivoImagen] = useState(null);
  const [subiendoImagen, setSubiendoImagen] = useState(false);
  const [novedad, setNovedad] = useState(producto?.novedad === true);
  const [mensaje, setMensaje] = useState('');

  const idPrefijo = producto?.id ? `editar-${producto.id}` : 'crear';
  const bloqueado = procesando || subiendoImagen;

  async function guardar(evento) {
    evento.preventDefault();
    if (bloqueado) return;
    if (!nombre.trim() || nombre.trim().length > 150) return setMensaje('Ingresa un nombre de hasta 150 caracteres.');
    if (!descripcion.trim() || descripcion.trim().length > 500) return setMensaje('Ingresa una descripción de hasta 500 caracteres.');
    if (!Number.isSafeInteger(Number(precio)) || Number(precio) <= 0) return setMensaje('El precio debe ser un número entero positivo.');
    if (!archivoImagen && (!imagen.trim() || imagen.trim().length > 500)) {
      return setMensaje('Selecciona una imagen desde tu equipo o ingresa una URL de hasta 500 caracteres.');
    }

    setMensaje('');

    try {
      let urlFinal = imagen.trim();

      if (archivoImagen) {
        setSubiendoImagen(true);
        urlFinal = await subirImagenImgBB(archivoImagen);
        setImagen(urlFinal);
      }

      onGuardar({
        ...producto,
        name: nombre,
        description: descripcion,
        price: Number(precio),
        image: urlFinal,
        novedad
      });
    } catch (err) {
      setMensaje(err.message || 'Error al subir la imagen.');
    } finally {
      setSubiendoImagen(false);
    }
  }

  return (
    <form onSubmit={guardar}>
      <fieldset disabled={bloqueado}>
        <Campo id={`nombre-producto-${idPrefijo}`} nombre="nombre" etiqueta="Nombre" placeholder="Ej: Deadlock" value={nombre} onChange={e => setNombre(e.target.value)} />
        <Campo id={`descripcion-producto-${idPrefijo}`} nombre="descripcion" etiqueta="Descripción" placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." value={descripcion} onChange={e => setDescripcion(e.target.value)} />
        <Campo id={`precio-producto-${idPrefijo}`} nombre="precio" etiqueta="Precio" placeholder="49990" tipo="number" value={precio} onChange={e => setPrecio(e.target.value)} />

        <div className="mb-3">
          <label htmlFor={`archivo-imagen-${idPrefijo}`} className="form-label">
            Subir imagen desde el equipo
          </label>
          <input
            id={`archivo-imagen-${idPrefijo}`}
            type="file"
            accept="image/*"
            className="form-control"
            onChange={e => setArchivoImagen(e.target.files?.[0] || null)}
          />
        </div>

        <Campo id={`imagen-producto-${idPrefijo}`} nombre="imagen" etiqueta="Imagen (URL o ruta)" value={imagen} onChange={e => setImagen(e.target.value)} />
        <label><input type="checkbox" checked={novedad} onChange={e => setNovedad(e.target.checked)} /> Mostrar en novedades</label>
      </fieldset>
      {(mensaje || error) && <p role="alert">{mensaje || error}</p>}
      <div className="d-flex gap-2 mt-3">
        {onCerrar && (
          <Boton onClick={onCerrar} disabled={bloqueado}>Cancelar</Boton>
        )}
        <Boton type="submit" disabled={bloqueado}>
          {subiendoImagen ? 'Subiendo imagen...' : procesando ? textoProcesando : textoBoton}
        </Boton>
      </div>
    </form>
  );
}
import { Modal } from 'react-bootstrap';
import FormularioProducto from './FormularioProducto';

export default function ModalEditarProducto({ mostrar, producto, onCerrar, onGuardar, procesando = false, error = '' }) {
  return (
    <Modal show={mostrar} onHide={() => { if (!procesando) onCerrar(); }} centered data-bs-theme="dark">
      <Modal.Header closeButton closeLabel="Cerrar">
        <Modal.Title>Editar producto</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <FormularioProducto
          key={producto?.id}
          producto={producto}
          onGuardar={onGuardar}
          onCerrar={onCerrar}
          procesando={procesando}
          error={error}
        />
      </Modal.Body>
    </Modal>
  );
}

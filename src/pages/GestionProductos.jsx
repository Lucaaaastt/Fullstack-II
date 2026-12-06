import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { Texto } from '../components/atoms/Texto';
import FiltrosProductos from '../components/organisms/FiltrosProductos';
import FormularioProducto from '../components/organisms/FormularioProducto';
import ListaProductos from '../components/organisms/ListaProductos';
import ModalEditarProducto from '../components/organisms/ModalEditarProducto';
import ModalEliminarProducto from '../components/organisms/ModalEliminarProducto';
import { useProductos } from '../context/ProductosContext';
import { useUsuario } from '../context/validacionesLogin.js';

function GestionProductos() {
    const usuario = useUsuario();

    const [busqueda, setBusqueda] = useState('');
    const [orden, setOrden] = useState('Nombre (A-Z)');
    const { productos, cargando, error, guardarProducto: guardarEnApi, eliminarProducto: eliminarEnApi } = useProductos();
    const [productoEditar, setProductoEditar] = useState(null);
    const [productoEliminar, setProductoEliminar] = useState(null);

    const [formKey, setFormKey] = useState(0);
    const [procesando, setProcesando] = useState(false);
    const [errorOperacion, setErrorOperacion] = useState('');
    const [aviso, setAviso] = useState('');

    async function guardarProducto(datos) {
        if (procesando) return;
        setProcesando(true);
        setErrorOperacion('');
        setAviso('');
        try {
            await guardarEnApi(datos);
            if (!datos.id) setFormKey(k => k + 1);
            setProductoEditar(null);
            setAviso('Producto guardado correctamente.');
        } catch (error) {
            setErrorOperacion(error.message);
        } finally { setProcesando(false); }
    }

    async function eliminarProducto(producto) {
        if (procesando) return;
        setProcesando(true);
        setErrorOperacion('');
        setAviso('');
        try {
            await eliminarEnApi(producto.id);
            setProductoEliminar(null);
            setAviso('Producto eliminado correctamente.');
        } catch (error) {
            setErrorOperacion(error.message);
        } finally { setProcesando(false); }
    }

    if (usuario?.rol !== 'ADMIN') return <Navigate to="/login" replace />;
    if (cargando) return <p role="status">Cargando productos...</p>;
    if (error) return <p role="alert">{error}</p>;

    const productosFiltrados = productos.filter(producto =>
        producto.name.toLowerCase().includes(busqueda.toLowerCase())
    );

    const productosOrdenados = [...productosFiltrados];

    if (orden === 'Nombre (A-Z)') {
        productosOrdenados.sort((a, b) => a.name.localeCompare(b.name));
    } else if (orden === 'Precio: menor a mayor') {
        productosOrdenados.sort((a, b) => a.price - b.price);
    } else if (orden === 'Precio: mayor a menor') {
        productosOrdenados.sort((a, b) => b.price - a.price);
    }

    return (
    <Container fluid className="gestion-productos">
        <Row>
            <Col md={3} className="filtros pt-3">
                <FiltrosProductos
                    busqueda={busqueda}
                    setBusqueda={setBusqueda}
                    orden={orden}
                    setOrden={setOrden}
                />

                <div className="mt-4">
                    <Texto variant="h3">Agregar producto</Texto>
                    <FormularioProducto
                        key={formKey}
                        onGuardar={guardarProducto}
                        procesando={procesando}
                        error={!productoEditar && !productoEliminar ? errorOperacion : ''}
                        textoBoton="Agregar producto"
                        textoProcesando="Agregando..."
                    />
                </div>
            </Col>

            <Col md={9} className="productos">
                <Texto variant="h1">Productos</Texto>

                {aviso && <p role="status">{aviso}</p>}

                {productosOrdenados.length === 0 && (
                    <p>No hay productos activos.</p>
                )}

                <ListaProductos
                    productos={productosOrdenados}
                    onEditar={producto => {
                        setErrorOperacion('');
                        setProductoEditar(producto);
                    }}
                    onEliminar={producto => {
                        setErrorOperacion('');
                        setProductoEliminar(producto);
                    }}
                />
            </Col>
        </Row>

        <ModalEditarProducto
            mostrar={Boolean(productoEditar)}
            producto={productoEditar}
            onCerrar={() => setProductoEditar(null)}
            onGuardar={guardarProducto}
            procesando={procesando}
            error={productoEditar ? errorOperacion : ''}
        />

        <ModalEliminarProducto
            mostrar={Boolean(productoEliminar)}
            producto={productoEliminar}
            onCerrar={() => setProductoEliminar(null)}
            onEliminar={eliminarProducto}
            procesando={procesando}
            error={productoEliminar ? errorOperacion : ''}
        />
    </Container>
);
}

export default GestionProductos;

import { Card } from 'react-bootstrap';
import Image from '../atoms/Image';
import CardBody from '../molecules/CardBody';
import { Boton } from '../atoms/Boton';
import '../../../style/TarjetaProductoAdmin.css';

function TarjetaProductoAdmin({ product, onEditar, onEliminar }) {
    return (
        <Card className="tarjeta-admin h-100 w-100 shadow-sm bg-dark text-white border-secondary">
            <Image
                src={product.image}
                alt={product.name}
                className="card-img-top"
            />

            <Card.Body className="d-flex flex-column">
                <CardBody
                    title={product.name}
                    description={product.description}
                    price={product.price}
                />

                <div className="acciones-tarjeta-admin gap-2 pt-3">
                    <Boton className="btn btn-outline-light" onClick={() => onEditar(product)}>
                        Editar
                    </Boton>

                    <Boton className="btn btn-outline-danger" onClick={() => onEliminar(product)}>
                        Eliminar
                    </Boton>
                </div>
            </Card.Body>
        </Card>
    );
}

export default TarjetaProductoAdmin;

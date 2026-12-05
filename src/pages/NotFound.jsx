// src/pages/NotFound.jsx
import { useNavigate } from 'react-router-dom';
import Boton from '../components/atoms/Boton';
import { Texto } from '../components/atoms/Texto';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <Texto variant="h1">404</Texto>
      <Texto variant="p">
        Lo sentimos, la página que buscas no existe.
      </Texto>

      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
        <Boton onClick={() => navigate('/')} className="btn-volver">
          Volver a la página de inicio
        </Boton>

        <Boton onClick={() => navigate('/productos')} className="btn-productos">
          Consulta nuestros productos
        </Boton>
      </div>
    </div>
  );
}
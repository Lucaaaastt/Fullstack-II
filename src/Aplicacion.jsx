import { Routes, Route, useLocation } from 'react-router-dom'
import { Header } from './components/organisms/Header'
import { Footer } from './components/organisms/Footer'

import { CartProvider } from './context/CartContext'
import { ProductosProvider } from './context/ProductosContext'

import Inicio from './pages/Inicio'
import Productos from './pages/Productos'
import DetalleProducto from './pages/DetalleProducto'
import SobreNosotros from './pages/SobreNosotros'
import Carro from './pages/Carro'
import GestionProductos from './pages/GestionProductos'
import '../style/Aplicacion.css'
import DetalleCompra from './pages/DetalleCompra'
import Login from './pages/Login'
import HistorialCompras from './pages/HistorialCompras'
import NotFound from './pages/NotFound';


function Aplicacion() {
  const location = useLocation();
  const esAdmin = location.pathname.startsWith('/admin');

  const navItems = [
    { id: 'inicio', text: 'Inicio', href: '/' },
    { id: 'catalogo', text: 'Catalogo', href: '/productos' },
    { id: 'nosotros', text: 'Sobre nosotros', href: '/sobre-nosotros' },
    { id: 'carro', text: 'Carro', href: '/carro'},
  ]
  const footerItems = [
    { id: 'inicio', text: 'Inicio', href: '/' },
    { id: 'nosotros', text: 'Sobre nosotros', href: '/sobre-nosotros' },
    {
      id: 'github', text: 'GitHub',
      href: 'https://github.com/Lucaaaastt/Fullstack-II',
      target: '_blank', rel: 'noopener noreferrer',
    },
  ]

  return (
    <ProductosProvider>
      <CartProvider>
        <Header items={navItems} admin={esAdmin} />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/productos/:id" element={<DetalleProducto />} />
            <Route path="/sobre-nosotros" element={<SobreNosotros />} />
            <Route path='/carro' element={<Carro/>}/>
            <Route path="/admin/productos" element={<GestionProductos />} />
            <Route path='/detalle-compra' element={<DetalleCompra/>}/>
            <Route path='/detalle-compra/:id' element={<DetalleCompra/>}/>
            <Route path='/mis-compras' element={<HistorialCompras/>}/>
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<NotFound />}></Route>
          </Routes>
        </main>
        <Footer items={footerItems} />
      </CartProvider>
    </ProductosProvider>
  )
}

export default Aplicacion

import { useState, useEffect } from 'react'
import { Modal, Form, Row, Col } from 'react-bootstrap'
import { useCart } from '../context/CartContext'
import { useNavigate, Navigate } from 'react-router-dom'
import { obtenerUsuario } from '../context/validacionesLogin'
import { Boton } from '../components/atoms/Boton'
import ListaCarro from '../components/organisms/ListaCarro'
import ResumenCarro from '../components/molecules/ResumenCarro'
import '../../style/Carro.css'

export function Carro() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    total,
  } = useCart()

  const [procesando, setProcesando] = useState(false)
  const [usuario, setUsuario] = useState(obtenerUsuario)
  const navigate = useNavigate()

  const [showPagoModal, setShowPagoModal] = useState(false)
  const [datosTarjeta, setDatosTarjeta] = useState({
    titular: '',
    numero: '',
    vencimiento: '',
    cvv: '',
  })
  const [erroresTarjeta, setErroresTarjeta] = useState({})

  useEffect(() => {
    const actualizarUsuario = () => setUsuario(obtenerUsuario())
    window.addEventListener('sesion-actualizada', actualizarUsuario)
    window.addEventListener('storage', actualizarUsuario)
    return () => {
      window.removeEventListener('sesion-actualizada', actualizarUsuario)
      window.removeEventListener('storage', actualizarUsuario)
    }
  }, [])

  if (!usuario) {
    return <Navigate to="/login" replace />
  }

  const abrirModalPago = () => {
    if (cartItems.length === 0 || procesando) return
    setErroresTarjeta({})
    setShowPagoModal(true)
  }

  const cerrarModalPago = () => {
    if (procesando) return
    setShowPagoModal(false)
    setDatosTarjeta({ titular: '', numero: '', vencimiento: '', cvv: '' })
    setErroresTarjeta({})
  }

  const handleNumeroChange = (e) => {
    const soloDigitos = e.target.value.replace(/\D/g, '').slice(0, 16)
    const formateado = soloDigitos.replace(/(.{4})/g, '$1 ').trim()
    setDatosTarjeta({ ...datosTarjeta, numero: formateado })
  }

  const handleVencimientoChange = (e) => {
    const soloDigitos = e.target.value.replace(/\D/g, '').slice(0, 4)
    const formateado =
      soloDigitos.length > 2
        ? `${soloDigitos.slice(0, 2)}/${soloDigitos.slice(2)}`
        : soloDigitos
    setDatosTarjeta({ ...datosTarjeta, vencimiento: formateado })
  }

  const validarTarjeta = () => {
    const errores = {}
    const titularLimpio = datosTarjeta.titular.trim()
    const digitosTarjeta = datosTarjeta.numero.replace(/\s/g, '')

    if (!titularLimpio || titularLimpio.length < 3 || !/^[a-zA-ZÀ-ÿ\s]+$/.test(titularLimpio)) {
      errores.titular = 'Ingresa el nombre del titular (solo letras).'
    }

    if (digitosTarjeta.length !== 16) {
      errores.numero = 'El número de tarjeta debe tener 16 dígitos.'
    }

    if (!/^\d{2}\/\d{2}$/.test(datosTarjeta.vencimiento)) {
      errores.vencimiento = 'Usa el formato MM/AA.'
    } else {
      const [mesStr, anioStr] = datosTarjeta.vencimiento.split('/')
      const mes = Number(mesStr)
      const anio = 2000 + Number(anioStr)
      const hoy = new Date()
      const mesActual = hoy.getMonth() + 1
      const anioActual = hoy.getFullYear()

      if (mes < 1 || mes > 12) {
        errores.vencimiento = 'Mes inválido (01 a 12).'
      } else if (anio < anioActual || (anio === anioActual && mes < mesActual)) {
        errores.vencimiento = 'La tarjeta está vencida.'
      }
    }

    if (!/^\d{3}$/.test(datosTarjeta.cvv)) {
      errores.cvv = 'El CVV debe tener 3 digitos'
    }

    setErroresTarjeta(errores)
    return Object.keys(errores).length === 0
  }

  const handleConfirmarPago = async (e) => {
    e.preventDefault()
    if (!validarTarjeta()) return

    setShowPagoModal(false)
    setDatosTarjeta({ titular: '', numero: '', vencimiento: '', cvv: '' })
    await handleCheckout()
  }

  const handleCheckout = async () => {
    if (cartItems.length === 0 || procesando) return

    const usuarioActual = obtenerUsuario()
    if (!usuarioActual) {
      navigate('/login')
      return
    }

    const ventaPayload = {
      usuarioId: usuarioActual.id,
      detalles: cartItems.map((item) => ({
        productoId: item.id,
        cantidad: item.quantity,
      })),
    }

    try {
      setProcesando(true)

      const respuesta = await fetch('/api/ventas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(ventaPayload),
      })

      const data = await respuesta.json().catch(() => null)

      if (!respuesta.ok) {
        const mensajeError =
          data?.detail || data?.mensaje || 'No se pudo registrar la compra'
        throw new Error(mensajeError)
      }

      console.log('Venta registrada en el backend:', data)
      alert(`¡Compra realizada con éxito! N° de orden: ${data.id}`)
      const resumenCompra = {
        idVenta: data?.id,
        fecha: new Date().toLocaleString('es-CL'),
        items: [...cartItems],
        total: total,
      }

      clearCart()
      navigate(`/detalle-compra/${data.id}`)
    } catch (error) {
      console.error('Error al procesar la compra:', error)
      alert(`Error al procesar la compra: ${error.message}`)
    } finally {
      setProcesando(false)
    }
  }

  return (
    <div className="carro-page">
      <h1 className="titulo-carro">CARRO COMPRAS</h1>

      {cartItems.length === 0 ? (
        /* VISTA SI EL CARRO ESTÁ VACÍO (SE CENTRA AUTOMÁTICAMENTE) */
        <div className="lista-carro-vacia">
          CARRO VACIO
        </div>
      ) : (
        /* VISTA DE 2 COLUMNAS SI HAY PRODUCTOS */
        <div className="carro-contenido">
          <div className="carro-lista-container">
            <ListaCarro
              items={cartItems}
              onIncrease={increaseQuantity}
              onDecrease={decreaseQuantity}
              onRemove={removeFromCart}
            />
          </div>

          <div className="carro-resumen-container">
            <ResumenCarro
              total={total}
              onClear={clearCart}
              onCheckout={abrirModalPago}
              procesando={procesando}
            />
          </div>
        </div>
      )}

      {/* MODAL DE PAGO CON TARJETA */}
      <Modal show={showPagoModal} onHide={cerrarModalPago} centered className="text-dark">
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold fs-5">PAGO CON TARJETA</Modal.Title>
        </Modal.Header>

        <Form onSubmit={handleConfirmarPago} noValidate>
          <Modal.Body>
            <div className="mb-3 p-2 bg-secondary bg-opacity-25 border border-secondary rounded d-flex justify-content-center align-items-center gap-2 text-white">
              <span className="fw-semibold">Total a pagar:</span>
              <span className="fw-bold fs-5 text-danger">${total}</span>
            </div>

            <Form.Group className="mb-3" controlId="pagoTitular">
              <Form.Label>Nombre del titular</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ej: Juan Pérez"
                value={datosTarjeta.titular}
                onChange={(e) => setDatosTarjeta({ ...datosTarjeta, titular: e.target.value })}
                isInvalid={!!erroresTarjeta.titular}
              />
              <Form.Control.Feedback type="invalid">
                {erroresTarjeta.titular}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3" controlId="pagoNumero">
              <Form.Label>Número de tarjeta</Form.Label>
              <Form.Control
                type="text"
                inputMode="numeric"
                placeholder="1234 5678 1234 5678"
                value={datosTarjeta.numero}
                onChange={handleNumeroChange}
                isInvalid={!!erroresTarjeta.numero}
              />
              <Form.Control.Feedback type="invalid">
                {erroresTarjeta.numero}
              </Form.Control.Feedback>
            </Form.Group>

            <Row>
              <Col xs={6}>
                <Form.Group className="mb-3" controlId="pagoVencimiento">
                  <Form.Label>Vencimiento (MM/AA)</Form.Label>
                  <Form.Control
                    type="text"
                    inputMode="numeric"
                    placeholder="12/28"
                    value={datosTarjeta.vencimiento}
                    onChange={handleVencimientoChange}
                    isInvalid={!!erroresTarjeta.vencimiento}
                  />
                  <Form.Control.Feedback type="invalid">
                    {erroresTarjeta.vencimiento}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>

              <Col xs={6}>
                <Form.Group className="mb-3" controlId="pagoCvv">
                  <Form.Label>CVV</Form.Label>
                  <Form.Control
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    placeholder="123"
                    value={datosTarjeta.cvv}
                    onChange={(e) =>
                      setDatosTarjeta({
                        ...datosTarjeta,
                        cvv: e.target.value.replace(/\D/g, '').slice(0, 3),
                      })
                    }
                    isInvalid={!!erroresTarjeta.cvv}
                  />
                  <Form.Control.Feedback type="invalid">
                    {erroresTarjeta.cvv}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>

          <Modal.Footer>
            <Boton
              type="button"
              className="btn-vaciar"
              onClick={cerrarModalPago}
              disabled={procesando}
            >
              Cancelar
            </Boton>
            <Boton
              type="submit"
              className="btn-pagar"
              disabled={procesando}
            >
              {procesando ? 'Procesando...' : `Confirmar Pago ($${total})`}
            </Boton>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  )
}

export default Carro
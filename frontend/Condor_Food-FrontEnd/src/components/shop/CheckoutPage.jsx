import React, { useState, useEffect } from 'react';

/**
 * Vista de Checkout (Paso de Pago)
 * Cumple con el diseño exacto de la Figura 6 del PDF:
 * - Título "Carrito de compra" con pill azul "Total a pagar: $ X.XXX"
 * - Tabla con imágenes [40 x 40]
 * - Sección "Información del cliente"
 * - Sección "Dirección de entrega de los productos"
 * - Autocompletado si el usuario ha iniciado sesión
 * - Botón verde final "Pagar ahora $ X.XXX"
 */
export default function CheckoutPage({
  cartItems = [],
  currentUser = null,
  onProcessOrder,
  onBackToCart
}) {
  const [nombre, setNombre] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [correo, setCorreo] = useState('');

  const [calle, setCalle] = useState('');
  const [departamento, setDepartamento] = useState('');
  const [region, setRegion] = useState('Región Metropolitana de Santiago');
  const [comuna, setComuna] = useState('Cerrillos');
  const [indicaciones, setIndicaciones] = useState('');

  const [paymentMode, setPaymentMode] = useState('success'); // 'success' o 'error'
  const [validationError, setValidationError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setNombre(currentUser.nombre || '');
      setApellidos(currentUser.apellidos || '');
      setCorreo(currentUser.email || '');

      if (currentUser.direccion) {
        setCalle(currentUser.direccion.calle || '');
        setDepartamento(currentUser.direccion.departamento || '');
        setRegion(currentUser.direccion.region || 'Región Metropolitana de Santiago');
        setComuna(currentUser.direccion.comuna || 'Cerrillos');
        setIndicaciones(currentUser.direccion.indicaciones || '');
      }
    } else {
      setNombre('Pedro');
      setApellidos('Hacker');
      setCorreo('pedro.becker20@example.com');
      setCalle('Los Crisantemos, Edificio Norte');
      setDepartamento('Depto 603');
      setRegion('Región Metropolitana de Santiago');
      setComuna('Cerrillos');
      setIndicaciones('El martes no estaremos en el depto, pero puede dejárselo con el conserje.');
    }
  }, [currentUser]);

  const subtotalProducts = cartItems.reduce(
    (acc, item) => acc + (item.precio || 0) * (item.cantidad || 1),
    0
  );
  const costoEnvio = subtotalProducts > 15000 ? 0 : 2375;
  const totalAmount = subtotalProducts + costoEnvio;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');

    if (cartItems.length === 0) {
      setValidationError('Agrega productos al carrito antes de crear un pedido.');
      return;
    }
    if (!nombre.trim() || !apellidos.trim() || !correo.trim()) {
      setValidationError('Por favor completa todos los datos obligatorios del cliente.');
      return;
    }
    if (!calle.trim() || !comuna.trim()) {
      setValidationError('Por favor ingresa la dirección de entrega obligatoria.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onProcessOrder({
        cliente: {
          nombre,
          apellidos,
          email: correo,
          calle,
          departamento,
          region,
          comuna,
          indicaciones
        },
        simulateSuccess: paymentMode === 'success',
        items: cartItems,
        subtotal: subtotalProducts,
        costoEnvio,
        total: totalAmount
      });
    } catch (error) {
      setValidationError(error.message || 'No se pudo registrar el pedido en el backend.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-4" data-testid="checkout-page">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <div className="simple-card p-4 p-md-5">

            {/* ── Encabezado exacto de la Figura 6 ── */}
            <div className="d-flex justify-content-between align-items-start mb-4 pb-2 border-bottom border-secondary flex-wrap gap-2">
              <div>
                <h4 className="fw-bold text-white mb-0">Carrito de compra</h4>
                <small className="text-secondary">Completa la siguiente información</small>
              </div>

              {/* Pill total a pagar */}
              <div
                className="bg-danger text-white border border-warning px-3 py-2 rounded fw-bold"
                style={{ fontSize: '1rem' }}
                data-testid="checkout-total-pill"
              >
                Total a pagar: ${totalAmount.toLocaleString('es-CL')}
              </div>
            </div>

            {/* Error de validación */}
            {validationError && (
              <div className="alert alert-danger py-2 small mb-4" role="alert">
                <i className="bi bi-exclamation-triangle me-1"></i>
                {validationError}
              </div>
            )}

            {/* ── Tabla de Resumen de Productos (Figura 6) ── */}
            <div className="table-responsive mb-4">
              <table className="table simple-table align-middle" data-testid="checkout-items-table">
                <thead>
                  <tr>
                    <th style={{ width: '60px' }}>Imagen</th>
                    <th>Nombre</th>
                    <th className="text-center">Precio</th>
                    <th className="text-center">Cantidad</th>
                    <th className="text-end">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.length > 0 ? (
                    cartItems.map((item, idx) => (
                      <tr key={idx}>
                        <td>
                          <img
                            src={item.imagen || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&auto=format&fit=crop&q=80'}
                            alt={item.nombre}
                            className="rounded object-fit-cover shadow-sm"
                            style={{ width: '44px', height: '44px', backgroundColor: '#050a1e' }}
                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200'; }}
                          />
                        </td>
                        <td className="fw-semibold text-white">{item.nombre}</td>
                        <td className="text-center text-secondary">
                          ${(item.precio || 0).toLocaleString('es-CL')}
                        </td>
                        <td className="text-center text-white fw-bold">{item.cantidad || 1}</td>
                        <td className="text-end fw-bold text-warning">
                          ${((item.precio || 0) * (item.cantidad || 1)).toLocaleString('es-CL')}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center py-3 text-secondary small">
                        Agrega productos desde el menú antes de continuar con el pedido.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <form onSubmit={handleSubmit} data-testid="checkout-form">
              {/* ── Sección 1: Información del cliente (Figura 6) ── */}
              <div className="mb-4">
                <h5 className="fw-bold text-white mb-1">Información del cliente</h5>
                <small className="text-secondary d-block mb-3">Completa la siguiente información</small>

                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label className="form-label small fw-semibold text-secondary">Nombre*</label>
                    <input
                      type="text"
                      className="form-control"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      required
                      data-testid="input-checkout-nombre"
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label small fw-semibold text-secondary">Apellidos*</label>
                    <input
                      type="text"
                      className="form-control"
                      value={apellidos}
                      onChange={(e) => setApellidos(e.target.value)}
                      required
                      data-testid="input-checkout-apellidos"
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold text-secondary">Correo*</label>
                    <input
                      type="email"
                      className="form-control"
                      value={correo}
                      onChange={(e) => setCorreo(e.target.value)}
                      required
                      data-testid="input-checkout-correo"
                    />
                  </div>
                </div>
              </div>

              {/* ── Sección 2: Dirección de entrega de los productos (Figura 6) ── */}
              <div className="mb-4">
                <h5 className="fw-bold text-white mb-1">Dirección de entrega de los productos</h5>
                <small className="text-secondary d-block mb-3">Ingrese direccion de forma detallada</small>

                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label className="form-label small fw-semibold text-secondary">Calle*</label>
                    <input
                      type="text"
                      className="form-control"
                      value={calle}
                      onChange={(e) => setCalle(e.target.value)}
                      required
                      data-testid="input-checkout-calle"
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label small fw-semibold text-secondary">Departamento (opcional)</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Ej: 603"
                      value={departamento}
                      onChange={(e) => setDepartamento(e.target.value)}
                      data-testid="input-checkout-depto"
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label small fw-semibold text-secondary">Región*</label>
                    <select
                      className="form-select"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      data-testid="select-checkout-region"
                    >
                      <option value="Región Metropolitana de Santiago">Región Metropolitana de Santiago</option>
                      <option value="Región de Valparaíso">Región de Valparaíso</option>
                      <option value="Región del Biobío">Región del Biobío</option>
                    </select>
                  </div>
                  <div className="col-12 col-md-6">
                    <label className="form-label small fw-semibold text-secondary">Comuna*</label>
                    <select
                      className="form-select"
                      value={comuna}
                      onChange={(e) => setComuna(e.target.value)}
                      data-testid="select-checkout-comuna"
                    >
                      <option value="Cerrillos">Cerrillos</option>
                      <option value="Santiago Centro">Santiago Centro</option>
                      <option value="Providencia">Providencia</option>
                      <option value="Las Condes">Las Condes</option>
                      <option value="Maipú">Maipú</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold text-secondary">Indicaciones para la entrega (opcional)</label>
                    <textarea
                      className="form-control"
                      rows="2"
                      placeholder="Ej.: Entre calles, color del edificio, no tiene timbre."
                      value={indicaciones}
                      onChange={(e) => setIndicaciones(e.target.value)}
                      data-testid="input-checkout-indicaciones"
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* ── Simulación de Pasarela de Pago (Docente) ── */}
              <div className="p-3 rounded border border-warning mb-4" style={{ backgroundColor: '#050a1e' }}>
                <label className="form-label small fw-bold text-warning mb-2 d-block">
                  ⚙️ Simulación de resultado de pago Webpay Plus:
                </label>
                <div className="d-flex gap-4">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="paymentSimMode"
                      id="modeSuccess"
                      checked={paymentMode === 'success'}
                      onChange={() => setPaymentMode('success')}
                      data-testid="radio-payment-success"
                    />
                    <label className="form-check-label small" htmlFor="modeSuccess">
                      <strong className="text-success">Pago Exitoso</strong> (Ver Figura 7)
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="paymentSimMode"
                      id="modeError"
                      checked={paymentMode === 'error'}
                      onChange={() => setPaymentMode('error')}
                      data-testid="radio-payment-error"
                    />
                    <label className="form-check-label small" htmlFor="modeError">
                      <strong className="text-danger">Pago Rechazado</strong> (Ver Figura 8)
                    </label>
                  </div>
                </div>
              </div>

              {/* ── Botón final verde exacto estilo Figura 6 ── */}
              <div className="d-flex justify-content-between align-items-center pt-2">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={onBackToCart}
                >
                  Volver al Carrito
                </button>
                <button
                  type="submit"
                  className="btn btn-success fw-bold px-4 py-2"
                  disabled={isSubmitting || cartItems.length === 0}
                  data-testid="btn-pay-now"
                >
                  {isSubmitting ? 'Procesando...' : `Pagar ahora $ ${totalAmount.toLocaleString('es-CL')}`}
                </button>
              </div>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}

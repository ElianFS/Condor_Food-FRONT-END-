import React from 'react';

/**
 * Vista de Error en el Pago
 * Cumple con el diseño exacto de la Figura 8 del PDF:
 * - Ícono de error rojo: "⊗ No se pudo realizar el pago. nro #20240705"
 * - Subtítulo: "Detalle de comprar"
 * - Botón destacado en verde: "VOLVER A REALIZAR EL PAGO"
 * - Cajas de información del cliente y dirección de entrega
 * - Tabla con los productos que intentaba pagar [40 x 40]
 * - Caja de Total pagado
 */
export default function OrderErrorPage({ failedOrder, onRetryPayment, onBackToShop }) {
  const {
    id = '20240705',
    cliente = {},
    items = [],
    total = 28775,
    motivo = 'Transacción rechazada por el banco emisor (Fondos insuficientes o límite excedido).'
  } = failedOrder || {};

  return (
    <div className="container py-4" data-testid="order-error-view">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <div className="simple-card p-4 p-md-5">

            {/* Encabezado con Icono Rojo de Error (Figura 8) */}
            <div className="d-flex align-items-center gap-3 mb-2 pb-2 border-bottom">
              <i className="bi bi-x-circle text-danger fs-3"></i>
              <div>
                <h4 className="fw-bold text-white mb-0">
                  No se pudo realizar el pago. Orden #{id}
                </h4>
                <small className="text-secondary">Detalle del intento de cobro Webpay</small>
              </div>
            </div>

            {/* Motivo de alerta */}
            <div className="alert alert-danger py-2 small my-3" role="alert">
              <strong>Motivo del rechazo:</strong> {motivo}
            </div>

            {/* Botón Destacado: VOLVER A REALIZAR EL PAGO */}
            <div className="text-center my-4">
              <button
                type="button"
                className="btn btn-warning btn-lg px-5 py-2 fw-bold text-uppercase text-dark shadow"
                onClick={onRetryPayment}
                data-testid="btn-retry-payment"
                style={{ letterSpacing: '0.5px' }}
              >
                VOLVER A REALIZAR EL PAGO
              </button>
            </div>

            {/* Datos del Cliente */}
            <h5 className="fw-bold text-white mb-2">Información del cliente</h5>
            <div className="row g-3 mb-4">
              <div className="col-12 col-md-4">
                <label className="form-label small text-secondary mb-1">Nombre*</label>
                <div className="readonly-box small text-white bg-dark border-secondary">{cliente.nombre || 'Cliente'}</div>
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label small text-secondary mb-1">Apellidos*</label>
                <div className="readonly-box small text-white bg-dark border-secondary">{cliente.apellidos || ''}</div>
              </div>
              <div className="col-12 col-md-4">
                <label className="form-label small text-secondary mb-1">Correo*</label>
                <div className="readonly-box small text-white bg-dark border-secondary">{cliente.email || ''}</div>
              </div>
            </div>

            {/* Dirección de Entrega */}
            <h5 className="fw-bold text-white mb-2">Dirección de entrega de los productos</h5>
            <div className="row g-3 mb-4">
              <div className="col-12 col-md-6">
                <label className="form-label small text-secondary mb-1">Calle*</label>
                <div className="readonly-box small">{cliente.calle || 'Los crisantemos, Edificio Norte'}</div>
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label small text-secondary mb-1">Departamento (opcional)</label>
                <div className="readonly-box small">{cliente.departamento || 'Depto 603'}</div>
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label small text-secondary mb-1">Región*</label>
                <div className="readonly-box small">{cliente.region || 'Región Metropolitana de Santiago'}</div>
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label small text-secondary mb-1">Comuna*</label>
                <div className="readonly-box small">{cliente.comuna || 'Cerrillos'}</div>
              </div>
              <div className="col-12">
                <label className="form-label small text-secondary mb-1">Indicaciones para la entrega (opcional)</label>
                <div className="readonly-box small" style={{ minHeight: '60px' }}>
                  {cliente.indicaciones || 'El martes no estaremos en el depto, pero puede dejarselo con el conserje.'}
                </div>
              </div>
            </div>

            {/* Tabla de Productos (Figura 8) */}
            <div className="table-responsive mb-4">
              <table className="table simple-table align-middle">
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
                  {items.map((item, idx) => (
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
                      <td className="text-center text-secondary">${(item.precio || 0).toLocaleString('es-CL')}</td>
                      <td className="text-center text-white fw-bold">{item.cantidad || 1}</td>
                      <td className="text-end fw-bold text-danger">
                        ${((item.precio || 0) * (item.cantidad || 1)).toLocaleString('es-CL')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Total pagado */}
            <div className="text-center p-3 rounded border border-danger mb-4" style={{ backgroundColor: '#050a1e' }}>
              <h5 className="fw-bold text-danger mb-0" data-testid="order-error-total">
                Monto Rechazado: ${Number(total || 0).toLocaleString('es-CL')}
              </h5>
            </div>

            {/* Botón volver */}
            <div className="text-center">
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm px-4"
                onClick={onBackToShop}
              >
                Volver a la Tienda
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

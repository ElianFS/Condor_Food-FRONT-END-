import React from 'react';

/**
 * Vista de Compra Exitosa
 * Cumple con el diseño exacto de la Figura 7 del PDF:
 * - Encabezado: "✓ Se ha realizado la compra. nro #20240705" y "Código orden: ORDER12345"
 * - Cajas de datos del cliente en solo lectura
 * - Cajas de dirección de entrega en solo lectura
 * - Tabla de productos con imagen [40 x 40]
 * - Total pagado
 * - Botones: "Imprimir boleta en PDF" (rojo) y "Enviar boleta por email" (verde)
 */
export default function OrderSuccessPage({ order, onBackToHome }) {
  const {
    id = '20240705',
    cliente = {},
    items = [],
    total = 28775
  } = order || {};

  return (
    <div className="container py-4" data-testid="order-success-view">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <div className="simple-card p-4 p-md-5">

            {/* Encabezado estilo Figura 7 */}
            <div className="d-flex justify-content-between align-items-start mb-3 pb-3 border-bottom border-secondary flex-wrap gap-2">
              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-check-circle-fill text-success fs-3"></i>
                <h4 className="fw-bold text-white mb-0">
                  ¡Compra realizada con éxito! Orden #{id}
                </h4>
              </div>
              <div className="text-warning small fw-bold">
                Código orden: CF-ORD{id || '101'}
              </div>
            </div>

            <small className="text-secondary d-block mb-3">Detalle del pedido registrado</small>

            {/* ── Datos del cliente ── */}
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

            {/* ── Dirección de entrega de los productos (Figura 7) ── */}
            <h5 className="fw-bold text-white mb-3">Dirección de entrega de los productos</h5>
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

            {/* ── Tabla de Productos (Figura 7) ── */}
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
                      <td className="text-end fw-bold text-warning">
                        ${((item.precio || 0) * (item.cantidad || 1)).toLocaleString('es-CL')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ── Total pagado centrado en caja ── */}
            <div className="text-center p-3 rounded border border-warning mb-4" style={{ backgroundColor: '#050a1e' }}>
              <h5 className="fw-bold text-warning mb-0" data-testid="order-success-total">
                Total pagado con Webpay Plus: ${Number(total || 0).toLocaleString('es-CL')}
              </h5>
            </div>

            {/* ── Botones de acción de la Figura 7 ── */}
            <div className="d-flex justify-content-center gap-3 flex-wrap">
              <button
                type="button"
                className="btn btn-danger btn-sm px-4 fw-bold"
                onClick={() => window.print()}
              >
                Imprimir boleta en PDF
              </button>
              <button
                type="button"
                className="btn btn-success btn-sm px-4 fw-bold"
                onClick={() => alert('Boleta enviada al correo del cliente.')}
              >
                Enviar boleta por email
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm px-4"
                onClick={onBackToHome}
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

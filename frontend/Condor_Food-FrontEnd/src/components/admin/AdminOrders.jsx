import React, { useState } from 'react';
import OrderStatusBadge from '../common/OrderStatusBadge.jsx';

/**
 * Módulo de Gestión de Órdenes y Boletas
 * Cumple con el flujo de la Figura 10: "ORDENES / BOLETAS" -> "MOSTRAR BOLETA"
 */
export default function AdminOrders({ orders = [], onUpdateStatus, currentUserRole = 'ADMIN' }) {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const isVendedor = (currentUserRole || '').toUpperCase() === 'VENDEDOR';

  const filteredOrders = orders.filter(order => {
    const matchesStatus = filterStatus === 'ALL' || order.estado === filterStatus;
    const matchesSearch =
      String(order.id).includes(searchTerm) ||
      (order.cliente?.nombre && order.cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (order.cliente?.email && order.cliente.email.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="container-fluid py-4 px-3 px-lg-4" data-testid="admin-orders-view">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <div className="d-flex align-items-center gap-2">
            <h3 className="text-light fw-bold mb-0">
              <i className="bi bi-receipt text-warning me-2"></i>
              {isVendedor ? 'Lista de Órdenes y Boletas (Vista Vendedor)' : 'Gestión de Órdenes y Boletas'}
            </h3>
            {isVendedor ? (
              <span className="badge bg-info text-dark">Vista Vendedor</span>
            ) : (
              <span className="badge bg-warning text-dark">Admin</span>
            )}
          </div>
          <small className="text-secondary">
            {isVendedor
              ? 'Visualiza la lista de pedidos de clientes y consulta el detalle completo de cada boleta'
              : 'Monitorea los pedidos, emite boletas y actualiza su estado logístico'}
          </small>
        </div>
      </div>

      {/* Filtros y Buscador */}
      <div className="condor-card p-3 mb-4 shadow">
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="input-group input-group-sm">
              <span className="input-group-text bg-dark text-warning border-secondary">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control condor-input"
                placeholder="Buscar por nro de orden o cliente..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-4">
            <select
              className="form-select form-select-sm condor-input"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="ALL">Todos los Estados</option>
              <option value="Pendiente">Pendiente</option>
              <option value="Pagado">Pagado</option>
              <option value="En Preparación">En Preparación</option>
              <option value="En Reparto">En Reparto</option>
              <option value="Entregado">Entregado</option>
              <option value="Cancelado">Cancelado</option>
            </select>
          </div>
          <div className="col-12 col-lg-4 text-lg-end text-secondary small">
            Total de órdenes: <strong className="text-light">{filteredOrders.length}</strong>
          </div>
        </div>
      </div>

      {/* Tabla de Órdenes */}
      <div className="condor-card p-3 shadow">
        <div className="table-responsive">
          <table className="table condor-table align-middle" data-testid="admin-orders-table">
            <thead>
              <tr>
                <th>Nro Orden</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Dirección</th>
                <th className="text-end">Total</th>
                <th className="text-center">Estado</th>
                <th className="text-center">Cambiar Estado</th>
                <th className="text-center">Boleta</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-4 text-secondary">
                    No se encontraron órdenes con los filtros actuales.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="fw-bold text-warning">#{order.id}</td>
                    <td className="text-secondary small">{order.fecha}</td>
                    <td>
                      <div className="text-light fw-semibold">
                        {order.cliente?.nombre} {order.cliente?.apellidos}
                      </div>
                      <small className="text-muted">{order.cliente?.email}</small>
                    </td>
                    <td className="text-secondary small">
                      {order.cliente?.calle}, {order.cliente?.comuna}
                    </td>
                    <td className="text-end fw-bold text-success">
                      ${(order.total || 0).toLocaleString('es-CL')}
                    </td>
                    <td className="text-center">
                      <OrderStatusBadge status={order.estado} />
                    </td>
                    <td className="text-center">
                      <select
                        className="form-select form-select-sm condor-input"
                        value={order.estado}
                        onChange={(e) => onUpdateStatus(order.id, e.target.value)}
                        style={{ minWidth: '140px' }}
                      >
                        <option value="Pendiente">Pendiente</option>
                        <option value="Pagado">Pagado</option>
                        <option value="En Preparación">En Preparación</option>
                        <option value="En Reparto">En Reparto</option>
                        <option value="Entregado">Entregado</option>
                        <option value="Cancelado">Cancelado</option>
                      </select>
                    </td>
                    <td className="text-center">
                      <button
                        className="btn btn-outline-warning btn-sm"
                        onClick={() => setSelectedOrder(order)}
                        data-testid={`btn-view-invoice-${order.id}`}
                      >
                        <i className="bi bi-file-earmark-text me-1"></i> Mostrar Boleta
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Mostrar Boleta (Figura 10) */}
      {selectedOrder && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1055 }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content condor-card border-warning text-light">
              <div className="modal-header border-secondary">
                <h5 className="modal-title text-warning fw-bold">
                  <i className="bi bi-receipt me-2"></i> Boleta Electrónica #{selectedOrder.id}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setSelectedOrder(null)}
                ></button>
              </div>

              <div className="modal-body">
                <div className="p-3 bg-white text-dark rounded boleta-printable">
                  {/* Membrete Boleta */}
                  <div className="d-flex justify-content-between align-items-start border-bottom pb-3 mb-3">
                    <div>
                      <h4 className="fw-bold text-danger mb-0">CÓNDOR FOOD SpA</h4>
                      <small className="text-muted d-block">R.U.T.: 76.543.210-K</small>
                      <small className="text-muted d-block">Giro: Venta de comida rápida y delivery</small>
                      <small className="text-muted">Casa Matriz: Santiago, Chile</small>
                    </div>
                    <div className="text-end border border-danger p-2 rounded">
                      <strong className="text-danger d-block">BOLETA ELECTRÓNICA</strong>
                      <span className="fw-bold">N° {selectedOrder.id}</span>
                    </div>
                  </div>

                  {/* Datos del receptor */}
                  <div className="row g-2 mb-3 small">
                    <div className="col-6">
                      <strong>Señor(a):</strong> {selectedOrder.cliente?.nombre} {selectedOrder.cliente?.apellidos}
                    </div>
                    <div className="col-6">
                      <strong>Fecha de Emisión:</strong> {selectedOrder.fecha}
                    </div>
                    <div className="col-6">
                      <strong>Dirección:</strong> {selectedOrder.cliente?.calle}, {selectedOrder.cliente?.departamento || ''}
                    </div>
                    <div className="col-6">
                      <strong>Comuna:</strong> {selectedOrder.cliente?.comuna} ({selectedOrder.cliente?.region})
                    </div>
                    <div className="col-6">
                      <strong>Email:</strong> {selectedOrder.cliente?.email}
                    </div>
                    <div className="col-6">
                      <strong>Método de Pago:</strong> {selectedOrder.metodoPago || 'Webpay Plus'}
                    </div>
                  </div>

                  {/* Tabla de ítems de la boleta */}
                  <table className="table table-sm table-bordered">
                    <thead className="table-light">
                      <tr>
                        <th>Descripción</th>
                        <th className="text-center">Cant.</th>
                        <th className="text-end">Precio Unit.</th>
                        <th className="text-end">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedOrder.items?.map((item, idx) => (
                        <tr key={idx}>
                          <td>{item.nombre}</td>
                          <td className="text-center">{item.cantidad}</td>
                          <td className="text-end">${(item.precio || 0).toLocaleString('es-CL')}</td>
                          <td className="text-end fw-bold">
                            ${((item.precio || 0) * (item.cantidad || 1)).toLocaleString('es-CL')}
                          </td>
                        </tr>
                      ))}
                      {(!selectedOrder.items || selectedOrder.items.length === 0) && (
                        <tr>
                          <td colSpan="4" className="text-center text-muted">
                            El backend de pedidos no almacena el detalle de productos.
                          </td>
                        </tr>
                      )}
                      {selectedOrder.costoEnvio > 0 && (
                        <tr>
                          <td colSpan="3" className="text-end text-muted">Despacho Express</td>
                          <td className="text-end">${selectedOrder.costoEnvio.toLocaleString('es-CL')}</td>
                        </tr>
                      )}
                    </tbody>
                    <tfoot>
                      <tr>
                        <th colSpan="3" className="text-end">TOTAL PAGADO (IVA incluido):</th>
                        <th className="text-end text-danger fs-5">
                          ${(selectedOrder.total || 0).toLocaleString('es-CL')}
                        </th>
                      </tr>
                    </tfoot>
                  </table>

                  <div className="text-center mt-3 pt-2 border-top text-muted small">
                    El IVA de esta boleta está incluido según normativa del SII de Chile.
                  </div>
                </div>
              </div>

              <div className="modal-footer border-secondary">
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => window.print()}
                >
                  <i className="bi bi-printer me-1"></i> Imprimir Boleta
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setSelectedOrder(null)}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';

/**
 * Módulo de Gestión de Pagos y Transacciones (Microservicio Pagos :8083)
 * Muestra la pasarela de pagos, auditoría de transacciones Webpay/Crédito/Débito/Efectivo,
 * estados de cobro y comprobantes bancarios electrónicos.
 */
export default function AdminPayments({ payments = [], onAddPayment }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedVoucher, setSelectedVoucher] = useState(null);

  const filteredPayments = payments.filter(p => {
    const matchesStatus = statusFilter === 'ALL' || p.estado === statusFilter;
    const matchesSearch =
      String(p.pedidoId).includes(searchTerm) ||
      (p.transaccionId && p.transaccionId.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (p.metodoPago && p.metodoPago.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const totalRecaudado = payments
    .filter(p => p.estado === 'APROBADO')
    .reduce((acc, curr) => acc + (Number(curr.monto) || 0), 0);

  const aprobadasCount = payments.filter(p => p.estado === 'APROBADO').length;
  const tasaAprobacion = payments.length > 0 ? Math.round((aprobadasCount / payments.length) * 100) : 100;

  return (
    <div className="container-fluid py-4 px-3 px-lg-4" data-testid="admin-payments-view">
      {/* Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <div className="d-flex align-items-center gap-2">
            <h3 className="text-light fw-bold mb-0">
              <i className="bi bi-credit-card text-warning me-2"></i> Auditoría de Pagos y Transacciones
            </h3>
            <span className="badge bg-warning text-dark fw-bold">Microservicio Pagos :8083</span>
          </div>
          <small className="text-secondary">
            Registro bancario de transacciones, estados de pasarela Webpay y conciliación financiera
          </small>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-4">
          <div className="condor-card p-3 shadow text-center border-start border-4 border-success">
            <small className="text-secondary text-uppercase fw-semibold">Total Recaudado (Aprobado)</small>
            <h3 className="text-success fw-bold my-1">${totalRecaudado.toLocaleString('es-CL')}</h3>
            <span className="badge bg-success-subtle text-success">CLP Facturado</span>
          </div>
        </div>
        <div className="col-12 col-sm-4">
          <div className="condor-card p-3 shadow text-center border-start border-4 border-primary">
            <small className="text-secondary text-uppercase fw-semibold">Transacciones Totales</small>
            <h3 className="text-light fw-bold my-1">{payments.length}</h3>
            <span className="badge bg-primary-subtle text-primary">Webpay / Tarjetas</span>
          </div>
        </div>
        <div className="col-12 col-sm-4">
          <div className="condor-card p-3 shadow text-center border-start border-4 border-info">
            <small className="text-secondary text-uppercase fw-semibold">Tasa de Aprobación</small>
            <h3 className="text-info fw-bold my-1">{tasaAprobacion}%</h3>
            <span className="badge bg-info-subtle text-info">{aprobadasCount} Aprobadas</span>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="condor-card p-3 mb-4 shadow">
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-6 col-lg-5">
            <div className="input-group input-group-sm">
              <span className="input-group-text bg-dark text-warning border-secondary">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control condor-input"
                placeholder="Buscar por N° transacción, N° pedido o método..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-4">
            <select
              className="form-select form-select-sm condor-input"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">Todos los Estados ({payments.length})</option>
              <option value="APROBADO">Aprobados</option>
              <option value="PENDIENTE">Pendientes</option>
              <option value="RECHAZADO">Rechazados</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tabla de Pagos */}
      <div className="condor-card p-0 shadow overflow-hidden">
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle mb-0">
            <thead className="table-secondary text-dark text-uppercase small">
              <tr>
                <th>ID Transacción</th>
                <th>N° Pedido</th>
                <th>Método de Pago</th>
                <th className="text-end">Monto (CLP)</th>
                <th className="text-center">Estado Pasarela</th>
                <th>Fecha de Pago</th>
                <th className="text-center" style={{ width: '130px' }}>Comprobante</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5 text-secondary">
                    <i className="bi bi-credit-card-2-front fs-1 d-block mb-2"></i>
                    No se encontraron transacciones registradas
                  </td>
                </tr>
              ) : (
                filteredPayments.map(p => {
                  const badgeColor =
                    p.estado === 'APROBADO' ? 'bg-success' :
                    p.estado === 'RECHAZADO' ? 'bg-danger' : 'bg-warning text-dark';

                  return (
                    <tr key={p.id}>
                      <td>
                        <span className="fw-semibold text-warning font-monospace">
                          {p.transaccionId || `TX-${p.id}`}
                        </span>
                      </td>
                      <td>
                        <span className="badge bg-secondary">Pedido #{p.pedidoId}</span>
                      </td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <i className="bi bi-wallet2 text-info"></i>
                          <span>{p.metodoPago}</span>
                        </div>
                      </td>
                      <td className="text-end fw-bold text-light">
                        ${(p.monto || 0).toLocaleString('es-CL')}
                      </td>
                      <td className="text-center">
                        <span className={`badge ${badgeColor}`}>
                          {p.estado}
                        </span>
                      </td>
                      <td>
                        <small className="text-secondary">{p.fechaPago || 'Reciente'}</small>
                      </td>
                      <td className="text-center">
                        <button
                          type="button"
                          className="btn btn-outline-info btn-sm"
                          onClick={() => setSelectedVoucher(p)}
                        >
                          <i className="bi bi-receipt me-1"></i>Voucher
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Voucher de Pago Webpay */}
      {selectedVoucher && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1055 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content condor-card border-success text-light shadow-lg">
              <div className="modal-header border-secondary bg-success bg-opacity-25">
                <h5 className="modal-title text-success fw-bold">
                  <i className="bi bi-shield-check me-2"></i>Comprobante de Pago Webpay Plus
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setSelectedVoucher(null)}></button>
              </div>

              <div className="modal-body p-4">
                <div className="text-center mb-4">
                  <h4 className="fw-bold mb-1">CÓNDOR FOOD CHILE SpA</h4>
                  <small className="text-secondary">RUT: 76.999.888-K | Comprobante Tributario Electrónico</small>
                </div>

                <div className="p-3 bg-dark rounded border border-secondary mb-3 small">
                  <div className="d-flex justify-content-between py-1 border-bottom border-secondary">
                    <span className="text-secondary">Código de Autorización:</span>
                    <strong className="text-warning font-monospace">{selectedVoucher.transaccionId}</strong>
                  </div>
                  <div className="d-flex justify-content-between py-1 border-bottom border-secondary">
                    <span className="text-secondary">N° Orden de Pedido:</span>
                    <strong>#{selectedVoucher.pedidoId}</strong>
                  </div>
                  <div className="d-flex justify-content-between py-1 border-bottom border-secondary">
                    <span className="text-secondary">Método Utilizado:</span>
                    <span>{selectedVoucher.metodoPago}</span>
                  </div>
                  <div className="d-flex justify-content-between py-1 border-bottom border-secondary">
                    <span className="text-secondary">Estado de Transacción:</span>
                    <span className="badge bg-success">{selectedVoucher.estado}</span>
                  </div>
                  <div className="d-flex justify-content-between py-1">
                    <span className="text-secondary">Fecha y Hora:</span>
                    <span>{selectedVoucher.fechaPago}</span>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center p-3 condor-card rounded border border-warning">
                  <span className="fw-bold text-uppercase">Monto Total Pagado:</span>
                  <h4 className="fw-bold text-warning mb-0">${(selectedVoucher.monto || 0).toLocaleString('es-CL')} CLP</h4>
                </div>
              </div>

              <div className="modal-footer border-secondary">
                <button
                  type="button"
                  className="btn btn-outline-light btn-sm"
                  onClick={() => window.print()}
                >
                  <i className="bi bi-printer me-1"></i>Imprimir Voucher
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setSelectedVoucher(null)}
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

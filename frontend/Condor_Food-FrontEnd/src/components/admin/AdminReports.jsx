import React from 'react';

/**
 * Módulo de Reportes Administrativos
 * Cumple con el nodo "REPORTES" del diagrama de navegación de la Figura 10.
 */
export default function AdminReports({ stats, orders = [], products = [] }) {
  const { totalVentas = 0, totalCompras = 0 } = stats || {};

  // Ticket promedio
  const ticketPromedio = totalCompras > 0 ? Math.round(totalVentas / totalCompras) : 0;

  const ordersByStatus = {};
  orders.forEach(order => {
    const status = order.estado || 'Sin estado';
    ordersByStatus[status] = (ordersByStatus[status] || 0) + 1;
  });

  return (
    <div className="container-fluid py-4 px-3 px-lg-4" data-testid="admin-reports-view">
      <div className="mb-4">
        <h3 className="text-light fw-bold mb-0">
          <i className="bi bi-graph-up-arrow text-warning me-2"></i> Reportes y Análisis de Rendimiento
        </h3>
        <small className="text-secondary">Métricas operacionales y financieras de Cóndor Food</small>
      </div>

      {/* Tarjetas de Resumen Financiero */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-4">
          <div className="condor-card p-4 text-center">
            <span className="text-secondary small text-uppercase fw-bold">Facturación Acumulada</span>
            <h3 className="text-success fw-bold my-2">${totalVentas.toLocaleString('es-CL')}</h3>
            <span className="badge bg-success bg-opacity-25 text-success">Total histórico de boletas</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="condor-card p-4 text-center">
            <span className="text-secondary small text-uppercase fw-bold">Órdenes Despachadas</span>
            <h3 className="text-warning fw-bold my-2">{totalCompras}</h3>
            <span className="badge bg-warning bg-opacity-25 text-warning">Pedidos procesados</span>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="condor-card p-4 text-center">
            <span className="text-secondary small text-uppercase fw-bold">Ticket Promedio por Pedido</span>
            <h3 className="text-info fw-bold my-2">${ticketPromedio.toLocaleString('es-CL')}</h3>
            <span className="badge bg-info bg-opacity-25 text-info">Gasto medio por cliente</span>
          </div>
        </div>
      </div>

      {/* Distribución por Categoría */}
      <div className="row g-4">
        <div className="col-12 col-lg-6">
          <div className="condor-card p-4 h-100 shadow">
            <h5 className="text-warning fw-bold mb-3">
              <i className="bi bi-pie-chart-fill me-2"></i>               Pedidos por Estado
            </h5>
            <div className="d-flex flex-column gap-3">
              {Object.entries(ordersByStatus).map(([status, amount]) => {
                const percent = totalCompras > 0 ? Math.round((amount / totalCompras) * 100) : 0;
                return (
                  <div key={status}>
                    <div className="d-flex justify-content-between small mb-1">
                      <span className="text-light text-uppercase fw-semibold">{status}</span>
                      <span className="text-warning fw-bold">{amount} ({percent}%)</span>
                    </div>
                    <div className="progress" style={{ height: '8px' }}>
                      <div
                        className="progress-bar bg-warning"
                        role="progressbar"
                        style={{ width: `${percent}%` }}
                        aria-valuenow={percent}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      ></div>
                    </div>
                  </div>
                );
              })}
              {orders.length === 0 && (
                <p className="text-secondary small mb-0">No hay pedidos disponibles en el backend.</p>
              )}
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="condor-card p-4 h-100 shadow">
            <h5 className="text-warning fw-bold mb-3">
              <i className="bi bi-box-seam me-2"></i> Productos del Inventario
            </h5>
            <ul className="list-group list-group-flush bg-transparent">
              {products.slice(0, 3).map((p, idx) => (
                <li key={p.id} className="list-group-item bg-transparent text-light border-secondary d-flex align-items-center gap-3 px-0">
                  <span className="fs-4 text-warning fw-bold">#{idx + 1}</span>
                  <img
                    src={p.imagen}
                    alt={p.nombre}
                    className="rounded object-fit-cover"
                    style={{ width: '48px', height: '48px' }}
                  />
                  <div className="flex-grow-1">
                    <h6 className="mb-0 text-light fw-bold">{p.nombre}</h6>
                    <small className="text-secondary">{p.categoria}</small>
                  </div>
                  <span className="badge bg-success">${p.precio.toLocaleString('es-CL')}</span>
                </li>
              ))}
              {products.length === 0 && (
                <li className="list-group-item bg-transparent text-secondary border-secondary">
                  No hay productos disponibles en el backend.
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

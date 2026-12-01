import React, { useState } from 'react';

/**
 * Vista de Listado de Productos Críticos
 * Cumple con el nodo "LISTADO PRODUCTOS CRITICOS" del diagrama de navegación de la Figura 10.
 * Permite monitorear quiebres de inventario y reabastecer unidades rápidamente.
 */
export default function AdminCriticalStock({ products = [], onRestockProduct, onBackToProducts }) {
  const criticalProducts = products.filter(p => p.stock <= (p.stockMinimo || 5));
  const [restockingId, setRestockingId] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleRestock = async (productId) => {
    setRestockingId(productId);
    setErrorMessage('');
    try {
      const updated = await onRestockProduct(productId, 10);
      if (!updated) setErrorMessage('No se pudo actualizar el stock en el backend.');
    } finally {
      setRestockingId(null);
    }
  };

  return (
    <div className="container-fluid py-4 px-3 px-lg-4" data-testid="admin-critical-stock-view">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <button className="btn btn-outline-secondary btn-sm mb-2 text-light" onClick={onBackToProducts}>
            <i className="bi bi-arrow-left me-1"></i> Volver a Todos los Productos
          </button>
          <h3 className="text-danger fw-bold mb-0">
            <i className="bi bi-exclamation-triangle-fill text-danger me-2"></i> Listado de Productos Críticos
          </h3>
          <small className="text-secondary">
            Productos con inventario igual o inferior al umbral mínimo establecido
          </small>
        </div>
        <div>
          <span className="badge bg-danger fs-6 px-3 py-2 shadow">
            {criticalProducts.length} Productos en Alerta Crítica
          </span>
        </div>
      </div>

      {criticalProducts.length === 0 ? (
        <div className="condor-card p-5 text-center shadow">
          <i className="bi bi-check-circle-fill text-success display-4 mb-3 d-block"></i>
          <h4 className="text-light fw-bold">¡Inventario Saludable!</h4>
          <p className="text-secondary">
            Actualmente no hay productos con stock crítico en la bodega ni cocinas.
          </p>
          <button className="btn btn-outline-warning btn-sm mt-2" onClick={onBackToProducts}>
            Volver a la gestión de productos
          </button>
        </div>
      ) : (
        <div className="condor-card p-3 shadow border-danger">
          {errorMessage && <div className="alert alert-danger py-2">{errorMessage}</div>}
          <div className="table-responsive">
            <table className="table condor-table align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Foto</th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th className="text-center">Stock Actual</th>
                  <th className="text-center">Stock Mínimo</th>
                  <th className="text-center">Nivel de Urgencia</th>
                  <th className="text-center">Acción Inmediata</th>
                </tr>
              </thead>
              <tbody>
                {criticalProducts.map((p) => {
                  const isZero = p.stock === 0;
                  return (
                    <tr key={p.id}>
                      <td className="text-secondary small">#{p.id}</td>
                      <td>
                        <img
                          src={p.imagen}
                          alt={p.nombre}
                          className="rounded object-fit-cover shadow-sm"
                          style={{ width: '48px', height: '48px' }}
                        />
                      </td>
                      <td className="text-light fw-bold">{p.nombre}</td>
                      <td>
                        <span className="badge bg-secondary text-uppercase">{p.categoria}</span>
                      </td>
                      <td className="text-center">
                        <span className={`badge ${isZero ? 'bg-danger' : 'bg-warning text-dark'} fs-6`}>
                          {p.stock} un.
                        </span>
                      </td>
                      <td className="text-center text-secondary">
                        {p.stockMinimo || 5} un.
                      </td>
                      <td className="text-center">
                        {isZero ? (
                          <span className="badge bg-danger">¡AGOTADO!</span>
                        ) : (
                          <span className="badge bg-warning text-dark">Bajo Stock</span>
                        )}
                      </td>
                      <td className="text-center">
                        <button
                          className="btn btn-success btn-sm d-inline-flex align-items-center gap-1 shadow"
                          onClick={() => handleRestock(p.id)}
                          disabled={restockingId === p.id}
                          title="Reabastecer 10 unidades automáticamente"
                        >
                          <i className="bi bi-plus-circle"></i>
                          <span>{restockingId === p.id ? 'Actualizando...' : 'Reabastecer +10'}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

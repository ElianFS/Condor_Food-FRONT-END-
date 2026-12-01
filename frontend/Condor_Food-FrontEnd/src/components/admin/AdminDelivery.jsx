import React, { useState } from 'react';

/**
 * Módulo de Gestión de Delivery y Repartos (Microservicio Delivery :8084)
 * Permite a Administradores y Vendedores asignar repartidores,
 * gestionar patentes, direcciones de entrega y actualizar el estado logístico del despacho.
 */
export default function AdminDelivery({
  deliveries = [],
  orders = [],
  onAddDelivery,
  onUpdateDelivery,
  onDeleteDelivery,
  currentUserRole = 'ADMIN'
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const isVendedor = (currentUserRole || '').toUpperCase() === 'VENDEDOR';

  // Form State
  const [formData, setFormData] = useState({
    pedidoId: orders[0]?.id || '',
    repartidorNombre: '',
    patenteVehiculo: '',
    direccionEntrega: '',
    estado: 'PENDIENTE'
  });

  const [formError, setFormError] = useState('');

  const filteredDeliveries = deliveries.filter(d => {
    const matchesStatus = statusFilter === 'ALL' || d.estado === statusFilter;
    const matchesSearch =
      String(d.pedidoId).includes(searchTerm) ||
      (d.repartidorNombre && d.repartidorNombre.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (d.patenteVehiculo && d.patenteVehiculo.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (d.direccionEntrega && d.direccionEntrega.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const openCreateModal = () => {
    setIsEditing(false);
    setEditingId(null);
    setFormData({
      pedidoId: orders[0]?.id || '20240705',
      repartidorNombre: '',
      patenteVehiculo: '',
      direccionEntrega: '',
      estado: 'PENDIENTE'
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (delivery) => {
    setIsEditing(true);
    setEditingId(delivery.id);
    setFormData({
      pedidoId: delivery.pedidoId,
      repartidorNombre: delivery.repartidorNombre || '',
      patenteVehiculo: delivery.patenteVehiculo || '',
      direccionEntrega: delivery.direccionEntrega || '',
      estado: delivery.estado || 'PENDIENTE'
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!formData.repartidorNombre.trim()) {
      setFormError('El nombre del repartidor es obligatorio.');
      return;
    }
    if (!formData.patenteVehiculo.trim()) {
      setFormError('La patente del vehículo es obligatoria.');
      return;
    }
    if (!formData.direccionEntrega.trim()) {
      setFormError('La dirección de entrega es obligatoria.');
      return;
    }

    if (isEditing) {
      onUpdateDelivery(editingId, formData);
    } else {
      onAddDelivery(formData);
    }

    setIsModalOpen(false);
  };

  const handleQuickStatusChange = (id, newStatus) => {
    const updates = { estado: newStatus };
    if (newStatus === 'ENTREGADO') {
      updates.fechaEntrega = new Date().toISOString().replace('T', ' ').slice(0, 16);
    } else if (newStatus === 'EN_CAMINO') {
      updates.fechaSalida = new Date().toISOString().replace('T', ' ').slice(0, 16);
    }
    onUpdateDelivery(id, updates);
  };

  const totalDeliveries = deliveries.length;
  const enCaminoCount = deliveries.filter(d => d.estado === 'EN_CAMINO').length;
  const entregadosCount = deliveries.filter(d => d.estado === 'ENTREGADO').length;

  return (
    <div className="container-fluid py-4 px-3 px-lg-4" data-testid="admin-delivery-view">
      {/* Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <div className="d-flex align-items-center gap-2">
            <h3 className="text-light fw-bold mb-0">
              <i className="bi bi-truck text-warning me-2"></i> Gestión de Delivery y Repartos
            </h3>
            <span className="badge bg-warning text-dark fw-bold">Microservicio Delivery :8084</span>
          </div>
          <small className="text-secondary">
            Asigna repartidores, monitorea vehículos y actualiza el estado de entregas en tiempo real
          </small>
        </div>

        <button
          className="btn btn-warning text-dark fw-bold btn-sm d-flex align-items-center gap-1 shadow"
          onClick={openCreateModal}
        >
          <i className="bi bi-plus-circle-fill"></i>
          <span>Asignar Despacho</span>
        </button>
      </div>

      {/* KPI Cards rápidas */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-4">
          <div className="condor-card p-3 shadow text-center border-start border-4 border-primary">
            <small className="text-secondary text-uppercase fw-semibold">Total Despachos</small>
            <h3 className="text-light fw-bold my-1">{totalDeliveries}</h3>
            <span className="badge bg-primary-subtle text-primary">Flota Cóndor Food</span>
          </div>
        </div>
        <div className="col-12 col-sm-4">
          <div className="condor-card p-3 shadow text-center border-start border-4 border-info">
            <small className="text-secondary text-uppercase fw-semibold">En Camino / En Reparto</small>
            <h3 className="text-info fw-bold my-1">{enCaminoCount}</h3>
            <span className="badge bg-info-subtle text-info">Ruta Activa</span>
          </div>
        </div>
        <div className="col-12 col-sm-4">
          <div className="condor-card p-3 shadow text-center border-start border-4 border-success">
            <small className="text-secondary text-uppercase fw-semibold">Entregados con Éxito</small>
            <h3 className="text-success fw-bold my-1">{entregadosCount}</h3>
            <span className="badge bg-success-subtle text-success">Completados</span>
          </div>
        </div>
      </div>

      {/* Barra de Filtros y Búsqueda */}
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
                placeholder="Buscar por N° pedido, repartidor, patente o dirección..."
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
              <option value="ALL">Todos los Estados ({deliveries.length})</option>
              <option value="PENDIENTE">Pendientes de Asignación</option>
              <option value="EN_CAMINO">En Camino / En Ruta</option>
              <option value="ENTREGADO">Entregados</option>
              <option value="CANCELADO">Cancelados</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tabla de Despachos */}
      <div className="condor-card p-0 shadow overflow-hidden">
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle mb-0">
            <thead className="table-secondary text-dark text-uppercase small">
              <tr>
                <th>ID</th>
                <th>N° Pedido</th>
                <th>Repartidor</th>
                <th>Patente</th>
                <th>Dirección de Entrega</th>
                <th className="text-center">Estado</th>
                <th>Horarios</th>
                <th className="text-center" style={{ width: '160px' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredDeliveries.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-5 text-secondary">
                    <i className="bi bi-truck fs-1 d-block mb-2"></i>
                    No se encontraron despachos registrados
                  </td>
                </tr>
              ) : (
                filteredDeliveries.map(d => {
                  const badgeColor =
                    d.estado === 'ENTREGADO' ? 'bg-success' :
                    d.estado === 'EN_CAMINO' ? 'bg-info text-dark' :
                    d.estado === 'CANCELADO' ? 'bg-danger' : 'bg-warning text-dark';

                  return (
                    <tr key={d.id}>
                      <td className="fw-bold text-light">#{d.id}</td>
                      <td>
                        <span className="badge bg-secondary">Orden #{d.pedidoId}</span>
                      </td>
                      <td>
                        <div className="fw-semibold text-light">
                          <i className="bi bi-person-badge text-warning me-1"></i>
                          {d.repartidorNombre}
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-dark border border-secondary text-light font-monospace">
                          {d.patenteVehiculo}
                        </span>
                      </td>
                      <td>
                        <small className="text-secondary d-block text-truncate" style={{ maxWidth: '240px' }} title={d.direccionEntrega}>
                          <i className="bi bi-geo-alt me-1 text-danger"></i>
                          {d.direccionEntrega}
                        </small>
                      </td>
                      <td className="text-center">
                        <span className={`badge ${badgeColor}`}>
                          {d.estado}
                        </span>
                      </td>
                      <td>
                        <small className="text-secondary d-block">
                          Salida: {d.fechaSalida || 'Pendiente'}
                        </small>
                        {d.fechaEntrega && (
                          <small className="text-success d-block">
                            Llegada: {d.fechaEntrega}
                          </small>
                        )}
                      </td>
                      <td className="text-center">
                        <div className="btn-group btn-group-sm">
                          {d.estado !== 'ENTREGADO' && (
                            <button
                              type="button"
                              className="btn btn-outline-success"
                              title="Marcar como Entregado"
                              onClick={() => handleQuickStatusChange(d.id, 'ENTREGADO')}
                            >
                              <i className="bi bi-check2-circle"></i>
                            </button>
                          )}
                          {d.estado === 'PENDIENTE' && (
                            <button
                              type="button"
                              className="btn btn-outline-info"
                              title="Iniciar Reparto"
                              onClick={() => handleQuickStatusChange(d.id, 'EN_CAMINO')}
                            >
                              <i className="bi bi-play-circle"></i>
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn btn-outline-warning"
                            title="Editar Despacho"
                            onClick={() => openEditModal(d)}
                          >
                            <i className="bi bi-pencil-square"></i>
                          </button>
                          {!isVendedor && (
                            <button
                              type="button"
                              className="btn btn-outline-danger"
                              title="Eliminar Despacho"
                              onClick={() => {
                                if (window.confirm(`¿Eliminar despacho #${d.id}?`)) {
                                  onDeleteDelivery(d.id);
                                }
                              }}
                            >
                              <i className="bi bi-trash3"></i>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Crear / Editar Despacho */}
      {isModalOpen && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1055 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content condor-card border-warning text-light shadow-lg">
              <div className="modal-header border-secondary">
                <h5 className="modal-title text-warning fw-bold">
                  {isEditing ? (
                    <span><i className="bi bi-pencil-square me-2"></i>Editar Despacho #{editingId}</span>
                  ) : (
                    <span><i className="bi bi-truck me-2"></i>Asignar Nuevo Despacho</span>
                  )}
                </h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setIsModalOpen(false)}></button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  {formError && (
                    <div className="alert alert-danger py-2 small mb-3">
                      <i className="bi bi-exclamation-triangle me-1"></i> {formError}
                    </div>
                  )}

                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label text-light small fw-semibold">N° de Pedido *</label>
                      <input
                        type="number"
                        className="form-control condor-input"
                        value={formData.pedidoId}
                        onChange={(e) => setFormData({ ...formData, pedidoId: e.target.value })}
                        required
                        placeholder="Ej: 20240705"
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label text-light small fw-semibold">Estado del Despacho *</label>
                      <select
                        className="form-select condor-input"
                        value={formData.estado}
                        onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
                      >
                        <option value="PENDIENTE">PENDIENTE</option>
                        <option value="EN_CAMINO">EN_CAMINO</option>
                        <option value="ENTREGADO">ENTREGADO</option>
                        <option value="CANCELADO">CANCELADO</option>
                      </select>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label text-light small fw-semibold">Nombre del Repartidor *</label>
                      <input
                        type="text"
                        className="form-control condor-input"
                        value={formData.repartidorNombre}
                        onChange={(e) => setFormData({ ...formData, repartidorNombre: e.target.value })}
                        required
                        placeholder="Ej: Esteban Paredes"
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label text-light small fw-semibold">Patente del Vehículo *</label>
                      <input
                        type="text"
                        className="form-control condor-input font-monospace text-uppercase"
                        value={formData.patenteVehiculo}
                        onChange={(e) => setFormData({ ...formData, patenteVehiculo: e.target.value.toUpperCase() })}
                        required
                        placeholder="Ej: JJ-1234"
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label text-light small fw-semibold">Dirección de Entrega *</label>
                      <textarea
                        className="form-control condor-input"
                        rows="2"
                        value={formData.direccionEntrega}
                        onChange={(e) => setFormData({ ...formData, direccionEntrega: e.target.value })}
                        required
                        placeholder="Calle, número, departamento y comuna..."
                      ></textarea>
                    </div>
                  </div>
                </div>

                <div className="modal-footer border-secondary">
                  <button type="button" className="btn btn-outline-secondary" onClick={() => setIsModalOpen(false)}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-warning text-dark fw-bold">
                    {isEditing ? 'Guardar Cambios' : 'Confirmar Asignación'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

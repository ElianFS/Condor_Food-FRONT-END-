import React, { useState } from 'react';

/**
 * Módulo de Gestión de Proveedores (Microservicio Proveedor :8087)
 * Permite administrar las empresas proveedoras de carnes, pan brioche, vegetales y bebidas,
 * manteniendo el control de compras, RUTs comerciales y contactos directos.
 */
export default function AdminSuppliers({
  suppliers = [],
  onAddSupplier,
  onUpdateSupplier,
  onDeleteSupplier
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    nombreEmpresa: '',
    rutEmpresa: '',
    direccion: '',
    telefono: '',
    correo: ''
  });

  const [formError, setFormError] = useState('');

  const filteredSuppliers = suppliers.filter(s => {
    const matchesSearch =
      (s.nombreEmpresa && s.nombreEmpresa.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (s.rutEmpresa && s.rutEmpresa.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (s.correo && s.correo.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesSearch;
  });

  const openCreateModal = () => {
    setIsEditing(false);
    setEditingId(null);
    setFormData({
      nombreEmpresa: '',
      rutEmpresa: '',
      direccion: '',
      telefono: '+56 9 ',
      correo: ''
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (supplier) => {
    setIsEditing(true);
    setEditingId(supplier.idProveedor);
    setFormData({
      nombreEmpresa: supplier.nombreEmpresa || '',
      rutEmpresa: supplier.rutEmpresa || '',
      direccion: supplier.direccion || '',
      telefono: supplier.telefono || '',
      correo: supplier.correo || ''
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!formData.nombreEmpresa.trim()) {
      setFormError('La razón social o nombre de empresa es obligatorio.');
      return;
    }
    if (!formData.rutEmpresa.trim()) {
      setFormError('El RUT de la empresa es obligatorio.');
      return;
    }
    if (!formData.correo.trim()) {
      setFormError('El correo corporativo es obligatorio.');
      return;
    }

    if (isEditing) {
      onUpdateSupplier(editingId, formData);
    } else {
      onAddSupplier(formData);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`¿Estás seguro de eliminar al proveedor "${name}"?`)) {
      onDeleteSupplier(id);
    }
  };

  return (
    <div className="container-fluid py-4 px-3 px-lg-4" data-testid="admin-suppliers-view">
      {/* Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <div className="d-flex align-items-center gap-2">
            <h3 className="text-light fw-bold mb-0">
              <i className="bi bi-buildings text-warning me-2"></i> Gestión de Proveedores e Insumos
            </h3>
            <span className="badge bg-warning text-dark fw-bold">Microservicio Proveedor :8087</span>
          </div>
          <small className="text-secondary">
            Administración de alianzas de suministro de carnes premium, panadería, vegetales y bebidas
          </small>
        </div>

        <button
          className="btn btn-warning text-dark fw-bold btn-sm d-flex align-items-center gap-1 shadow"
          onClick={openCreateModal}
        >
          <i className="bi bi-plus-circle-fill"></i>
          <span>Nuevo Proveedor</span>
        </button>
      </div>

      {/* Buscador */}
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
                placeholder="Buscar por razón social, RUT o correo de proveedor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-7 text-md-end text-secondary small">
            Total Proveedores Registrados: <strong className="text-light">{suppliers.length}</strong>
          </div>
        </div>
      </div>

      {/* Tabla de Proveedores */}
      <div className="condor-card p-0 shadow overflow-hidden">
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle mb-0">
            <thead className="table-secondary text-dark text-uppercase small">
              <tr>
                <th>ID</th>
                <th>Razón Social / Empresa</th>
                <th>RUT Comercial</th>
                <th>Dirección</th>
                <th>Teléfono</th>
                <th>Correo Electrónico</th>
                <th className="text-center" style={{ width: '130px' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredSuppliers.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-5 text-secondary">
                    <i className="bi bi-buildings fs-1 d-block mb-2"></i>
                    No se encontraron proveedores registrados
                  </td>
                </tr>
              ) : (
                filteredSuppliers.map(s => (
                  <tr key={s.idProveedor}>
                    <td className="fw-bold text-light">#{s.idProveedor}</td>
                    <td>
                      <div className="fw-bold text-light">{s.nombreEmpresa}</div>
                    </td>
                    <td>
                      <span className="badge bg-dark border border-secondary text-warning font-monospace">
                        {s.rutEmpresa}
                      </span>
                    </td>
                    <td>
                      <small className="text-secondary">{s.direccion}</small>
                    </td>
                    <td>
                      <a href={`tel:${s.telefono}`} className="text-info text-decoration-none small">
                        <i className="bi bi-telephone me-1"></i>{s.telefono}
                      </a>
                    </td>
                    <td>
                      <a href={`mailto:${s.correo}`} className="text-warning text-decoration-none small">
                        <i className="bi bi-envelope me-1"></i>{s.correo}
                      </a>
                    </td>
                    <td className="text-center">
                      <div className="btn-group btn-group-sm">
                        <button
                          type="button"
                          className="btn btn-outline-warning"
                          title="Editar Proveedor"
                          onClick={() => openEditModal(s)}
                        >
                          <i className="bi bi-pencil-square"></i>
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline-danger"
                          title="Eliminar Proveedor"
                          onClick={() => handleDelete(s.idProveedor, s.nombreEmpresa)}
                        >
                          <i className="bi bi-trash3"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Crear / Editar Proveedor */}
      {isModalOpen && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1055 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content condor-card border-warning text-light shadow-lg">
              <div className="modal-header border-secondary">
                <h5 className="modal-title text-warning fw-bold">
                  {isEditing ? (
                    <span><i className="bi bi-pencil-square me-2"></i>Editar Proveedor #{editingId}</span>
                  ) : (
                    <span><i className="bi bi-buildings me-2"></i>Registrar Nuevo Proveedor</span>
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
                    <div className="col-12">
                      <label className="form-label text-light small fw-semibold">Razón Social / Nombre Comercial *</label>
                      <input
                        type="text"
                        className="form-control condor-input"
                        value={formData.nombreEmpresa}
                        onChange={(e) => setFormData({ ...formData, nombreEmpresa: e.target.value })}
                        required
                        placeholder="Ej: Carnes Premium del Sur SpA"
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label text-light small fw-semibold">RUT Comercial *</label>
                      <input
                        type="text"
                        className="form-control condor-input"
                        value={formData.rutEmpresa}
                        onChange={(e) => setFormData({ ...formData, rutEmpresa: e.target.value })}
                        required
                        placeholder="Ej: 76.890.123-4"
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label text-light small fw-semibold">Teléfono de Contacto *</label>
                      <input
                        type="text"
                        className="form-control condor-input"
                        value={formData.telefono}
                        onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                        required
                        placeholder="+56 9 1234 5678"
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label text-light small fw-semibold">Correo Electrónico Corporativo *</label>
                      <input
                        type="email"
                        className="form-control condor-input"
                        value={formData.correo}
                        onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                        required
                        placeholder="ventas@proveedor.cl"
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label text-light small fw-semibold">Dirección Comercial *</label>
                      <input
                        type="text"
                        className="form-control condor-input"
                        value={formData.direccion}
                        onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
                        required
                        placeholder="Av. Las Industrias 1020, Santiago"
                      />
                    </div>
                  </div>
                </div>

                <div className="modal-footer border-secondary">
                  <button type="button" className="btn btn-outline-secondary" onClick={() => setIsModalOpen(false)}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-warning text-dark fw-bold">
                    {isEditing ? 'Guardar Cambios' : 'Registrar Proveedor'}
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

import React, { useState } from 'react';

/**
 * Módulo de Gestión de Usuarios
 * Cumple con el flujo de la Figura 10:
 * - Nuevo Usuario
 * - Mostrar Usuario / Editar Usuario
 * - Historial de Compras
 */
export default function AdminUsers({
  users = [],
  orders = [],
  onAddUser,
  onUpdateUser
}) {
  const [selectedUserHistory, setSelectedUserHistory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    run: '',
    nombre: '',
    apellidos: '',
    email: '',
    password: '',
    telefono: '+56 9 ',
    rol: 'CLIENTE',
    calle: '',
    comuna: 'Santiago Centro',
    region: 'Región Metropolitana de Santiago'
  });

  const [formError, setFormError] = useState('');

  const openCreateModal = () => {
    setIsEditing(false);
    setEditingId(null);
    setFormData({
      run: '',
      nombre: '',
      apellidos: '',
      email: '',
      password: '',
      telefono: '+56 9 ',
      rol: 'CLIENTE',
      calle: '',
      comuna: 'Santiago Centro',
      region: 'Región Metropolitana de Santiago'
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (user) => {
    setIsEditing(true);
    setEditingId(user.id);
    setFormData({
      run: user.run || '',
      nombre: user.nombre || '',
      apellidos: user.apellidos || '',
      email: user.email || '',
      password: '',
      telefono: user.telefono || '',
      rol: user.rol || 'CLIENTE',
      calle: user.direccion?.calle || '',
      comuna: user.direccion?.comuna || 'Santiago Centro',
      region: user.direccion?.region || 'Región Metropolitana de Santiago'
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!formData.run.trim() || !formData.nombre.trim() || !formData.apellidos.trim() || !formData.email.trim()) {
      setFormError('RUN, nombre, apellidos y correo son obligatorios.');
      return;
    }
    if (!isEditing && !formData.password.trim()) {
      setFormError('La contraseña inicial es obligatoria para crear una cuenta.');
      return;
    }

    setIsSubmitting(true);
    try {
      const userData = {
        ...formData,
        direccion: {
          calle: formData.calle,
          comuna: formData.comuna,
          region: formData.region
        }
      };
      const saved = isEditing
        ? await onUpdateUser(editingId, userData)
        : await onAddUser(userData);
      if (!saved) {
        setFormError('No se pudo guardar el usuario. Revisa la conexión con el backend.');
        return;
      }
      setIsModalOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const openHistoryModal = (user) => {
    // Buscar órdenes asociadas a este usuario (por ID o email)
    const userOrders = orders.filter(
      o => o.clienteId === user.id || o.cliente?.email === user.email
    );
    setSelectedUserHistory({ user, orders: userOrders });
  };

  return (
    <div className="container-fluid py-4 px-3 px-lg-4" data-testid="admin-users-view">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h3 className="text-light fw-bold mb-0">
            <i className="bi bi-people text-warning me-2"></i> Gestión de Usuarios
          </h3>
          <small className="text-secondary">Administra roles, cuentas de clientes y consulta su historial de compras</small>
        </div>
        <button
          className="btn btn-condor-gold btn-sm d-flex align-items-center gap-1 shadow"
          onClick={openCreateModal}
          data-testid="btn-create-user"
        >
          <i className="bi bi-person-plus-fill"></i>
          <span>Nuevo Usuario</span>
        </button>
      </div>

      {/* Tabla de Usuarios */}
      <div className="condor-card p-3 shadow">
        <div className="table-responsive">
          <table className="table condor-table align-middle" data-testid="admin-users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre Completo</th>
                <th>Correo Electrónico</th>
                <th>Teléfono</th>
                <th className="text-center">Rol</th>
                <th>Fecha Registro</th>
                <th className="text-center" style={{ width: '220px' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="text-secondary small">{u.id}</td>
                  <td className="fw-bold text-light">{u.nombre} {u.apellidos}</td>
                  <td className="text-secondary">{u.email}</td>
                  <td className="text-secondary small">{u.telefono || '—'}</td>
                  <td className="text-center">
                    <span className={`badge ${u.rol === 'ADMIN' ? 'bg-warning text-dark' : 'bg-info text-dark'}`}>
                      {u.rol === 'ADMIN' ? 'Administrador' : u.rol === 'VENDEDOR' ? 'Vendedor' : 'Cliente'}
                    </span>
                  </td>
                  <td className="text-secondary small">{u.fechaRegistro}</td>
                  <td className="text-center">
                    <div className="btn-group btn-group-sm">
                      <button
                        className="btn btn-outline-warning"
                        title="Editar Usuario"
                        onClick={() => openEditModal(u)}
                        data-testid={`btn-edit-user-${u.id}`}
                      >
                        <i className="bi bi-pencil-square me-1"></i> Editar
                      </button>
                      <button
                        className="btn btn-outline-info"
                        title="Ver Historial de Compras"
                        onClick={() => openHistoryModal(u)}
                        data-testid={`btn-history-user-${u.id}`}
                      >
                        <i className="bi bi-clock-history me-1"></i> Historial
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Historial de Compras (Figura 10) */}
      {selectedUserHistory && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1055 }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content condor-card border-info text-light">
              <div className="modal-header border-secondary">
                <h5 className="modal-title text-info fw-bold">
                  <i className="bi bi-bag-check me-2"></i> Historial de Compras: {selectedUserHistory.user.nombre} {selectedUserHistory.user.apellidos}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setSelectedUserHistory(null)}
                ></button>
              </div>

              <div className="modal-body">
                <p className="text-secondary small mb-3">
                  Correo registrado: <strong className="text-light">{selectedUserHistory.user.email}</strong>
                </p>

                {selectedUserHistory.orders.length === 0 ? (
                  <div className="text-center py-4 text-secondary">
                    <i className="bi bi-inbox fs-1 d-block mb-2"></i>
                    Este usuario aún no registra compras en la plataforma.
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table condor-table align-middle">
                      <thead>
                        <tr>
                          <th>Nro Orden</th>
                          <th>Fecha</th>
                          <th>Productos</th>
                          <th className="text-end">Monto Total</th>
                          <th className="text-center">Estado</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedUserHistory.orders.map((ord) => (
                          <tr key={ord.id}>
                            <td className="fw-bold text-warning">#{ord.id}</td>
                            <td className="text-secondary small">{ord.fecha}</td>
                            <td>
                              <ul className="list-unstyled mb-0 small">
                                {ord.items?.map((it, i) => (
                                  <li key={i}>
                                    • {it.cantidad}x {it.nombre}
                                  </li>
                                ))}
                              </ul>
                            </td>
                            <td className="text-end fw-bold text-success">
                              ${(ord.total || 0).toLocaleString('es-CL')}
                            </td>
                            <td className="text-center">
                              <span className="badge bg-secondary">{ord.estado}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="modal-footer border-secondary">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setSelectedUserHistory(null)}
                >
                  Cerrar Historial
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Crear / Editar Usuario */}
      {isModalOpen && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1055 }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content condor-card border-warning text-light">
              <div className="modal-header border-secondary">
                <h5 className="modal-title text-warning fw-bold">
                  {isEditing ? `Editar Usuario #${editingId}` : 'Nuevo Usuario'}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setIsModalOpen(false)}
                ></button>
              </div>

              <form onSubmit={handleFormSubmit}>
                <div className="modal-body">
                  {formError && (
                    <div className="alert alert-danger mb-3">{formError}</div>
                  )}

                  <div className="row g-2">
                    <div className="col-6">
                      <label className="form-label text-light small fw-semibold">RUN*</label>
                      <input
                        type="text"
                        className="form-control condor-input"
                        value={formData.run}
                        onChange={(e) => setFormData({ ...formData, run: e.target.value })}
                        required
                      />
                    </div>
                    <div className="col-6">
                      <label className="form-label text-light small fw-semibold">Nombre*</label>
                      <input
                        type="text"
                        className="form-control condor-input"
                        value={formData.nombre}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        required
                      />
                    </div>
                    <div className="col-6">
                      <label className="form-label text-light small fw-semibold">Apellidos*</label>
                      <input
                        type="text"
                        className="form-control condor-input"
                        value={formData.apellidos}
                        onChange={(e) => setFormData({ ...formData, apellidos: e.target.value })}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label text-light small fw-semibold">Correo Electrónico*</label>
                      <input
                        type="email"
                        className="form-control condor-input"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    {!isEditing && (
                      <div className="col-12">
                        <label className="form-label text-light small fw-semibold">Contraseña inicial*</label>
                        <input
                          type="password"
                          className="form-control condor-input"
                          value={formData.password}
                          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                          autoComplete="new-password"
                          required
                        />
                      </div>
                    )}
                    <div className="col-6">
                      <label className="form-label text-light small fw-semibold">Teléfono</label>
                      <input
                        type="tel"
                        className="form-control condor-input"
                        value={formData.telefono}
                        onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      />
                    </div>
                    <div className="col-6">
                      <label className="form-label text-light small fw-semibold">Rol en el Sistema</label>
                      <select
                        className="form-select condor-input"
                        value={formData.rol}
                        onChange={(e) => setFormData({ ...formData, rol: e.target.value })}
                      >
                        <option value="CLIENTE">Cliente</option>
                        <option value="VENDEDOR">Vendedor</option>
                        <option value="ADMIN">Administrador</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label text-light small fw-semibold">Dirección</label>
                      <input
                        type="text"
                        className="form-control condor-input"
                        value={formData.calle}
                        onChange={(e) => setFormData({ ...formData, calle: e.target.value })}
                        placeholder="Calle y número"
                      />
                    </div>
                  </div>
                </div>

                <div className="modal-footer border-secondary">
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setIsModalOpen(false)}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="btn btn-condor-primary fw-bold"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Guardando...' : (isEditing ? 'Guardar Cambios' : 'Registrar')}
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

import React, { useState } from 'react';

/**
 * Módulo de Gestión de Notificaciones (Microservicio Notificaciones :8089)
 * Permite enviar alertas en tiempo real a los clientes (vía Email / Push / SMS)
 * sobre el estado de sus pedidos gastronómicos o promociones de la tienda.
 */
export default function AdminNotifications({
  notifications = [],
  orders = [],
  onSendNotification
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    pedidoId: orders[0]?.id || '',
    usuarioEmail: orders[0]?.cliente?.email || '',
    mensaje: ''
  });

  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const quickTemplates = [
    {
      title: '👨‍🍳 En Preparación',
      text: 'Tu pedido está siendo preparado con ingredientes frescos en nuestra cocina.'
    },
    {
      title: '🛵 En Reparto / Despacho',
      text: '¡Tu pedido va en camino a tu domicilio! El repartidor llegará en los próximos minutos.'
    },
    {
      title: '✅ Entrega Exitosa',
      text: 'Tu pedido ha sido entregado exitosamente. ¡Gracias por preferir Cóndor Food!'
    },
    {
      title: '🎁 Cupón de Descuento',
      text: 'Aprovecha un 20% de descuento en tu próxima compra con el código CONDOR20.'
    }
  ];

  const filteredNotifications = notifications.filter(n => {
    const matchesSearch =
      (n.usuarioEmail && n.usuarioEmail.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (n.mensaje && n.mensaje.toLowerCase().includes(searchTerm.toLowerCase())) ||
      String(n.pedidoId).includes(searchTerm);
    return matchesSearch;
  });

  const openModal = () => {
    setFormData({
      pedidoId: orders[0]?.id || '20240705',
      usuarioEmail: orders[0]?.cliente?.email || 'cliente@condorfood.cl',
      mensaje: ''
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const handleSelectTemplate = (text) => {
    setFormData(prev => ({ ...prev, mensaje: text }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!formData.usuarioEmail.trim()) {
      setFormError('El correo del destinatario es obligatorio.');
      return;
    }
    if (!formData.mensaje.trim()) {
      setFormError('El mensaje de la notificación no puede estar vacío.');
      return;
    }

    onSendNotification(formData);
    setIsModalOpen(false);
    setSuccessMessage('Notificación enviada exitosamente al cliente.');
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  return (
    <div className="container-fluid py-4 px-3 px-lg-4" data-testid="admin-notifications-view">
      {/* Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <div className="d-flex align-items-center gap-2">
            <h3 className="text-light fw-bold mb-0">
              <i className="bi bi-bell text-warning me-2"></i> Centro de Notificaciones y Alertas
            </h3>
            <span className="badge bg-warning text-dark fw-bold">Microservicio Notificaciones :8089</span>
          </div>
          <small className="text-secondary">
            Envío de alertas transaccionales por email y avisos push para el seguimiento de compras
          </small>
        </div>

        <button
          className="btn btn-warning text-dark fw-bold btn-sm d-flex align-items-center gap-1 shadow"
          onClick={openModal}
        >
          <i className="bi bi-send-fill"></i>
          <span>Enviar Notificación</span>
        </button>
      </div>

      {successMessage && (
        <div className="alert alert-success py-2 small mb-4 shadow d-flex align-items-center gap-2">
          <i className="bi bi-check-circle-fill"></i>
          <span>{successMessage}</span>
        </div>
      )}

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
                placeholder="Buscar por correo de cliente, N° pedido o mensaje..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-7 text-md-end text-secondary small">
            Total Notificaciones Enviadas: <strong className="text-light">{notifications.length}</strong>
          </div>
        </div>
      </div>

      {/* Tabla de Notificaciones */}
      <div className="condor-card p-0 shadow overflow-hidden">
        <div className="table-responsive">
          <table className="table table-dark table-hover align-middle mb-0">
            <thead className="table-secondary text-dark text-uppercase small">
              <tr>
                <th style={{ width: '60px' }}>ID</th>
                <th>N° Pedido</th>
                <th>Destinatario (Email)</th>
                <th>Mensaje Notificado</th>
                <th>Fecha y Hora de Envío</th>
                <th className="text-center">Canal</th>
              </tr>
            </thead>
            <tbody>
              {filteredNotifications.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-5 text-secondary">
                    <i className="bi bi-bell-slash fs-1 d-block mb-2"></i>
                    No se han registrado notificaciones enviadas
                  </td>
                </tr>
              ) : (
                filteredNotifications.map(n => (
                  <tr key={n.id}>
                    <td className="fw-bold text-light">#{n.id}</td>
                    <td>
                      {n.pedidoId ? (
                        <span className="badge bg-secondary">Orden #{n.pedidoId}</span>
                      ) : (
                        <span className="text-secondary small">General</span>
                      )}
                    </td>
                    <td>
                      <span className="text-info fw-semibold">
                        <i className="bi bi-envelope me-1"></i>
                        {n.usuarioEmail}
                      </span>
                    </td>
                    <td>
                      <p className="mb-0 text-light small text-truncate" style={{ maxWidth: '380px' }} title={n.mensaje}>
                        {n.mensaje}
                      </p>
                    </td>
                    <td>
                      <small className="text-secondary">{n.fechaEnvio || 'Reciente'}</small>
                    </td>
                    <td className="text-center">
                      <span className="badge bg-primary">Email / Push</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Redactar Notificación */}
      {isModalOpen && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1055 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content condor-card border-warning text-light shadow-lg">
              <div className="modal-header border-secondary">
                <h5 className="modal-title text-warning fw-bold">
                  <i className="bi bi-send me-2"></i>Enviar Notificación a Cliente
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

                  {/* Plantillas rápidas */}
                  <div className="mb-3">
                    <label className="form-label text-secondary small fw-semibold">Plantillas Rápidas:</label>
                    <div className="d-flex flex-wrap gap-1">
                      {quickTemplates.map((t, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className="btn btn-outline-secondary btn-sm small py-0 px-2"
                          onClick={() => handleSelectTemplate(t.text)}
                        >
                          {t.title}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label text-light small fw-semibold">N° de Pedido Asociado</label>
                      <input
                        type="number"
                        className="form-control condor-input"
                        value={formData.pedidoId}
                        onChange={(e) => setFormData({ ...formData, pedidoId: e.target.value })}
                        placeholder="Ej: 20240705"
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label className="form-label text-light small fw-semibold">Correo del Cliente *</label>
                      <input
                        type="email"
                        className="form-control condor-input"
                        value={formData.usuarioEmail}
                        onChange={(e) => setFormData({ ...formData, usuarioEmail: e.target.value })}
                        required
                        placeholder="cliente@correo.cl"
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label text-light small fw-semibold">Contenido del Mensaje *</label>
                      <textarea
                        className="form-control condor-input"
                        rows="3"
                        value={formData.mensaje}
                        onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                        required
                        placeholder="Redacta el mensaje o selecciona una plantilla rápida..."
                      ></textarea>
                    </div>
                  </div>
                </div>

                <div className="modal-footer border-secondary">
                  <button type="button" className="btn btn-outline-secondary" onClick={() => setIsModalOpen(false)}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-warning text-dark fw-bold">
                    <i className="bi bi-send me-1"></i>Enviar Ahora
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

import React, { useState } from 'react';

/**
 * Módulo de Perfil del Administrador
 * Cumple con el nodo "PERFIL" del diagrama de navegación de la Figura 10.
 */
export default function AdminProfile({ currentUser, onUpdateProfile, onBackToDashboard }) {
  const [nombre, setNombre] = useState(currentUser?.nombre || 'Administrador');
  const [apellidos, setApellidos] = useState(currentUser?.apellidos || 'Cóndor Food');
  const [email, setEmail] = useState(currentUser?.email || 'admin@condorfood.cl');
  const [telefono, setTelefono] = useState(currentUser?.telefono || '+56 9 9988 7766');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSavedSuccess(false);
    setIsSubmitting(true);
    try {
      const saved = await onUpdateProfile({
        nombre,
        apellidos,
        email,
        telefono
      });
      if (!saved) {
        setErrorMessage('No se pudo actualizar el perfil en el backend.');
        return;
      }
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container-fluid py-4 px-3 px-lg-4" data-testid="admin-profile-view">
      <div className="mb-4">
        <button className="btn btn-outline-secondary btn-sm mb-2 text-light" onClick={onBackToDashboard}>
          <i className="bi bi-arrow-left me-1"></i> Volver al Dashboard
        </button>
        <h3 className="text-light fw-bold mb-0">
          <i className="bi bi-person-gear text-warning me-2"></i> Perfil y Configuración del Administrador
        </h3>
        <small className="text-secondary">Actualiza tus credenciales de acceso y datos de contacto oficiales</small>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <div className="condor-card p-4 shadow">
            {savedSuccess && (
              <div className="alert alert-success d-flex align-items-center mb-4">
                <i className="bi bi-check-circle-fill me-2 fs-5"></i>
                <div>¡Perfil actualizado con éxito!</div>
              </div>
            )}
            {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label className="form-label text-light small fw-semibold">Nombre</label>
                  <input
                    type="text"
                    className="form-control condor-input"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label text-light small fw-semibold">Apellidos</label>
                  <input
                    type="text"
                    className="form-control condor-input"
                    value={apellidos}
                    onChange={(e) => setApellidos(e.target.value)}
                    required
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label text-light small fw-semibold">Correo de Acceso</label>
                  <input
                    type="email"
                    className="form-control condor-input"
                    value={email}
                    readOnly
                    required
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label text-light small fw-semibold">Teléfono</label>
                  <input
                    type="tel"
                    className="form-control condor-input"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label text-light small fw-semibold">Credenciales</label>
                  <input
                    type="text"
                    className="form-control condor-input"
                    value="Gestionadas por el servicio de autenticación"
                    disabled
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label className="form-label text-light small fw-semibold">Rol Asignado</label>
                  <input
                    type="text"
                    className="form-control condor-input"
                    value="Administrador del Sistema (Full Access)"
                    disabled
                  />
                </div>
                <div className="col-12 text-end pt-3">
                  <button type="submit" className="btn btn-condor-primary fw-bold" disabled={isSubmitting}>
                    <i className="bi bi-save me-1"></i> {isSubmitting ? 'Guardando...' : 'Guardar Cambios en Perfil'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="condor-card p-4 text-center shadow">
            <div
              className="rounded-circle bg-warning text-dark d-inline-flex align-items-center justify-content-center mb-3 fw-bold"
              style={{ width: '80px', height: '80px', fontSize: '32px' }}
            >
              {nombre.charAt(0)}{apellidos.charAt(0)}
            </div>
            <h5 className="text-light fw-bold mb-1">{nombre} {apellidos}</h5>
            <span className="badge bg-warning text-dark mb-3">Super Administrador</span>
            <p className="text-secondary small">
              Tienes permisos globales para gestionar compras, emitir boletas, crear nuevos productos y administrar usuarios en Cóndor Food.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';

/**
 * Vista de Registro de Nuevo Usuario
 * Formulario con validaciones y campos organizados.
 */
export default function RegisterPage({ onRegisterSuccess, onNavigateToLogin }) {
  const [formData, setFormData] = useState({
    run: '',
    nombre: '',
    apellidos: '',
    email: '',
    password: '',
    confirmPassword: '',
    telefono: '+56 9 ',
    calle: '',
    departamento: '',
    region: 'Región Metropolitana de Santiago',
    comuna: 'Santiago Centro'
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.run.trim() || !formData.nombre.trim() || !formData.apellidos.trim() || !formData.email.trim() || !formData.password.trim()) {
      setErrorMessage('Completa todos los campos obligatorios (*).');
      return;
    }
    if (formData.password.length < 6) {
      setErrorMessage('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setErrorMessage('Las contraseñas no coinciden.');
      return;
    }

    setLoading(true);
    try {
      if (onRegisterSuccess) await onRegisterSuccess(formData);
    } catch (err) {
      setErrorMessage(err.message || 'Error al registrar el usuario.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4" data-testid="register-page">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-7">

          <div className="condor-card shadow-lg p-4 p-md-5" style={{ backgroundColor: '#0a1338', border: '1.5px solid #d4af37', borderRadius: '14px' }}>
            <div>

              {/* Logo y Encabezado */}
              <div className="text-center mb-4">
                <img
                  src="/condor-logo.svg"
                  alt="Cóndor Food Logo"
                  className="mb-3 img-fluid"
                  style={{ maxHeight: '70px', filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.6))' }}
                />
                <h4 className="card-title text-center fw-bold mb-1 text-white">
                  👤 Crear Cuenta
                </h4>
                <p className="text-center text-secondary small mb-3">
                  Regístrate para hacer pedidos y acceder a promociones en Cóndor Food
                </p>
              </div>

              {/* Error */}
              {errorMessage && (
                <div className="alert alert-danger py-2 small" role="alert" data-testid="register-error-alert">
                  <i className="bi bi-exclamation-triangle me-1"></i>
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} data-testid="register-form">
                <div className="row g-3">

                  {/* -- Datos personales -- */}
                  <div className="col-12">
                    <h6 className="fw-bold border-bottom pb-1" style={{ color: '#e74c3c' }}>
                      Datos Personales
                    </h6>
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label small fw-semibold">RUN *</label>
                    <input
                      type="text"
                      name="run"
                      className="form-control"
                      value={formData.run}
                      onChange={handleChange}
                      placeholder="Ej: 12.345.678-9"
                      required
                      data-testid="register-input-run"
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label small fw-semibold">Nombre *</label>
                    <input
                      type="text"
                      name="nombre"
                      className="form-control"
                      value={formData.nombre}
                      onChange={handleChange}
                      placeholder="Ej: Pedro"
                      required
                      data-testid="register-input-nombre"
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label small fw-semibold">Apellidos *</label>
                    <input
                      type="text"
                      name="apellidos"
                      className="form-control"
                      value={formData.apellidos}
                      onChange={handleChange}
                      placeholder="Ej: Becker Hacker"
                      required
                      data-testid="register-input-apellidos"
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label small fw-semibold">Correo Electrónico *</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="correo@ejemplo.com"
                      required
                      data-testid="register-input-email"
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label small fw-semibold">Teléfono</label>
                    <input
                      type="tel"
                      name="telefono"
                      className="form-control"
                      value={formData.telefono}
                      onChange={handleChange}
                      placeholder="+56 9 1234 5678"
                      data-testid="register-input-telefono"
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label small fw-semibold">Contraseña * (mín. 6 car.)</label>
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Mínimo 6 caracteres"
                      required
                      data-testid="register-input-password"
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label small fw-semibold">Confirmar Contraseña *</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      className="form-control"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Repite la contraseña"
                      required
                      data-testid="register-input-confirm"
                    />
                  </div>

                  {/* -- Dirección -- */}
                  <div className="col-12 mt-2">
                    <h6 className="fw-bold border-bottom pb-1" style={{ color: '#e74c3c' }}>
                      Dirección de Entrega
                    </h6>
                  </div>

                  <div className="col-12 col-md-8">
                    <label className="form-label small fw-semibold">Calle y Número</label>
                    <input
                      type="text"
                      name="calle"
                      className="form-control"
                      value={formData.calle}
                      onChange={handleChange}
                      placeholder="Ej: Los Crisantemos 450"
                    />
                  </div>

                  <div className="col-12 col-md-4">
                    <label className="form-label small fw-semibold">Depto / Casa</label>
                    <input
                      type="text"
                      name="departamento"
                      className="form-control"
                      value={formData.departamento}
                      onChange={handleChange}
                      placeholder="Depto 603"
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label small fw-semibold">Región</label>
                    <select name="region" className="form-select" value={formData.region} onChange={handleChange}>
                      <option>Región Metropolitana de Santiago</option>
                      <option>Región de Valparaíso</option>
                      <option>Región del Biobío</option>
                    </select>
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label small fw-semibold">Comuna</label>
                    <select name="comuna" className="form-select" value={formData.comuna} onChange={handleChange}>
                      <option>Santiago Centro</option>
                      <option>Cerrillos</option>
                      <option>Providencia</option>
                      <option>Las Condes</option>
                      <option>Maipú</option>
                    </select>
                  </div>

                  {/* Botón */}
                  <div className="col-12 d-grid mt-2">
                    <button
                      type="submit"
                      className="btn btn-condor-primary"
                      disabled={loading}
                      data-testid="register-submit-btn"
                    >
                      {loading ? 'Registrando...' : '✅ Crear mi Cuenta'}
                    </button>
                  </div>

                </div>
              </form>

              <p className="text-center mt-3 small mb-0">
                ¿Ya tienes cuenta?{' '}
                <button
                  type="button"
                  className="btn btn-link p-0 small"
                  onClick={onNavigateToLogin}
                >
                  Inicia sesión aquí
                </button>
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

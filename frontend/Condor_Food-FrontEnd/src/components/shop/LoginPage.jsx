import React, { useState } from 'react';

/**
 * Vista de Inicio de Sesión (Evaluación Parcial 3)
 * Integrado con autenticación Spring Boot REST API y JWT.
 * Incluye accesos de prueba para los 3 roles de la evaluación: ADMIN, VENDEDOR y CLIENTE.
 */
export default function LoginPage({ onLoginSuccess, onNavigateToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Por favor ingresa tu correo y contraseña.');
      return;
    }

    setLoading(true);
    try {
      if (onLoginSuccess) {
        await onLoginSuccess(email, password);
      }
    } catch (err) {
      setErrorMessage(err.message || 'Error al iniciar sesión. Verifica tus credenciales.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (quickEmail, quickPass) => {
    setEmail(quickEmail);
    setPassword(quickPass);
    setLoading(true);
    try {
      if (onLoginSuccess) {
        await onLoginSuccess(quickEmail, quickPass);
      }
    } catch (err) {
      setErrorMessage(err.message || 'Error al iniciar sesión con acceso rápido.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5" data-testid="login-page">
      <div className="row justify-content-center">
        <div className="col-12 col-md-7 col-lg-5">

          <div className="condor-card shadow-lg p-4 p-md-5" style={{ backgroundColor: '#0a1338', border: '1.5px solid #d4af37', borderRadius: '14px' }}>
            <div>

              {/* Logo y Encabezado */}
              <div className="text-center mb-4">
                <img
                  src="/condor-logo.svg"
                  alt="Cóndor Food Logo"
                  className="mb-3 img-fluid"
                  style={{ maxHeight: '72px', filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.6))' }}
                />
                <div className="d-block mb-2">
                  <span className="badge bg-danger text-white border border-warning px-3 py-1 rounded-pill fw-semibold" style={{ fontSize: '0.75rem' }}>
                    🔐 Autenticación JWT — Spring Boot
                  </span>
                </div>
                <h4 className="card-title fw-bold text-white mb-1">
                  Iniciar Sesión
                </h4>
                <p className="text-secondary small">Accede a tu cuenta de Cóndor Food según tu rol</p>
              </div>

              {/* Error */}
              {errorMessage && (
                <div className="alert alert-danger py-2 small" role="alert" data-testid="login-error-alert">
                  <i className="bi bi-exclamation-triangle me-1"></i>
                  {errorMessage}
                </div>
              )}

              {/* Formulario */}
              <form onSubmit={handleSubmit} data-testid="login-form">
                <div className="mb-3">
                  <label className="form-label fw-semibold small">Correo Electrónico / Username</label>
                  <input
                    type="text"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@condorfood.cl / vendedor@condorfood.cl"
                    required
                    data-testid="login-input-email"
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold small">Contraseña</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Ingresa tu contraseña"
                    required
                    data-testid="login-input-password"
                  />
                </div>

                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-danger fw-bold py-2"
                    disabled={loading}
                    data-testid="login-submit-btn"
                  >
                    {loading ? (
                      <span><span className="spinner-border spinner-border-sm me-2"></span>Conectando a API...</span>
                    ) : 'Iniciar Sesión'}
                  </button>
                </div>
              </form>

              {/* Accesos rápidos de prueba para la evaluación */}
              <hr className="my-4" />
              <div className="text-center mb-3">
                <span className="badge bg-light text-secondary border px-3 py-1 small">
                  ⚡ Accesos Rápidos de Prueba (Rúbrica Evaluación 3)
                </span>
              </div>

              <div className="d-grid gap-2">
                <button
                  type="button"
                  className="btn btn-outline-warning text-dark btn-sm text-start py-2 px-3 fw-semibold d-flex justify-content-between align-items-center"
                  onClick={() => handleQuickLogin('admin@condorfood.cl', 'admin123')}
                >
                  <span>🛡️ <strong>Administrador</strong> (Acceso Total)</span>
                  <span className="badge bg-warning text-dark">Rol: ADMIN</span>
                </button>

                <button
                  type="button"
                  className="btn btn-outline-info text-dark btn-sm text-start py-2 px-3 fw-semibold d-flex justify-content-between align-items-center"
                  onClick={() => handleQuickLogin('vendedor@condorfood.cl', 'vendedor123')}
                >
                  <span>🏪 <strong>Vendedor</strong> (Solo Productos y Órdenes)</span>
                  <span className="badge bg-info text-dark">Rol: VENDEDOR</span>
                </button>

                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm text-start py-2 px-3 fw-semibold d-flex justify-content-between align-items-center"
                  onClick={() => handleQuickLogin('cliente@condorfood.cl', 'cliente123')}
                >
                  <span>👤 <strong>Cliente</strong> (Solo Tienda Pública)</span>
                  <span className="badge bg-secondary text-light">Rol: CLIENTE</span>
                </button>
              </div>

              {/* Ir a registro */}
              <p className="text-center mt-4 small mb-0">
                ¿No tienes cuenta?{' '}
                <button
                  type="button"
                  className="btn btn-link p-0 small text-danger fw-semibold"
                  onClick={onNavigateToRegister}
                >
                  Regístrate aquí
                </button>
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

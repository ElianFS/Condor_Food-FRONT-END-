import React, { useState } from 'react';

/**
 * Vista de Contacto
 * Maneja estado controlado de formulario y validación en tiempo real.
 * Diseñado para ser probado unitariamente en Jasmine (cambios de estado ante entradas de texto).
 */
export default function ContactPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    asunto: 'consulta',
    mensaje: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.nombre.trim() || !formData.email.trim() || !formData.mensaje.trim()) {
      setErrorMessage('Por favor completa todos los campos requeridos (*).');
      return;
    }

    // Validación básica de email
    if (!formData.email.includes('@')) {
      setErrorMessage('Por favor ingresa un correo electrónico válido.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      nombre: '',
      email: '',
      telefono: '',
      asunto: 'consulta',
      mensaje: ''
    });
    setSubmitted(false);
    setErrorMessage('');
  };

  return (
    <div className="container py-4" data-testid="contact-page">
      <div className="text-center mb-5">
        <span className="badge bg-warning text-dark text-uppercase px-3 py-1 fw-bold mb-2">
          Estamos para ayudarte
        </span>
        <h2 className="text-light fw-bold">Ponte en Contacto con Cóndor Food</h2>
        <p className="text-secondary max-w-700 mx-auto">
          ¿Tienes consultas sobre tu pedido, sugerencias o deseas trabajar con nosotros?
          Envíanos un mensaje y te responderemos a la brevedad.
        </p>
      </div>

      <div className="row g-4 justify-content-center">
        {/* Formulario de Contacto */}
        <div className="col-12 col-lg-7">
          <div className="condor-card p-4 p-md-5 shadow">
            {submitted ? (
              <div className="text-center py-5" data-testid="contact-success-alert">
                <i className="bi bi-envelope-check-fill text-success display-3 mb-3 d-block"></i>
                <h4 className="text-light fw-bold">¡Mensaje Enviado con Éxito!</h4>
                <p className="text-secondary mb-4">
                  Gracias por escribirnos, <strong>{formData.nombre}</strong>. Hemos recibido tu mensaje y nos pondremos en contacto contigo al correo <strong>{formData.email}</strong>.
                </p>
                <button
                  type="button"
                  className="btn btn-condor-primary btn-sm px-4"
                  onClick={handleReset}
                  data-testid="btn-new-contact-message"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} data-testid="contact-form">
                {errorMessage && (
                  <div className="alert alert-danger d-flex align-items-center mb-4" role="alert" data-testid="contact-error-alert">
                    <i className="bi bi-exclamation-triangle-fill me-2 fs-5"></i>
                    <div>{errorMessage}</div>
                  </div>
                )}

                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label className="form-label text-light small fw-semibold">Nombre Completo*</label>
                    <input
                      type="text"
                      className="form-control condor-input"
                      name="nombre"
                      value={formData.nombre}
                      onChange={handleChange}
                      placeholder="Ej: Juan Pérez"
                      required
                      data-testid="input-contact-nombre"
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label text-light small fw-semibold">Correo Electrónico*</label>
                    <input
                      type="email"
                      className="form-control condor-input"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Ej: juan.perez@correo.cl"
                      required
                      data-testid="input-contact-email"
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label text-light small fw-semibold">Teléfono de Contacto</label>
                    <input
                      type="tel"
                      className="form-control condor-input"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      placeholder="Ej: +56 9 8765 4321"
                      data-testid="input-contact-telefono"
                    />
                  </div>

                  <div className="col-12 col-md-6">
                    <label className="form-label text-light small fw-semibold">Motivo del Contacto</label>
                    <select
                      className="form-select condor-input"
                      name="asunto"
                      value={formData.asunto}
                      onChange={handleChange}
                      data-testid="select-contact-asunto"
                    >
                      <option value="consulta">Consulta General</option>
                      <option value="pedido">Estado de mi Pedido</option>
                      <option value="sugerencia">Felicitaciones o Sugerencia</option>
                      <option value="trabajo">Trabaja con Nosotros</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label text-light small fw-semibold">Mensaje*</label>
                    <textarea
                      className="form-control condor-input"
                      name="mensaje"
                      rows="4"
                      value={formData.mensaje}
                      onChange={handleChange}
                      placeholder="Escribe aquí tu consulta o comentario detallado..."
                      required
                      data-testid="textarea-contact-mensaje"
                    ></textarea>
                  </div>

                  <div className="col-12 text-end mt-4">
                    <button
                      type="submit"
                      className="btn btn-condor-gold px-4 fw-bold"
                      data-testid="btn-submit-contact"
                    >
                      <i className="bi bi-send-fill me-2"></i> Enviar Mensaje
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Información Lateral */}
        <div className="col-12 col-lg-4">
          <div className="condor-card p-4 h-100 shadow d-flex flex-column gap-4">
            <div>
              <h5 className="text-warning fw-bold mb-3">Canales Directos</h5>
              <p className="text-secondary small mb-3">
                ¿Necesitas soporte inmediato sobre un pedido en curso?
              </p>
              <div className="d-flex flex-column gap-3">
                <div className="d-flex align-items-center gap-3">
                  <span className="p-3 bg-success rounded-circle text-light"><i className="bi bi-whatsapp fs-5"></i></span>
                  <div>
                    <span className="text-secondary small d-block">WhatsApp Cóndor:</span>
                    <strong className="text-light">+56 9 8765 4321</strong>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <span className="p-3 bg-danger rounded-circle text-light"><i className="bi bi-envelope-fill fs-5"></i></span>
                  <div>
                    <span className="text-secondary small d-block">Correo de Ayuda:</span>
                    <strong className="text-light">soporte@condorfood.cl</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-top border-secondary">
              <h6 className="text-warning fw-bold mb-2">Horarios de Cocina</h6>
              <ul className="list-unstyled small text-secondary d-flex flex-column gap-1">
                <li>Lunes a Jueves: <strong>11:30 - 23:00 hrs</strong></li>
                <li>Viernes y Sábado: <strong>11:30 - 01:00 hrs</strong></li>
                <li>Domingos y Festivos: <strong>12:00 - 22:30 hrs</strong></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

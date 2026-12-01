import React from 'react';

/**
 * Componente de Alerta Condicional
 * Demuestra renderizado condicional en React: sólo renderiza si existe 'message'.
 * Utilizado ampliamente en pruebas unitarias de Jasmine.
 */
export default function AlertMessage({
  type = 'danger',
  message = null,
  onClose = null,
  dismissible = true,
  testId = 'alert-message'
}) {
  if (!message) {
    return null; // No renderiza nada si no hay mensaje
  }

  const alertClass = {
    danger: 'alert-danger',
    success: 'alert-success',
    warning: 'alert-warning',
    info: 'alert-info'
  }[type] || 'alert-info';

  const iconClass = {
    danger: 'bi-exclamation-triangle-fill',
    success: 'bi-check-circle-fill',
    warning: 'bi-exclamation-circle-fill',
    info: 'bi-info-circle-fill'
  }[type] || 'bi-info-circle-fill';

  return (
    <div
      data-testid={testId}
      className={`alert ${alertClass} ${dismissible ? 'alert-dismissible' : ''} fade show d-flex align-items-center shadow-sm`}
      role="alert"
    >
      <i className={`bi ${iconClass} me-2 fs-5`}></i>
      <div className="flex-grow-1">{message}</div>
      {dismissible && onClose && (
        <button
          type="button"
          className="btn-close"
          aria-label="Cerrar"
          onClick={onClose}
          data-testid="alert-close-btn"
        ></button>
      )}
    </div>
  );
}

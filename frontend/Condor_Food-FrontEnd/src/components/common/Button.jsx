import React from 'react';

/**
 * Componente Reutilizable de Botón
 * Cumple con el principio de responsabilidad única (Single Responsibility)
 * Permite personalizar etiqueta, variante visual, iconos, estado deshabilitado y evento onClick.
 */
export default function Button({
  label,
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  disabled = false,
  icon = null,
  size = 'md',
  className = '',
  testId = 'custom-button'
}) {
  const getVariantClass = () => {
    switch (variant) {
      case 'primary': return 'btn-condor-primary';
      case 'gold': return 'btn-condor-gold';
      case 'outline': return 'btn-condor-outline';
      case 'danger': return 'btn btn-danger';
      case 'success': return 'btn btn-success';
      case 'secondary': return 'btn btn-secondary';
      default: return 'btn-condor-primary';
    }
  };

  const getSizeClass = () => {
    if (size === 'sm') return 'btn-sm';
    if (size === 'lg') return 'btn-lg';
    return '';
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      data-testid={testId}
      className={`btn ${getVariantClass()} ${getSizeClass()} ${className}`}
    >
      {icon && <i className={`${icon} me-1`}></i>}
      {label || children}
    </button>
  );
}

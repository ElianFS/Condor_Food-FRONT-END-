import React from 'react';

/**
 * Componente de Badge para el estado de las órdenes
 * Demuestra recepción de props y renderizado con estilo dinámico.
 */
export default function OrderStatusBadge({ status = 'Pendiente', testId = 'status-badge' }) {
  const getBadgeConfig = () => {
    switch (status) {
      case 'Entregado':
        return { bg: 'bg-success', icon: 'bi-check2-circle', label: 'Entregado' };
      case 'En Reparto':
        return { bg: 'bg-primary', icon: 'bi-bicycle', label: 'En Reparto' };
      case 'En Preparación':
        return { bg: 'bg-warning text-dark', icon: 'bi-fire', label: 'En Preparación' };
      case 'Cancelado':
        return { bg: 'bg-danger', icon: 'bi-x-circle', label: 'Cancelado' };
      case 'Pendiente':
      default:
        return { bg: 'bg-secondary', icon: 'bi-clock-history', label: 'Pendiente' };
    }
  };

  const config = getBadgeConfig();

  return (
    <span
      data-testid={testId}
      className={`badge ${config.bg} px-2 py-1 fs-6 d-inline-flex align-items-center gap-1`}
    >
      <i className={`bi ${config.icon}`}></i>
      <span>{config.label}</span>
    </span>
  );
}

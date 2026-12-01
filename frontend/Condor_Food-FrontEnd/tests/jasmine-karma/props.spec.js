import React from 'react';
import { createRoot } from 'react-dom/client';
import Button from '../../src/components/common/Button.jsx';
import OrderStatusBadge from '../../src/components/common/OrderStatusBadge.jsx';
import CategoryCard from '../../src/components/shop/CategoryCard.jsx';
import { MOCK_CATEGORIES } from './mocks.js';

describe('2. Pruebas de Propiedades (Props)', () => {
  let container = null;
  let root = null;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    if (root) {
      root.unmount();
    }
    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
    }
  });

  it('CP06: Propiedades Recibidas - Button recibe y aplica label, variant e icon correctamente', async () => {
    await new Promise((resolve) => {
      root.render(
        <Button
          label="Enviar Pedido Altiro"
          variant="gold"
          icon="bi-fire"
          size="lg"
        />
      );
      setTimeout(resolve, 50);
    });

    const btn = container.querySelector('[data-testid="custom-button"]');
    expect(btn).not.toBeNull();
    expect(btn.textContent).toContain('Enviar Pedido Altiro');
    expect(btn.classList.contains('btn-condor-gold')).toBeTrue();
    expect(btn.classList.contains('btn-lg')).toBeTrue();

    const icon = btn.querySelector('i');
    expect(icon).not.toBeNull();
    expect(icon.classList.contains('bi-fire')).toBeTrue();
  });

  it('CP07: Propiedades Recibidas - Button desactiva la interacción cuando disabled = true', async () => {
    await new Promise((resolve) => {
      root.render(
        <Button
          label="Botón Deshabilitado"
          disabled={true}
        />
      );
      setTimeout(resolve, 50);
    });

    const btn = container.querySelector('[data-testid="custom-button"]');
    expect(btn.disabled).toBeTrue();
  });

  it('CP08: Propiedades Recibidas - OrderStatusBadge renderiza la clase CSS y texto según la prop status', async () => {
    // 1. Estado Entregado
    await new Promise((resolve) => {
      root.render(<OrderStatusBadge status="Entregado" />);
      setTimeout(resolve, 50);
    });
    let badge = container.querySelector('[data-testid="status-badge"]');
    expect(badge.textContent).toContain('Entregado');
    expect(badge.classList.contains('bg-success')).toBeTrue();

    // 2. Estado En Reparto
    await new Promise((resolve) => {
      root.render(<OrderStatusBadge status="En Reparto" />);
      setTimeout(resolve, 50);
    });
    badge = container.querySelector('[data-testid="status-badge"]');
    expect(badge.textContent).toContain('En Reparto');
    expect(badge.classList.contains('bg-primary')).toBeTrue();

    // 3. Estado Cancelado
    await new Promise((resolve) => {
      root.render(<OrderStatusBadge status="Cancelado" />);
      setTimeout(resolve, 50);
    });
    badge = container.querySelector('[data-testid="status-badge"]');
    expect(badge.textContent).toContain('Cancelado');
    expect(badge.classList.contains('bg-danger')).toBeTrue();
  });

  it('CP09: Propiedades Recibidas - CategoryCard recibe y renderiza los datos de la categoría', async () => {
    const cat = MOCK_CATEGORIES[0]; // Hamburguesas
    await new Promise((resolve) => {
      root.render(<CategoryCard category={cat} isSelected={false} />);
      setTimeout(resolve, 50);
    });

    const card = container.querySelector('[data-testid="category-card"]');
    expect(card).not.toBeNull();
    expect(card.textContent).toContain('Hamburguesas');
    expect(card.textContent).toContain('Hamburguesas artesanales');
    const icon = card.querySelector('i');
    expect(icon.classList.contains('bi-egg-fried')).toBeTrue();
  });
});

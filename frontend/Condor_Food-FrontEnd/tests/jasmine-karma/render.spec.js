import React from 'react';
import { createRoot } from 'react-dom/client';
import ProductList from '../../src/components/shop/ProductList.jsx';
import AlertMessage from '../../src/components/common/AlertMessage.jsx';
import ProductCard from '../../src/components/shop/ProductCard.jsx';
import { MOCK_PRODUCTS } from './mocks.js';

describe('1. Pruebas de Renderizado (Renderizado Correcto y Condicional)', () => {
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

  it('CP01: Renderizado Correcto - ProductList renderiza todos los elementos del dataset mock', async () => {
    await new Promise((resolve) => {
      root.render(<ProductList products={MOCK_PRODUCTS} />);
      setTimeout(resolve, 50);
    });

    const items = container.querySelectorAll('[data-testid="product-item"]');
    expect(items.length).toBe(MOCK_PRODUCTS.length);
    expect(items.length).toBe(3);

    // Verificar que los títulos coincidan
    const titles = Array.from(container.querySelectorAll('[data-testid="product-title"]')).map(el => el.textContent.trim());
    expect(titles).toContain('Hamburguesa Cóndor Test');
    expect(titles).toContain('Papas Rústicas Test');
    expect(titles).toContain('Bebida Cóndor Test 500ml');
  });

  it('CP02: Renderizado Correcto - ProductList muestra mensaje vacío cuando el conjunto de datos está vacío', async () => {
    await new Promise((resolve) => {
      root.render(<ProductList products={[]} emptyMessage="No hay productos disponibles" />);
      setTimeout(resolve, 50);
    });

    const emptyBox = container.querySelector('[data-testid="empty-product-list"]');
    expect(emptyBox).not.toBeNull();
    expect(emptyBox.textContent).toContain('No hay productos disponibles');
  });

  it('CP03: Renderizado Condicional - AlertMessage muestra el mensaje de error sólo cuando existe la prop message', async () => {
    const errorMsg = 'Error 404: Conexión rechazada al procesar el pedido';
    await new Promise((resolve) => {
      root.render(<AlertMessage type="danger" message={errorMsg} />);
      setTimeout(resolve, 50);
    });

    const alertEl = container.querySelector('[data-testid="alert-message"]');
    expect(alertEl).not.toBeNull();
    expect(alertEl.textContent).toContain(errorMsg);
    expect(alertEl.classList.contains('alert-danger')).toBeTrue();
  });

  it('CP04: Renderizado Condicional - AlertMessage no renderiza nada en el DOM cuando message es nulo', async () => {
    await new Promise((resolve) => {
      root.render(<AlertMessage message={null} />);
      setTimeout(resolve, 50);
    });

    const alertEl = container.querySelector('[data-testid="alert-message"]');
    expect(alertEl).toBeNull();
    expect(container.innerHTML).toBe('');
  });

  it('CP05: Renderizado Condicional - ProductCard muestra badge de oferta sólo si el producto tiene enOferta = true', async () => {
    const productWithOffer = MOCK_PRODUCTS[0]; // enOferta: true
    const productWithoutOffer = MOCK_PRODUCTS[1]; // enOferta: false

    await new Promise((resolve) => {
      root.render(<ProductCard product={productWithOffer} />);
      setTimeout(resolve, 50);
    });

    let badge = container.querySelector('[data-testid="offer-badge"]');
    expect(badge).not.toBeNull();
    expect(badge.textContent).toContain('-13% OFF');

    // Ahora renderizar producto sin oferta
    await new Promise((resolve) => {
      root.render(<ProductCard product={productWithoutOffer} />);
      setTimeout(resolve, 50);
    });

    badge = container.querySelector('[data-testid="offer-badge"]');
    expect(badge).toBeNull();
  });
});

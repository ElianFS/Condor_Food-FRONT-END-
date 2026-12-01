import React from 'react';
import { createRoot } from 'react-dom/client';
import ContactPage from '../../src/components/shop/ContactPage.jsx';
import * as dataService from '../../src/services/dataService.js';
import { MOCK_PRODUCTS } from './mocks.js';

describe('3. Pruebas de Estado (State Management)', () => {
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

  it('CP10: Gestión del Estado - El estado del formulario cambia correctamente cuando el usuario introduce texto', async () => {
    await new Promise((resolve) => {
      root.render(<ContactPage />);
      setTimeout(resolve, 50);
    });

    const inputNombre = container.querySelector('[data-testid="input-contact-nombre"]');
    const inputEmail = container.querySelector('[data-testid="input-contact-email"]');
    const textareaMensaje = container.querySelector('[data-testid="textarea-contact-mensaje"]');

    expect(inputNombre.value).toBe('');
    expect(inputEmail.value).toBe('');

    // Simular escritura de usuario
    inputNombre.value = 'Carlos Muñoz';
    inputNombre.dispatchEvent(new Event('input', { bubbles: true }));
    inputNombre.dispatchEvent(new Event('change', { bubbles: true }));

    inputEmail.value = 'carlos.munoz@correo.cl';
    inputEmail.dispatchEvent(new Event('input', { bubbles: true }));
    inputEmail.dispatchEvent(new Event('change', { bubbles: true }));

    textareaMensaje.value = 'Excelente servicio y rapidez en la entrega.';
    textareaMensaje.dispatchEvent(new Event('input', { bubbles: true }));
    textareaMensaje.dispatchEvent(new Event('change', { bubbles: true }));

    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(inputNombre.value).toBe('Carlos Muñoz');
    expect(inputEmail.value).toBe('carlos.munoz@correo.cl');
    expect(textareaMensaje.value).toBe('Excelente servicio y rapidez en la entrega.');
  });

  it('CP11: Gestión del Estado - DataService gestiona y persiste el estado CRUD de productos', () => {
    // 1. Obtener productos iniciales
    const initialCount = dataService.getProducts().length;
    expect(initialCount).toBeGreaterThan(0);

    // 2. Crear nuevo producto y verificar incremento de estado
    const newProd = dataService.addProduct({
      nombre: 'Hamburguesa Triple Test State',
      categoria: 'hamburguesas',
      precio: 8990,
      stock: 10
    });

    expect(newProd.id).toBeDefined();
    expect(newProd.nombre).toBe('Hamburguesa Triple Test State');

    const updatedList = dataService.getProducts();
    expect(updatedList.length).toBe(initialCount + 1);

    // 3. Eliminar producto creado y verificar que el estado disminuye
    const deleted = dataService.deleteProduct(newProd.id);
    expect(deleted).toBeTrue();

    const finalList = dataService.getProducts();
    expect(finalList.length).toBe(initialCount);
  });

  it('CP12: Gestión del Estado - Filtro de productos críticos identifica correctamente ítems con stock menor o igual al mínimo', () => {
    const criticals = dataService.getCriticalStock(5);
    expect(criticals).toBeDefined();
    expect(Array.isArray(criticals)).toBeTrue();

    // Cada producto crítico debe cumplir la condición lógica stock <= stockMinimo
    criticals.forEach(prod => {
      expect(prod.stock).toBeLessThanOrEqual(prod.stockMinimo || 5);
    });
  });
});

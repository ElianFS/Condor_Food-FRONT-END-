import React from 'react';
import { createRoot } from 'react-dom/client';
import Button from '../../src/components/common/Button.jsx';
import ProductCard from '../../src/components/shop/ProductCard.jsx';
import CartModal from '../../src/components/shop/CartModal.jsx';
import { MOCK_PRODUCTS } from './mocks.js';

describe('4. Pruebas de Eventos (Event Simulation & Handlers)', () => {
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

  it('CP13: Simulación de Eventos - Simula clic en Button y comprueba que se ejecuta la función espía onClick', async () => {
    const clickSpy = jasmine.createSpy('onClickHandler');

    await new Promise((resolve) => {
      root.render(
        <Button
          label="Presióname"
          onClick={clickSpy}
        />
      );
      setTimeout(resolve, 50);
    });

    const btn = container.querySelector('[data-testid="custom-button"]');
    expect(btn).not.toBeNull();
    expect(clickSpy).not.toHaveBeenCalled();

    // Simular clic del usuario
    btn.click();

    expect(clickSpy).toHaveBeenCalled();
    expect(clickSpy.calls.count()).toBe(1);
  });

  it('CP14: Simulación de Eventos - Simula clic en Añadir al Carrito en ProductCard y verifica llamada con el objeto de producto', async () => {
    const addToCartSpy = jasmine.createSpy('onAddToCart');
    const targetProduct = MOCK_PRODUCTS[0];

    await new Promise((resolve) => {
      root.render(
        <ProductCard
          product={targetProduct}
          onAddToCart={addToCartSpy}
        />
      );
      setTimeout(resolve, 50);
    });

    const addBtn = container.querySelector('[data-testid="add-to-cart-btn"]');
    expect(addBtn).not.toBeNull();
    expect(addToCartSpy).not.toHaveBeenCalled();

    // Simular clic
    addBtn.click();

    expect(addToCartSpy).toHaveBeenCalledWith(targetProduct);
    expect(addToCartSpy.calls.count()).toBe(1);
  });

  it('CP15: Simulación de Eventos - CartModal despacha eventos para aumentar cantidad, reducir y eliminar productos', async () => {
    const updateQtySpy = jasmine.createSpy('onUpdateQuantity');
    const removeItemSpy = jasmine.createSpy('onRemoveItem');
    const mockCart = [
      { id: 101, nombre: 'Hamburguesa Cóndor Test', precio: 6500, cantidad: 2 }
    ];

    await new Promise((resolve) => {
      root.render(
        <CartModal
          isOpen={true}
          onClose={() => {}}
          cartItems={mockCart}
          onUpdateQuantity={updateQtySpy}
          onRemoveItem={removeItemSpy}
          onClearCart={() => {}}
          onCheckout={() => {}}
        />
      );
      setTimeout(resolve, 50);
    });

    // 1. Simular clic en botón + (aumentar cantidad)
    const increaseBtn = container.querySelector('[data-testid="increase-qty-btn"]');
    expect(increaseBtn).not.toBeNull();
    increaseBtn.click();
    expect(updateQtySpy).toHaveBeenCalledWith(101, 3);

    // 2. Simular clic en botón - (disminuir cantidad)
    const decreaseBtn = container.querySelector('[data-testid="decrease-qty-btn"]');
    expect(decreaseBtn).not.toBeNull();
    decreaseBtn.click();
    expect(updateQtySpy).toHaveBeenCalledWith(101, 1);

    // 3. Simular clic en botón eliminar producto
    const removeBtn = container.querySelector('[data-testid="remove-item-btn"]');
    expect(removeBtn).not.toBeNull();
    removeBtn.click();
    expect(removeItemSpy).toHaveBeenCalledWith(101);
  });
});

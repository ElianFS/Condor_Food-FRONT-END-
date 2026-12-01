import React from 'react';
import ProductCard from './ProductCard.jsx';

/**
 * Componente Lista de Productos
 * Renderiza la colección completa de productos recibidos en props.
 * Probado unitariamente en Jasmine para verificar renderizado de conjuntos de datos.
 */
export default function ProductList({
  products = [],
  onAddToCart,
  onViewDetail,
  emptyMessage = 'No se encontraron productos disponibles.',
  testId = 'product-list'
}) {
  if (!products || products.length === 0) {
    return (
      <div className="text-center py-5 my-4" data-testid="empty-product-list">
        <i className="bi bi-emoji-frown fs-1 text-warning mb-3 d-block"></i>
        <h4 className="text-white fw-bold">{emptyMessage}</h4>
        <p className="text-secondary small">Intenta buscar con otros términos o seleccionar otra categoría.</p>
      </div>
    );
  }

  return (
    <div
      data-testid={testId}
      className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4"
    >
      {products.map((product) => (
        <div className="col" key={product.id} data-testid="product-item">
          <ProductCard
            product={product}
            onAddToCart={onAddToCart}
            onViewDetail={onViewDetail}
          />
        </div>
      ))}
    </div>
  );
}

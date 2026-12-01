import React from 'react';

/**
 * Tarjeta individual de Producto
 * Fiel a la propuesta visual de la Figura 5 del PDF (Lista de productos)
 * - Placeholder gris 400 x 300
 * - Título del producto
 * - Categoría
 * - Precio tachado y precio destacado
 * - Stock disponible
 * - Botón "Añadir"
 */
export default function ProductCard({
  product,
  onAddToCart,
  onViewDetail,
  testId = 'product-card'
}) {
  if (!product) return null;

  const isOutOfStock = Number(product.stock) <= 0;
  const isCriticalStock = Number(product.stock) > 0 && Number(product.stock) <= (product.stockMinimo || 5);

  return (
    <div
      data-testid={testId}
      className="product-card-simple simple-card p-3 h-100"
    >
      {/* Imagen real del producto gastronómico */}
      <div
        className="rounded mb-2 overflow-hidden position-relative shadow-sm"
        style={{
          width: '100%',
          height: '170px',
          backgroundColor: '#050a1e',
          cursor: 'pointer'
        }}
        onClick={() => onViewDetail && onViewDetail(product.id)}
        title={`Ver detalle de ${product.nombre}`}
      >
        <img
          src={product.imagen || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80'}
          alt={product.nombre}
          className="w-100 h-100 object-fit-cover"
          style={{ transition: 'transform 0.3s ease' }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600';
          }}
        />
        {product.enOferta && (
          <span className="position-absolute top-0 start-0 m-2 badge bg-danger text-white border border-warning shadow-sm fw-bold">
            -{product.descuento || 15}% OFF
          </span>
        )}
        {isOutOfStock && (
          <div
            className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-dark bg-opacity-75"
          >
            <span className="badge bg-danger fs-6 px-3 py-1">Agotado</span>
          </div>
        )}
      </div>

      {/* Título y categoría */}
      <h6
        className="fw-bold text-dark mb-1 text-truncate"
        style={{ cursor: 'pointer' }}
        onClick={() => onViewDetail && onViewDetail(product.id)}
        data-testid="product-title"
        title={product.nombre}
      >
        {product.nombre}
      </h6>

      <div className="d-flex justify-content-between align-items-center small text-secondary mb-2">
        <span className="text-capitalize">{product.categoria}</span>
        {isCriticalStock && (
          <span className="badge bg-warning text-dark" style={{ fontSize: '0.65rem' }}>
            Últimas {product.stock}
          </span>
        )}
      </div>

      {/* Precios (estilo boceto con precio tachado y precio en naranja) */}
      <div className="mb-2">
        {product.enOferta && product.precioOriginal && product.precioOriginal > product.precio && (
          <div className="old-price small">
            ${product.precioOriginal.toLocaleString('es-CL')}
          </div>
        )}
        <div className="price-highlight" data-testid="product-price">
          ${(product.precio || 0).toLocaleString('es-CL')}
        </div>
      </div>

      {/* Stock disponible */}
      <div className="small text-secondary mb-3">
        Stock Disponible: <strong className="text-white">{product.stock}</strong>
      </div>

      {/* Botones de acción */}
      <div className="d-grid gap-1 mt-auto">
        <button
          type="button"
          className="btn btn-danger btn-sm fw-bold d-flex align-items-center justify-content-center gap-2"
          onClick={() => onAddToCart && onAddToCart(product)}
          disabled={isOutOfStock}
          data-testid="add-to-cart-btn"
        >
          <i className="bi bi-cart-plus"></i>
          <span>{isOutOfStock ? 'Agotado' : 'Añadir al Carrito'}</span>
        </button>
        <button
          type="button"
          className="btn btn-link btn-sm text-secondary text-decoration-none py-0"
          onClick={() => onViewDetail && onViewDetail(product.id)}
          data-testid="view-detail-btn"
          style={{ fontSize: '0.75rem' }}
        >
          Ver Detalle
        </button>
      </div>
    </div>
  );
}

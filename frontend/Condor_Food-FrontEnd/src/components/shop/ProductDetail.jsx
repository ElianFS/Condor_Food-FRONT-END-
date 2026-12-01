import React, { useState } from 'react';

/**
 * Vista de Detalle de Producto
 * Permite seleccionar cantidad, agregar indicaciones especiales y ver productos relacionados.
 */
export default function ProductDetail({
  product,
  onAddToCart,
  onBack,
  allProducts = [],
  onViewRelated
}) {
  const [quantity, setQuantity] = useState(1);
  const [specialNote, setSpecialNote] = useState('');
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h3 className="text-light">Producto no encontrado</h3>
        <button className="btn btn-condor-primary mt-3" onClick={onBack}>
          <i className="bi bi-arrow-left me-2"></i> Volver al Menú
        </button>
      </div>
    );
  }

  const handleIncrement = () => {
    if (quantity < (product.stock || 10)) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAdd = () => {
    if (onAddToCart) {
      onAddToCart(product, quantity, specialNote);
      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 3000);
    }
  };

  const related = allProducts
    .filter(p => p.categoria === product.categoria && p.id !== product.id)
    .slice(0, 3);

  const subtotalSelected = (product.precio || 0) * quantity;

  return (
    <div className="container py-4" data-testid="product-detail-view">
      {/* Botón Volver */}
      <div className="mb-4">
        <button className="btn btn-outline-secondary text-light" onClick={onBack}>
          <i className="bi bi-arrow-left me-2"></i> Volver a Productos
        </button>
      </div>

      {/* Alerta flotante de éxito */}
      {showSuccessToast && (
        <div className="alert alert-success d-flex align-items-center shadow-lg mb-4" role="alert">
          <i className="bi bi-check-circle-fill me-2 fs-5"></i>
          <div>
            ¡Agregaste <strong>{quantity}x {product.nombre}</strong> a tu carrito con éxito!
          </div>
        </div>
      )}

      {/* Detalle Principal */}
      <div className="condor-card p-4 mb-5 shadow">
        <div className="row g-4 align-items-center">
          {/* Imagen grande */}
          <div className="col-12 col-md-6 text-center">
            <div className="position-relative rounded overflow-hidden shadow">
              <img
                src={product.imagen || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80'}
                alt={product.nombre}
                className="img-fluid w-100 object-fit-cover"
                style={{ maxHeight: '420px', borderRadius: '12px' }}
              />
              {product.enOferta && (
                <span className="position-absolute top-0 start-0 m-3 condor-badge-offer fs-6">
                  ¡Oferta Especial -{product.descuento}%!
                </span>
              )}
            </div>
          </div>

          {/* Información y Compra */}
          <div className="col-12 col-md-6">
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className="badge bg-secondary text-uppercase">{product.categoria}</span>
              <span className="badge bg-success">
                <i className="bi bi-box-seam me-1"></i> Stock disponible: {product.stock} un.
              </span>
            </div>

            <h2 className="text-light fw-bold mb-3">{product.nombre}</h2>

            <div className="d-flex align-items-baseline gap-2 mb-3">
              <span className="display-6 fw-bold text-warning">
                ${(product.precio || 0).toLocaleString('es-CL')}
              </span>
              {product.enOferta && product.precioOriginal && (
                <span className="text-secondary text-decoration-line-through fs-5">
                  ${product.precioOriginal.toLocaleString('es-CL')}
                </span>
              )}
            </div>

            <p className="text-secondary mb-4 leading-relaxed">
              {product.descripcion}
            </p>

            <div className="p-3 rounded bg-dark bg-opacity-50 border border-secondary mb-4">
              <div className="row g-2 small text-secondary">
                <div className="col-6">
                  <i className="bi bi-clock-history text-warning me-1"></i>
                  Tiempo: <strong>{product.tiempoPreparacion || '15-20 min'}</strong>
                </div>
                <div className="col-6">
                  <i className="bi bi-truck text-success me-1"></i>
                  Envío: <strong>Entrega Express</strong>
                </div>
              </div>
            </div>

            {/* Selector de Cantidad */}
            <div className="mb-4">
              <label className="form-label text-warning fw-semibold">Cantidad:</label>
              <div className="d-flex align-items-center gap-3">
                <div className="input-group" style={{ width: '140px' }}>
                  <button
                    className="btn btn-outline-warning"
                    type="button"
                    onClick={handleDecrement}
                    disabled={quantity <= 1}
                  >
                    <i className="bi bi-dash"></i>
                  </button>
                  <input
                    type="text"
                    className="form-control text-center bg-dark text-light border-warning"
                    value={quantity}
                    readOnly
                  />
                  <button
                    className="btn btn-outline-warning"
                    type="button"
                    onClick={handleIncrement}
                    disabled={quantity >= product.stock}
                  >
                    <i className="bi bi-plus"></i>
                  </button>
                </div>
                <span className="text-secondary small">
                  Subtotal: <strong className="text-light">${subtotalSelected.toLocaleString('es-CL')}</strong>
                </span>
              </div>
            </div>

            {/* Notas opcionales */}
            <div className="mb-4">
              <label className="form-label text-secondary small">Indicaciones especiales (opcional):</label>
              <input
                type="text"
                className="form-control condor-input form-control-sm"
                placeholder="Ej: Sin cebolla, salsas al lado, bien cocido..."
                value={specialNote}
                onChange={(e) => setSpecialNote(e.target.value)}
              />
            </div>

            {/* Botón Agregar */}
            <div className="d-grid gap-2">
              <button
                className="btn btn-condor-primary btn-lg d-flex align-items-center justify-content-center gap-2"
                onClick={handleAdd}
                disabled={product.stock <= 0}
              >
                <i className="bi bi-cart-plus fs-5"></i>
                <span>Añadir al Carrito (${subtotalSelected.toLocaleString('es-CL')})</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Productos Relacionados */}
      {related.length > 0 && (
        <div className="mt-5">
          <h4 className="text-warning fw-bold mb-4">
            <i className="bi bi-stars me-2"></i> Te recomendamos también
          </h4>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {related.map(item => (
              <div className="col" key={item.id}>
                <div className="condor-card p-3 h-100 d-flex flex-column">
                  <img
                    src={item.imagen}
                    alt={item.nombre}
                    className="w-100 rounded mb-2 object-fit-cover"
                    style={{ height: '140px' }}
                  />
                  <h6 className="text-light fw-bold">{item.nombre}</h6>
                  <p className="text-warning fw-bold mb-3">${item.precio.toLocaleString('es-CL')}</p>
                  <button
                    className="btn btn-outline-warning btn-sm mt-auto"
                    onClick={() => onViewRelated && onViewRelated(item.id)}
                  >
                    Ver Producto
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

import React from 'react';
import ProductList from './ProductList.jsx';

/**
 * Vista de Ofertas
 * Cumple con el requisito: "Ofertas: Vista que muestra todos los productos en ofertas."
 */
export default function OffersPage({
  products = [],
  onAddToCart,
  onViewDetail
}) {
  const offerProducts = products.filter(p => p.enOferta === true);

  return (
    <div className="container py-4" data-testid="offers-page">
      {/* Banner de Ofertas */}
      <div className="p-4 p-md-5 mb-4 rounded-3 text-center condor-card border-danger shadow">
        <span className="badge bg-danger fs-6 text-uppercase px-3 py-2 mb-2">
          🔥 Promociones & Descuentos Especiales
        </span>
        <h2 className="display-6 fw-bold text-light">¡Combos y Platillos con hasta 20% OFF!</h2>
        <p className="text-secondary max-w-700 mx-auto">
          Aprovecha los descuentos vigentes de Cóndor Food por tiempo limitado.
          Comida recién preparada y despacho altiro en tu hogar.
        </p>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="text-warning fw-bold mb-0">
          <i className="bi bi-tag-fill me-2"></i> Productos en Descuento ({offerProducts.length})
        </h4>
      </div>

      <ProductList
        products={offerProducts}
        onAddToCart={onAddToCart}
        onViewDetail={onViewDetail}
        emptyMessage="Actualmente no hay ofertas vigentes. ¡Vuelve pronto para nuevas sorpresas!"
      />
    </div>
  );
}

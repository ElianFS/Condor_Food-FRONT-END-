import React from 'react';
import CategoryCard from './CategoryCard.jsx';
import ProductList from './ProductList.jsx';

/**
 * Vista de Categorías
 * Cumple con la Figura 4 del PDF:
 * - Selección de categorías en tarjetas (400x200 / 100x100)
 * - Título de la categoría seleccionada
 * - Vista de productos filtrados por la categoría activa
 */
export default function CategoriesPage({
  categories = [],
  products = [],
  selectedCategoryId,
  onSelectCategory,
  onAddToCart,
  onViewDetail
}) {
  const activeCategory = categories.find(c => c.id === selectedCategoryId) || categories[0];
  const filteredProducts = products.filter(p => !selectedCategoryId || p.categoria === selectedCategoryId);

  return (
    <div className="container py-4" data-testid="categories-page">
      {/* Título de la sección como en Figura 4 */}
      <h3 className="fw-bold text-white mb-3 text-center text-md-start">
        <i className="bi bi-tags-fill text-warning me-2"></i>Categorías del Menú
      </h3>

      {/* Grid de Categorías (Figura 4: fila de tarjetas) */}
      <div className="row row-cols-2 row-cols-md-4 g-3 mb-4">
        {categories.map((cat) => (
          <div className="col" key={cat.id}>
            <CategoryCard
              category={cat}
              isSelected={selectedCategoryId === cat.id}
              onSelectCategory={onSelectCategory}
            />
          </div>
        ))}
      </div>

      {/* Título de la categoría seleccionada (ej: "Categoría 1" en el boceto) */}
      <div className="mb-3 pt-3 border-top border-secondary">
        <div className="d-flex justify-content-between align-items-center">
          <h4 className="fw-bold text-white mb-0">
            {activeCategory ? activeCategory.nombre : 'Todos los Productos'}
          </h4>
          {selectedCategoryId && (
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => onSelectCategory(null)}
            >
              Ver Todas
            </button>
          )}
        </div>
        <small className="text-secondary">
          {filteredProducts.length} productos en esta sección
        </small>
      </div>

      {/* Lista de productos con bocetos 400 x 300 */}
      <ProductList
        products={filteredProducts}
        onAddToCart={onAddToCart}
        onViewDetail={onViewDetail}
      />
    </div>
  );
}

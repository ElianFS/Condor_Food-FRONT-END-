import React from 'react';

/**
 * Tarjeta de Categoría
 * Estilo modular de 400 x 200 según Figura 1 y Figura 4 del PDF de instrucciones
 */
export default function CategoryCard({
  category,
  isSelected = false,
  onSelectCategory,
  testId = 'category-card'
}) {
  const defaultCatImages = {
    hamburguesas: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
    combos: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&auto=format&fit=crop&q=80',
    acompanamientos: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop&q=80',
    bebidas: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop&q=80',
    postres: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=80'
  };

  const catImg = category.imagen || defaultCatImages[category.id] || defaultCatImages.hamburguesas;

  return (
    <div
      data-testid={testId}
      className={`simple-card text-center p-3 h-100 cursor-pointer ${
        isSelected ? 'border-warning shadow' : ''
      }`}
      onClick={() => onSelectCategory && onSelectCategory(category.id)}
      style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
    >
      {/* Imagen real de categoría gastronómica */}
      <div
        className="rounded mb-3 overflow-hidden position-relative shadow-sm"
        style={{
          width: '100%',
          height: '140px',
          backgroundColor: '#050a1e'
        }}
      >
        <img
          src={catImg}
          alt={category.nombre}
          className="w-100 h-100 object-fit-cover"
          style={{ transition: 'transform 0.3s ease' }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          onError={(e) => { e.target.src = defaultCatImages.hamburguesas; }}
        />
        <div className="position-absolute bottom-0 start-0 w-100 p-2 d-flex justify-content-center" style={{ background: 'linear-gradient(transparent, rgba(0, 1, 46, 0.85))' }}>
          <span className="badge bg-danger text-white border border-warning" style={{ fontSize: '0.72rem' }}>
            <i className={`bi ${category.icono || 'bi-tag'} me-1 text-warning`}></i>
            {category.nombre}
          </span>
        </div>
      </div>

      <h6 className="fw-bold text-white mb-1">{category.nombre}</h6>
      <small className="text-secondary d-block text-truncate mb-2" style={{ fontSize: '0.78rem' }}>
        {category.descripcion}
      </small>

      <span className="btn btn-outline-danger btn-sm px-3" style={{ fontSize: '0.75rem' }}>
        Ver Menú &rarr;
      </span>
    </div>
  );
}

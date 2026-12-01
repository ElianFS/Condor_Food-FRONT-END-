import React, { useState, useEffect } from 'react';

/**
 * Banner Carousel de Promociones con imágenes gastronómicas reales
 * Identidad visual Cóndor Food: Azul Marino (#00012e), Rojo (#d32f2f) y Dorado (#d4af37)
 */
export default function BannerCarousel({ onNavigate }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      badge: '★ ESPECIAL DE LA CASA ★',
      title: 'Hamburguesas Cóndor 100% Artesanales',
      subtitle: 'Carne Angus premium, queso cheddar fundido y pan brioche horneado al día. Despacho altiro a tu puerta.',
      btnText: 'Pedir Menú Ahora',
      view: 'products',
      image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1400&auto=format&fit=crop&q=80'
    },
    {
      badge: '⚡ HASTA 25% DE DESCUENTO ⚡',
      title: 'Combos & Promos Familiares',
      subtitle: 'Combos con papas rústicas crujientes, bebidas bien frías y salsas caseras. La mejor comida en tu hogar.',
      btnText: 'Ver Promociones',
      view: 'offers',
      image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=1400&auto=format&fit=crop&q=80'
    },
    {
      badge: '🍟 CRUJIENTES & CASERAS 🍟',
      title: 'Acompañamientos & Papas Supremas',
      subtitle: 'Papas fritas con doble cocción, tocino crujiente y abundante salsa cheddar fundida.',
      btnText: 'Explorar Menú',
      view: 'products',
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=1400&auto=format&fit=crop&q=80'
    }
  ];

  // Auto-play del carrusel cada 5 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const slide = slides[currentSlide];

  return (
    <div className="container my-3" data-testid="banner-carousel">
      {/* Contenedor Banner con imagen real y degradado azul marino */}
      <div
        className="position-relative d-flex flex-column justify-content-center align-items-start rounded-4 shadow-lg overflow-hidden p-4 p-md-5"
        style={{
          width: '100%',
          minHeight: '300px',
          backgroundImage: `linear-gradient(90deg, rgba(0, 1, 46, 0.95) 0%, rgba(0, 1, 46, 0.75) 55%, rgba(0, 1, 46, 0.35) 100%), url(${slide.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          border: '2px solid #d4af37',
          transition: 'background-image 0.6s ease-in-out'
        }}
      >
        {/* Badge superior dorado */}
        <span
          className="badge bg-warning text-dark fw-bold px-3 py-2 mb-2 shadow-sm"
          style={{ letterSpacing: '1px', fontSize: '0.8rem' }}
        >
          {slide.badge}
        </span>

        {/* Título */}
        <h2 className="display-6 fw-bold text-white mb-2" style={{ maxWidth: '640px', textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}>
          {slide.title}
        </h2>

        {/* Subtítulo */}
        <p className="text-light mb-4" style={{ maxWidth: '540px', fontSize: '0.95rem', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
          {slide.subtitle}
        </p>

        {/* Botón de acción rojo con detalles dorados */}
        <button
          className="btn btn-danger px-4 py-2 fw-bold d-flex align-items-center gap-2 shadow"
          onClick={() => onNavigate(slide.view)}
          style={{ border: '1.5px solid #ffd700', borderRadius: '8px' }}
        >
          <span>{slide.btnText}</span>
          <i className="bi bi-arrow-right"></i>
        </button>

        {/* Flecha izquierda */}
        <button
          className="btn btn-dark bg-opacity-50 position-absolute start-0 top-50 translate-middle-y text-warning fs-3 text-decoration-none px-3 ms-2 rounded-circle"
          onClick={handlePrev}
          aria-label="Anterior"
          style={{ width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #d4af37' }}
        >
          ‹
        </button>

        {/* Flecha derecha */}
        <button
          className="btn btn-dark bg-opacity-50 position-absolute end-0 top-50 translate-middle-y text-warning fs-3 text-decoration-none px-3 me-2 rounded-circle"
          onClick={handleNext}
          aria-label="Siguiente"
          style={{ width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #d4af37' }}
        >
          ›
        </button>

        {/* Indicadores inferiores */}
        <div className="position-absolute bottom-0 start-50 translate-middle-x mb-3 d-flex gap-2">
          {slides.map((_, idx) => (
            <span
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              style={{
                width: currentSlide === idx ? '32px' : '12px',
                height: '8px',
                borderRadius: '4px',
                backgroundColor: currentSlide === idx ? '#ffd700' : 'rgba(255, 255, 255, 0.4)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

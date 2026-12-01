import React from 'react';

/**
 * Vista "Nosotros"
 * Explica la propuesta de valor de Cóndor Food: "Comida altiro en tu hogar".
 */
export default function AboutPage({ onNavigateToMenu }) {
  return (
    <div className="container py-4" data-testid="about-page">
      {/* Hero Nosotros */}
      <div className="condor-card p-4 p-md-5 mb-5 shadow">
        <div className="row align-items-center g-4">
          <div className="col-12 col-md-6">
            <span className="badge bg-warning text-dark text-uppercase px-3 py-1 fw-bold mb-2">
              Nuestra Historia
            </span>
            <h2 className="display-6 text-light fw-bold mb-3">
              ¿Qué es <span className="text-danger">Cóndor Food</span>?
            </h2>
            <p className="text-secondary leading-relaxed mb-3">
              Cóndor Food nació con una misión sencilla pero ambiciosa: conectar a las familias y amigos
              con la mejor comida rápida artesanal chilena, entregada en tiempo récord sin perder frescura ni sabor.
            </p>
            <p className="text-secondary leading-relaxed mb-4">
              Desde nuestras cocinas ubicadas estratégicamente en Santiago y Cerrillos, combinamos
              carnes 100% de vacuno nacional, pan recién horneado y recetas tradicionales como la clásica
              Chorrillana y el infaltable Mote con Huesillo.
            </p>
            <button className="btn btn-condor-primary" onClick={onNavigateToMenu}>
              <i className="bi bi-cart3 me-2"></i> Conoce Nuestro Menú
            </button>
          </div>
          <div className="col-12 col-md-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format&fit=crop&q=80"
              alt="Cocina Cóndor Food"
              className="img-fluid rounded-3 shadow border border-warning"
              style={{ maxHeight: '340px', objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>

      {/* Pilares y Valores */}
      <div className="row g-4 mb-5">
        <div className="col-12 col-md-4">
          <div className="condor-card p-4 h-100 text-center">
            <i className="bi bi-lightning-charge-fill text-warning display-4 mb-3 d-block"></i>
            <h5 className="text-light fw-bold">Entrega Altiro</h5>
            <p className="text-secondary small">
              Optimización de rutas con algoritmos inteligentes y alianzas con repartidores locales para llegar en menos de 35 minutos.
            </p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="condor-card p-4 h-100 text-center">
            <i className="bi bi-shield-check text-success display-4 mb-3 d-block"></i>
            <h5 className="text-light fw-bold">Ingredientes 100% Frescos</h5>
            <p className="text-secondary small">
              Carne sin conservantes, verduras frescas del día y pan brioche esponjoso horneado cada mañana.
            </p>
          </div>
        </div>
        <div className="col-12 col-md-4">
          <div className="condor-card p-4 h-100 text-center">
            <i className="bi bi-recycle text-info display-4 mb-3 d-block"></i>
            <h5 className="text-light fw-bold">Compromiso Sustentable</h5>
            <p className="text-secondary small">
              Empaques 100% biodegradables y compostables a base de caña de azúcar, cuidando nuestro entorno.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

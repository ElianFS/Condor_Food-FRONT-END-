import React from 'react';

/**
 * Footer de Cóndor Food
 */
export default function Footer({ setCurrentView }) {
  return (
    <footer className="condor-footer mt-auto" data-testid="main-footer" style={{ backgroundColor: '#00012e', borderTop: '2px solid #d4af37' }}>
      <div className="container py-4">
        <div className="row g-4 align-items-center">

          {/* Marca y Logo Oficial */}
          <div className="col-12 col-md-5">
            <div className="d-flex align-items-center gap-3 mb-2">
              <img
                src="/condor-icon.svg"
                alt="Logo Cóndor Food"
                style={{ width: '50px', height: '50px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.6))' }}
              />
              <div>
                <span className="d-block fw-bold fs-4 text-warning" style={{ letterSpacing: '1px' }}>
                  CÓNDOR <span className="text-danger">FOOD</span>
                </span>
                <small className="fst-italic text-warning-emphasis" style={{ color: '#ffd700' }}>
                  ★ Comida altiro en tu hogar ★
                </small>
              </div>
            </div>
            <p className="small mb-0 text-secondary" style={{ maxWidth: '380px' }}>
              Plataforma de delivery rápido de comida rápida artesanal chilena.
              Integración Fullstack Spring Boot &amp; React — Duoc UC DSY1104.
            </p>
          </div>

          {/* Navegación */}
          <div className="col-6 col-md-3">
            <h6 className="text-warning fw-bold small text-uppercase" style={{ letterSpacing: '1px' }}>Navegación</h6>
            <ul className="list-unstyled small mb-0">
              {[
                ['home', 'Inicio'],
                ['products', 'Menú Completo'],
                ['categories', 'Categorías'],
                ['offers', 'Promociones & Ofertas'],
                ['contact', 'Contacto & Sucursales'],
              ].map(([view, label]) => (
                <li key={view} className="mb-1">
                  <button
                    className="btn btn-link p-0 small text-decoration-none text-light text-opacity-75"
                    onClick={() => setCurrentView(view)}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#ffd700')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')}
                  >
                    &rsaquo; {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="col-6 col-md-4">
            <h6 className="text-warning fw-bold small text-uppercase" style={{ letterSpacing: '1px' }}>Atención al Cliente</h6>
            <ul className="list-unstyled small mb-0 text-light text-opacity-75">
              <li className="mb-1">📍 Av. Providencia 1234 / Santiago, Chile</li>
              <li className="mb-1">📞 +56 9 8765 4321</li>
              <li className="mb-1">✉️ contacto@condorfood.cl</li>
              <li>🕐 Horario: Lun - Dom 11:30 a 23:45 hrs</li>
            </ul>
          </div>
        </div>

        <hr style={{ borderColor: 'rgba(212, 175, 55, 0.25)' }} />
        <div className="d-flex flex-wrap justify-content-between align-items-center small text-secondary">
          <span>© {new Date().getFullYear()} Cóndor Food SpA — Gastronomía Artesanal Chilena</span>
          <span className="text-warning">Evaluación Parcial 3 — Duoc UC</span>
        </div>
      </div>
    </footer>
  );
}

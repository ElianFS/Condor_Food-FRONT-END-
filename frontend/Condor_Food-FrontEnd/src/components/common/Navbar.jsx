import React, { useState } from 'react';

/**
 * Navbar adaptado para la Evaluación Parcial 3
 * - Fila 1: Logo Cóndor Food, buscador central, estado de autenticación JWT y roles (Admin, Vendedor, Cliente)
 * - Fila 2: Enlaces centrados de la tienda y botón de Carrito
 */
export default function Navbar({
  currentView,
  setCurrentView,
  cartItems = [],
  setIsCartOpen,
  currentUser = null,
  onLogout,
  onSearch,
  categories = [],
  notifications = []
}) {
  const [searchInput, setSearchInput] = useState('');
  const [isCatDropdownOpen, setIsCatDropdownOpen] = useState(false);
  const [isNotifDropdownOpen, setIsNotifDropdownOpen] = useState(false);

  const totalCartCount = cartItems.reduce((acc, item) => acc + (item.cantidad || 1), 0);
  const totalCartAmount = cartItems.reduce(
    (acc, item) => acc + (item.precio || 0) * (item.cantidad || 1),
    0
  );

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchInput);
      setCurrentView('products');
    }
  };

  const navigateTo = (view) => {
    setCurrentView(view);
    setIsCatDropdownOpen(false);
  };

  const userRole = (currentUser?.rol || '').toUpperCase();
  const isAdmin = userRole === 'ADMIN';
  const isVendedor = userRole === 'VENDEDOR';
  const isCliente = userRole === 'CLIENTE' || (!isAdmin && !isVendedor);

  return (
    <header className="condor-navbar shadow" data-testid="main-navbar" style={{ backgroundColor: '#00012e', borderBottom: '2px solid #d4af37' }}>
      {/* ── Fila 1: Logo Oficial Cóndor Food (Azul Marino, Rojo y Dorado), Buscador, Autenticación y Rol ── */}
      <div className="container-fluid px-3 px-md-4 py-2" style={{ borderBottom: '1px solid rgba(212, 175, 55, 0.25)' }}>
        <div className="d-flex align-items-center justify-content-between gap-3 flex-wrap">
          {/* Logo Oficial de Cóndor Food */}
          <div
            className="d-flex align-items-center gap-2 cursor-pointer"
            onClick={() => navigateTo('home')}
            title="Ir a inicio de Cóndor Food"
            style={{ cursor: 'pointer' }}
          >
            <img
              src="/condor-icon.svg"
              alt="Cóndor Food Emblema"
              style={{ width: '44px', height: '44px', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.6))' }}
            />
            <div className="d-none d-sm-block lh-1">
              <span className="d-block fw-bold fs-5 text-warning" style={{ letterSpacing: '1.5px', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
                CÓNDOR <span className="text-danger">FOOD</span>
              </span>
              <small className="fst-italic" style={{ fontSize: '0.68rem', color: '#ffd700' }}>
                Comida altiro en tu hogar
              </small>
            </div>
          </div>

          {/* Buscador central */}
          <form className="d-flex mx-auto" style={{ maxWidth: '450px', flex: '1 1 280px' }} onSubmit={handleSearchSubmit}>
            <div className="input-group input-group-sm">
              <input
                type="text"
                className="form-control"
                placeholder="Buscar platillo, combo o bebida..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                style={{ backgroundColor: '#050a1f', color: '#fff', borderColor: '#334155' }}
              />
              <button className="btn btn-danger" type="submit" style={{ border: '1px solid #ffd700' }}>
                <i className="bi bi-search me-1"></i>Buscar
              </button>
            </div>
          </form>

          {/* Autenticación / Notificaciones y Usuario con roles */}
          <div className="d-flex align-items-center gap-2">
            {/* Campana Notificaciones */}
            <div className="dropdown position-relative">
              <button
                className="btn btn-outline-warning btn-sm position-relative text-warning"
                type="button"
                title="Notificaciones de la plataforma"
                onClick={() => setIsNotifDropdownOpen(!isNotifDropdownOpen)}
                style={{ borderColor: 'rgba(212, 175, 55, 0.5)' }}
              >
                <i className="bi bi-bell"></i>
                {notifications.length > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-light" style={{ fontSize: '0.65rem' }}>
                    {notifications.length}
                  </span>
                )}
              </button>
              {isNotifDropdownOpen && (
                <div
                  className="dropdown-menu dropdown-menu-end show shadow p-2"
                  style={{ minWidth: '290px', position: 'absolute', right: 0, zIndex: 1060, backgroundColor: '#0a1338', border: '1px solid #d4af37' }}
                >
                  <div className="d-flex justify-content-between align-items-center px-2 py-1 border-bottom border-secondary mb-2">
                    <span className="fw-bold small text-warning">
                      <i className="bi bi-bell me-1"></i>Centro de Notificaciones
                    </span>
                    <span className="badge bg-danger text-white border">{notifications.length}</span>
                  </div>
                  <div style={{ maxHeight: '240px', overflowY: 'auto' }}>
                    {notifications.length === 0 ? (
                      <div className="text-center py-3 text-secondary small">No hay notificaciones registradas</div>
                    ) : (
                      notifications.slice(0, 5).map((n) => (
                        <div key={n.id} className="p-2 mb-1 rounded bg-dark border-start border-3 border-warning small">
                          <div className="fw-semibold text-light d-flex justify-content-between">
                            <span>{n.asunto || 'Aviso'}</span>
                            <span className="badge bg-secondary text-light border" style={{ fontSize: '0.65rem' }}>{n.canal || 'SISTEMA'}</span>
                          </div>
                          <div className="text-secondary text-truncate" style={{ fontSize: '0.75rem' }}>{n.mensaje}</div>
                        </div>
                      ))
                    )}
                  </div>
                  {isAdmin && (
                    <div className="border-top border-secondary pt-2 mt-1 text-center">
                      <button
                        className="btn btn-link btn-sm text-decoration-none p-0 text-warning small"
                        onClick={() => { setIsNotifDropdownOpen(false); navigateTo('admin'); }}
                      >
                        Gestionar Notificaciones &rarr;
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {currentUser ? (
              <div className="dropdown">
                <button
                  className="btn btn-outline-warning btn-sm dropdown-toggle d-flex align-items-center gap-1 text-light"
                  type="button"
                  style={{ borderColor: '#d4af37' }}
                  onClick={(e) => {
                    const el = e.currentTarget.nextElementSibling;
                    if (el) el.classList.toggle('show');
                  }}
                >
                  <i className="bi bi-person-circle text-warning"></i>
                  <span>{currentUser.nombre || currentUser.username}</span>
                  {isAdmin && <span className="badge bg-warning text-dark ms-1">Admin</span>}
                  {isVendedor && <span className="badge bg-info text-dark ms-1">Vendedor</span>}
                  {isCliente && <span className="badge bg-secondary ms-1">Cliente</span>}
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow" style={{ backgroundColor: '#0a1338', border: '1px solid #d4af37' }}>
                  <li>
                    <h6 className="dropdown-header text-warning">
                      {currentUser.nombre || currentUser.username}
                      <div className="small text-secondary fw-normal">Rol: {userRole}</div>
                    </h6>
                  </li>
                  <li><span className="dropdown-item-text text-secondary small">{currentUser.correo || currentUser.email}</span></li>
                  <li><hr className="dropdown-divider border-secondary" /></li>
                  
                  {isAdmin && (
                    <li>
                      <button className="dropdown-item fw-bold text-light" onClick={() => navigateTo('admin')}>
                        <i className="bi bi-speedometer2 text-warning me-2"></i>Panel Administrador
                      </button>
                    </li>
                  )}

                  {isVendedor && (
                    <li>
                      <button className="dropdown-item fw-bold text-light" onClick={() => navigateTo('admin')}>
                        <i className="bi bi-shop text-info me-2"></i>Panel Vendedor
                      </button>
                    </li>
                  )}

                  <li>
                    <button className="dropdown-item text-danger" onClick={() => { onLogout(); navigateTo('home'); }}>
                      <i className="bi bi-box-arrow-right me-2"></i>Cerrar Sesión
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="d-flex gap-2">
                <button
                  className="btn btn-outline-warning btn-sm px-3 fw-semibold text-warning"
                  onClick={() => navigateTo('login')}
                  data-testid="nav-login-btn"
                  style={{ borderColor: '#d4af37' }}
                >
                  Iniciar Sesión
                </button>
                <button
                  className="btn btn-danger btn-sm px-3 fw-semibold"
                  onClick={() => navigateTo('register')}
                  data-testid="nav-register-btn"
                  style={{ border: '1px solid #ffd700' }}
                >
                  Crear Cuenta
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Fila 2: Menú de navegación y botón de Carrito ── */}
      <div className="container-fluid px-3 px-md-4 py-2">
        <div className="d-flex align-items-center justify-content-between position-relative flex-wrap gap-2">
          {/* Enlaces de navegación centrados */}
          <nav className="d-flex align-items-center justify-content-center gap-3 gap-md-4 mx-auto flex-wrap small">
            <button
              className={`btn btn-link text-decoration-none p-0 ${currentView === 'home' ? 'fw-bold text-warning border-bottom border-warning pb-1' : 'text-light'}`}
              onClick={() => navigateTo('home')}
            >
              Home
            </button>

            {/* Dropdown de Categorías */}
            <div className="dropdown position-relative">
              <button
                className={`btn btn-link text-decoration-none p-0 dropdown-toggle ${currentView === 'categories' ? 'fw-bold text-warning border-bottom border-warning pb-1' : 'text-light'}`}
                type="button"
                onClick={() => setIsCatDropdownOpen(!isCatDropdownOpen)}
              >
                Categorías
              </button>
              {isCatDropdownOpen && (
                <ul className="dropdown-menu show shadow" style={{ position: 'absolute', top: '100%', left: 0, zIndex: 1050, backgroundColor: '#0a1338', border: '1px solid #d4af37' }}>
                  <li>
                    <button className="dropdown-item text-light" onClick={() => navigateTo('categories')}>
                      Ver Todas las Categorías
                    </button>
                  </li>
                  <li><hr className="dropdown-divider border-secondary" /></li>
                  <li>
                    <button className="dropdown-item text-light" onClick={() => navigateTo('products')}>
                      Todos los Productos
                    </button>
                  </li>
                </ul>
              )}
            </div>

            <button
              className={`btn btn-link text-decoration-none p-0 ${currentView === 'offers' ? 'fw-bold text-warning border-bottom border-warning pb-1' : 'text-light'}`}
              onClick={() => navigateTo('offers')}
            >
              Ofertas
            </button>

            <button
              className={`btn btn-link text-decoration-none p-0 ${currentView === 'about' ? 'fw-bold text-warning border-bottom border-warning pb-1' : 'text-light'}`}
              onClick={() => navigateTo('about')}
            >
              Nosotros
            </button>

            <button
              className={`btn btn-link text-decoration-none p-0 ${currentView === 'blog' ? 'fw-bold text-warning border-bottom border-warning pb-1' : 'text-light'}`}
              onClick={() => navigateTo('blog')}
            >
              Blog
            </button>

            <button
              className={`btn btn-link text-decoration-none p-0 ${currentView === 'contact' ? 'fw-bold text-warning border-bottom border-warning pb-1' : 'text-light'}`}
              onClick={() => navigateTo('contact')}
            >
              Contacto
            </button>

            {/* Acceso directo a panel si tiene rol autorizado */}
            {isAdmin && (
              <button
                className="btn btn-sm btn-outline-warning text-warning fw-bold ms-2 px-2 py-0"
                onClick={() => navigateTo('admin')}
              >
                <i className="bi bi-speedometer2 me-1"></i>Panel Admin
              </button>
            )}
            {isVendedor && (
              <button
                className="btn btn-sm btn-outline-info text-info fw-bold ms-2 px-2 py-0"
                onClick={() => navigateTo('admin')}
              >
                <i className="bi bi-shop me-1"></i>Panel Vendedor
              </button>
            )}
          </nav>

          {/* Botón Carrito verde: [ 🛒 Carrito $X.XXX ] */}
          <div>
            <button
              className="btn btn-success btn-sm px-3 fw-bold d-flex align-items-center gap-2 shadow"
              onClick={() => setIsCartOpen(true)}
              data-testid="desktop-cart-btn"
              style={{ border: '1px solid #d4af37' }}
            >
              <i className="bi bi-cart3 text-warning"></i>
              <span>Carrito ${totalCartAmount.toLocaleString('es-CL')}</span>
              {totalCartCount > 0 && (
                <span className="badge bg-warning text-dark rounded-pill ms-1 fw-bold">{totalCartCount}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

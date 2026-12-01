import React from 'react';

/**
 * Vista de Dashboard de Administración
 * Cumple con el diseño exacto de la Figura 9 del PDF:
 * - 3 KPI Cards superiores: Compras (azul), Productos (verde), Usuarios (amarillo)
 * - 8 Tarjetas de acceso a los módulos con íconos y descripción
 */
export default function AdminDashboard({
  stats,
  onNavigateSection,
  onNavigateToShop,
  onLogout
}) {
  const totalOrders = stats?.totalCompras ?? 0;
  const totalProducts = stats?.totalProductos ?? 0;
  const totalUsers = stats?.totalUsuarios ?? 0;
  const inventoryStock = stats?.productosEnStock ?? 0;

  const modules = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      icon: 'bi-speedometer2',
      desc: 'Visión general de todas las métricas y estadísticas clave del sistema.',
      action: () => onNavigateSection('dashboard')
    },
    {
      id: 'orders',
      title: 'Órdenes',
      icon: 'bi-cart3',
      desc: 'Gestión y seguimiento de todas las órdenes de compra realizadas.',
      action: () => onNavigateSection('orders')
    },
    {
      id: 'products',
      title: 'Productos',
      icon: 'bi-box-seam',
      desc: 'Administrar inventario y detalles de los productos disponibles.',
      action: () => onNavigateSection('products')
    },
    {
      id: 'categories',
      title: 'Categorías',
      icon: 'bi-tags',
      desc: 'Organizar productos en categorías para facilitar su navegación.',
      action: () => onNavigateSection('categories')
    },
    {
      id: 'users',
      title: 'Usuarios',
      icon: 'bi-people',
      desc: 'Gestión de cuentas de usuario y sus roles dentro del sistema.',
      action: () => onNavigateSection('users')
    },
    {
      id: 'delivery',
      title: 'Delivery',
      icon: 'bi-truck',
      desc: 'Despachos, seguimiento en ruta y asignación de repartidores.',
      action: () => onNavigateSection('delivery')
    },
    {
      id: 'payments',
      title: 'Pagos',
      icon: 'bi-credit-card-2-front',
      desc: 'Auditoría de transacciones Webpay, comprobantes y estado de pago.',
      action: () => onNavigateSection('payments')
    },
    {
      id: 'suppliers',
      title: 'Proveedores',
      icon: 'bi-buildings',
      desc: 'Directorio comercial, RUT, contactos y abastecimiento.',
      action: () => onNavigateSection('suppliers')
    },
    {
      id: 'notifications',
      title: 'Notificaciones',
      icon: 'bi-bell',
      desc: 'Envío de alertas de pedidos, promociones y mensajes a clientes.',
      action: () => onNavigateSection('notifications')
    },
    {
      id: 'reports',
      title: 'Reportes',
      icon: 'bi-bar-chart-line',
      desc: 'Generación de informes detallados sobre las operaciones del sistema.',
      action: () => onNavigateSection('reports')
    },
    {
      id: 'profile',
      title: 'Perfil',
      icon: 'bi-person',
      desc: 'Administración de la información personal y configuraciones de cuenta.',
      action: () => onNavigateSection('profile')
    },
    {
      id: 'shop',
      title: 'Tienda',
      icon: 'bi-shop',
      desc: 'Visualiza tu tienda en tiempo real, visualiza los reportes de los usuarios.',
      action: onNavigateToShop
    }
  ];

  return (
    <div className="p-4" data-testid="admin-dashboard-view">
      {/* Título y subtítulo exacto de la Figura 9 */}
      <div className="mb-4">
        <h3 className="fw-bold text-dark mb-0">Dashboard</h3>
        <small className="text-secondary">Resumen de las actividades diarias</small>
      </div>

      {/* ── 3 Tarjetas KPI superiores de la Figura 9 ── */}
      <div className="row g-3 mb-4">
        {/* KPI 1: Compras (Azul) */}
        <div className="col-12 col-md-4">
          <div className="kpi-box-blue h-100 d-flex flex-column justify-content-between">
            <div className="d-flex align-items-center gap-3 mb-2">
              <i className="bi bi-cart3 fs-1"></i>
              <div>
                <span className="d-block text-white-50 small fw-semibold">Compras</span>
                <span className="fs-3 fw-bold">{Number(totalOrders).toLocaleString('es-CL')}</span>
              </div>
            </div>
            <small className="text-white-50">Total registrado en el backend</small>
          </div>
        </div>

        {/* KPI 2: Productos (Verde) */}
        <div className="col-12 col-md-4">
          <div className="kpi-box-green h-100 d-flex flex-column justify-content-between">
            <div className="d-flex align-items-center gap-3 mb-2">
              <i className="bi bi-box-seam fs-1"></i>
              <div>
                <span className="d-block text-white-50 small fw-semibold">Productos</span>
                <span className="fs-3 fw-bold">{Number(totalProducts).toLocaleString('es-CL')}</span>
              </div>
            </div>
            <small className="text-white-50">Inventario actual: {inventoryStock}</small>
          </div>
        </div>

        {/* KPI 3: Usuarios (Amarillo) */}
        <div className="col-12 col-md-4">
          <div className="kpi-box-yellow h-100 d-flex flex-column justify-content-between">
            <div className="d-flex align-items-center gap-3 mb-2">
              <i className="bi bi-people fs-1"></i>
              <div>
                <span className="d-block text-white-50 small fw-semibold">Usuarios</span>
                <span className="fs-3 fw-bold">{Number(totalUsers).toLocaleString('es-CL')}</span>
              </div>
            </div>
            <small className="text-white-50">Usuarios registrados</small>
          </div>
        </div>
      </div>

      {/* ── 8 Tarjetas de Módulos exactas de la Figura 9 ── */}
      <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
        {modules.map((mod) => (
          <div className="col" key={mod.id}>
            <div
              className="simple-card p-4 h-100 text-center cursor-pointer"
              style={{ cursor: 'pointer', transition: 'border-color 0.15s' }}
              onClick={mod.action}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#0d6efd')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#e5e7eb')}
            >
              <div className="mb-2 text-primary fs-2">
                <i className={`bi ${mod.icon}`}></i>
              </div>
              <h6 className="fw-bold text-dark mb-2">{mod.title}</h6>
              <p className="text-secondary small mb-0" style={{ fontSize: '0.8rem' }}>
                {mod.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

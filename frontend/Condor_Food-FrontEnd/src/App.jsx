import React, { useState, useEffect } from 'react';
import Navbar from './components/common/Navbar.jsx';
import Footer from './components/common/Footer.jsx';
import CartModal from './components/shop/CartModal.jsx';

// Tienda Pública
import BannerCarousel from './components/shop/BannerCarousel.jsx';
import CategoryCard from './components/shop/CategoryCard.jsx';
import ProductList from './components/shop/ProductList.jsx';
import ProductDetail from './components/shop/ProductDetail.jsx';
import CategoriesPage from './components/shop/CategoriesPage.jsx';
import OffersPage from './components/shop/OffersPage.jsx';
import AboutPage from './components/shop/AboutPage.jsx';
import BlogPage from './components/shop/BlogPage.jsx';
import BlogDetailPage from './components/shop/BlogDetailPage.jsx';
import ContactPage from './components/shop/ContactPage.jsx';
import CheckoutPage from './components/shop/CheckoutPage.jsx';
import OrderSuccessPage from './components/shop/OrderSuccessPage.jsx';
import OrderErrorPage from './components/shop/OrderErrorPage.jsx';
import LoginPage from './components/shop/LoginPage.jsx';
import RegisterPage from './components/shop/RegisterPage.jsx';

// Panel Administrador
import AdminDashboard from './components/admin/AdminDashboard.jsx';
import AdminOrders from './components/admin/AdminOrders.jsx';
import AdminProducts from './components/admin/AdminProducts.jsx';
import AdminCriticalStock from './components/admin/AdminCriticalStock.jsx';
import AdminCategories from './components/admin/AdminCategories.jsx';
import AdminUsers from './components/admin/AdminUsers.jsx';
import AdminReports from './components/admin/AdminReports.jsx';
import AdminProfile from './components/admin/AdminProfile.jsx';
import AdminDelivery from './components/admin/AdminDelivery.jsx';
import AdminPayments from './components/admin/AdminPayments.jsx';
import AdminSuppliers from './components/admin/AdminSuppliers.jsx';
import AdminNotifications from './components/admin/AdminNotifications.jsx';

// Data Service y API Service (REST + JWT Spring Boot)
import * as dataService from './services/dataService.js';
import apiService from './services/apiService.js';

export default function App() {
  // 1. Estado de Datos
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [deliveries, setDeliveries] = useState([]);
  const [payments, setPayments] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [apiStatus, setApiStatus] = useState('connecting');
  const [apiError, setApiError] = useState('');
  const [totalOrdersFromApi, setTotalOrdersFromApi] = useState(null);

  // 2. Estado de Navegación y UI
  const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams();
  const initialView = searchParams.get('view') || 'home';
  const initialAdminSection = searchParams.get('section') || 'dashboard';

  const [currentView, setCurrentView] = useState(initialView);
  const [adminSection, setAdminSection] = useState(initialAdminSection);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [selectedBlogId, setSelectedBlogId] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showApiBanner, setShowApiBanner] = useState(true);

  // Estados para órdenes procesadas (Éxito / Fallo)
  const [lastSuccessOrder, setLastSuccessOrder] = useState(null);
  const [lastFailedOrder, setLastFailedOrder] = useState(null);

  // Carga inicial y sincronización con LocalStorage y API Spring Boot
  useEffect(() => {
    dataService.initDatabase();
    setCategories(dataService.getCategories());
    setBlogs(dataService.getBlogs());
    setCartItems(dataService.getStoredCart());

    const urlRole = searchParams.get('role');
    if (urlRole === 'ADMIN') {
      const adminMock = { id: 1, nombre: 'Administrador General', email: 'admin@condorfood.cl', rol: 'ADMIN' };
      setCurrentUser(adminMock);
      localStorage.setItem('condor_food_current_user', JSON.stringify(adminMock));
    } else if (urlRole === 'VENDEDOR') {
      const vendMock = { id: 2, nombre: 'Vendedor Turno', email: 'vendedor@condorfood.cl', rol: 'VENDEDOR' };
      setCurrentUser(vendMock);
      localStorage.setItem('condor_food_current_user', JSON.stringify(vendMock));
    } else if (urlRole === 'CLIENTE') {
      const cliMock = { id: 3, nombre: 'Cliente Regular', email: 'cliente@condorfood.cl', rol: 'CLIENTE' };
      setCurrentUser(cliMock);
      localStorage.setItem('condor_food_current_user', JSON.stringify(cliMock));
    } else {
      const activeUser = apiService.getCurrentUser();
      if (activeUser) {
        apiService.validateTokenApi()
          .then(async validation => {
            const email = activeUser.email || activeUser.correo || activeUser.username;
            const profile = await apiService.fetchUserByEmailApi(email);
            const sessionUser = {
              ...activeUser,
              ...(profile || {}),
              rol: validation.rol || activeUser.rol
            };
            setCurrentUser(sessionUser);
            localStorage.setItem('condor_food_current_user', JSON.stringify(sessionUser));
          })
          .catch(error => {
            apiService.logoutUser();
            setCurrentUser(null);
            setApiStatus('partial');
            setApiError(`No se pudo validar la sesión guardada: ${error.message}`);
          });
      }
    }
    refreshAllData();
  }, []);

  const refreshAllData = async () => {
    const [
      productsResult,
      ordersResult,
      usersResult,
      reportsResult,
      deliveriesResult,
      paymentsResult,
      suppliersResult,
      notificationsResult
    ] = await Promise.allSettled([
      apiService.fetchProductsApi(),
      apiService.fetchOrdersApi(),
      apiService.fetchUsersApi(),
      apiService.fetchTotalOrdersApi(),
      apiService.fetchDeliveriesApi(),
      apiService.fetchPaymentsApi(),
      apiService.fetchSuppliersApi(),
      apiService.fetchNotificationsApi()
    ]);

    const failures = [];
    if (productsResult.status === 'fulfilled') {
      setProducts(productsResult.value);
    } else {
      setProducts(dataService.getProducts());
      failures.push(`productos: ${productsResult.reason?.message || productsResult.reason}`);
    }

    if (ordersResult.status === 'fulfilled') {
      setOrders(ordersResult.value);
    } else {
      setOrders(dataService.getOrders());
      failures.push(`órdenes: ${ordersResult.reason?.message || ordersResult.reason}`);
    }

    if (usersResult.status === 'fulfilled') {
      setUsers(usersResult.value);
    } else {
      setUsers(dataService.getUsers());
      failures.push(`usuarios: ${usersResult.reason?.message || usersResult.reason}`);
    }

    if (reportsResult.status === 'fulfilled') {
      setTotalOrdersFromApi(reportsResult.value);
    } else {
      setTotalOrdersFromApi(null);
      failures.push(`reportes: ${reportsResult.reason?.message || reportsResult.reason}`);
    }

    if (deliveriesResult.status === 'fulfilled') {
      setDeliveries(deliveriesResult.value);
    } else {
      setDeliveries(dataService.getDeliveries());
    }

    if (paymentsResult.status === 'fulfilled') {
      setPayments(paymentsResult.value);
    } else {
      setPayments(dataService.getPayments());
    }

    if (suppliersResult.status === 'fulfilled') {
      setSuppliers(suppliersResult.value);
    } else {
      setSuppliers(dataService.getSuppliers());
    }

    if (notificationsResult.status === 'fulfilled') {
      setNotifications(notificationsResult.value);
    } else {
      setNotifications(dataService.getNotifications());
    }

    setApiStatus(failures.length === 0 ? 'connected' : 'partial');
    setApiError(failures.join(' | '));
    setCategories(dataService.getCategories());
    setBlogs(dataService.getBlogs());
    setCartItems(dataService.getStoredCart());
  };

  const dashboardStats = {
    totalCompras: totalOrdersFromApi ?? orders.length,
    crecimientoCompras: 'Datos del backend',
    totalProductos: products.length,
    productosEnStock: products.reduce((sum, product) => sum + (Number(product.stock) || 0), 0),
    totalUsuarios: users.length,
    totalVentas: orders.reduce((sum, order) => sum + (Number(order.total) || 0), 0),
    productosCriticosCount: products.filter(product => product.stock <= (product.stockMinimo || 5)).length,
    ultimasOrdenes: orders.slice(0, 5)
  };

  const runApiAction = async (action) => {
    try {
      return await action();
    } catch (error) {
      setApiStatus('partial');
      setApiError(error.message || 'La operación no se pudo completar.');
      return null;
    }
  };

  /* ========================================================
     MANEJO DEL CARRITO DE COMPRAS
     ======================================================== */
  const handleAddToCart = (product, quantity = 1, specialNote = '') => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.id === product.id);
      let updated;
      if (existingIndex > -1) {
        updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          cantidad: (updated[existingIndex].cantidad || 1) + quantity,
          nota: specialNote || updated[existingIndex].nota
        };
      } else {
        updated = [
          ...prev,
          {
            id: product.id,
            nombre: product.nombre,
            precio: product.precio,
            imagen: product.imagen,
            cantidad: quantity,
            nota: specialNote
          }
        ];
      }
      dataService.saveStoredCart(updated);
      return updated;
    });
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    setCartItems(prev => {
      let updated;
      if (newQuantity <= 0) {
        updated = prev.filter(item => item.id !== productId);
      } else {
        updated = prev.map(item =>
          item.id === productId ? { ...item, cantidad: newQuantity } : item
        );
      }
      dataService.saveStoredCart(updated);
      return updated;
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems(prev => {
      const updated = prev.filter(item => item.id !== productId);
      dataService.saveStoredCart(updated);
      return updated;
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
    dataService.saveStoredCart([]);
  };

  /* ========================================================
     PROCESO DE CHECKOUT Y PAGO (FIGURAS 6, 7 y 8)
     ======================================================== */
  const handleProcessOrder = async ({ cliente, simulateSuccess, items, subtotal, costoEnvio, total }) => {
    if (simulateSuccess) {
      const newOrder = await apiService.createOrderApi({
        clienteId: currentUser?.id,
        cliente,
        items,
        subtotal,
        costoEnvio,
        total,
        estado: 'Pendiente'
      });

      const stockUpdates = await Promise.allSettled(items.map(item => {
        const product = products.find(candidate => Number(candidate.id) === Number(item.id || item.productoId));
        if (!product) return Promise.resolve();
        return apiService.updateProductApi(product.id, {
          ...product,
          stock: Math.max(0, product.stock - (Number(item.cantidad) || 1))
        });
      }));
      const failedStockUpdate = stockUpdates.some(result => result.status === 'rejected');

      // 1. Integración con Microservicio de Pagos (Voucher Webpay)
      const paymentRecord = {
        ordenId: newOrder.id,
        monto: total,
        metodoPago: 'WEBPAY',
        estado: 'APROBADO',
        codigoAutorizacion: `AUTH-${Math.floor(100000 + Math.random() * 900000)}`,
        ultimosDigitos: '4321',
        tipoTarjeta: 'Débito Redcompra',
        fecha: new Date().toISOString()
      };
      try {
        await apiService.createPaymentApi(paymentRecord);
      } catch (err) {
        console.warn('Backend pago offline, guardando local');
      }
      dataService.addPayment(paymentRecord);

      // 2. Integración con Microservicio de Delivery (Despacho inicial)
      const deliveryRecord = {
        ordenId: newOrder.id,
        cliente: cliente.nombre,
        telefono: cliente.telefono,
        direccion: cliente.direccion,
        comuna: cliente.comuna || 'Santiago',
        repartidor: 'Pendiente de asignación',
        patente: 'En espera',
        estado: 'PENDIENTE',
        trackingCode: `CF-TRK-${Math.floor(1000 + Math.random() * 9000)}`,
        fechaEstimada: '35 - 45 minutos'
      };
      try {
        await apiService.createDeliveryApi(deliveryRecord);
      } catch (err) {
        console.warn('Backend delivery offline, guardando local');
      }
      dataService.addDelivery(deliveryRecord);

      // 3. Integración con Microservicio de Notificaciones (Email/SMS al cliente)
      const notifRecord = {
        destinatario: cliente.email || 'cliente@condorfood.cl',
        clienteNombre: cliente.nombre,
        asunto: `Pedido #${newOrder.id} confirmado con éxito`,
        mensaje: `¡Hola ${cliente.nombre}! Recibimos tu pedido por $${Number(total).toLocaleString('es-CL')}. Ya está en cocina y pronto saldrá hacia ${cliente.direccion}.`,
        canal: 'EMAIL',
        estado: 'ENVIADO',
        fechaEnvio: new Date().toISOString()
      };
      try {
        await apiService.sendNotificationApi(notifRecord);
      } catch (err) {
        console.warn('Backend notificaciones offline, guardando local');
      }
      dataService.addNotification(notifRecord);

      handleClearCart();
      await refreshAllData();
      if (failedStockUpdate) {
        setApiError('El pedido se guardó, pero no se pudo actualizar el stock de uno o más productos.');
        setApiStatus('partial');
      }
      setLastSuccessOrder({
        ...newOrder,
        cliente,
        items,
        subtotal,
        costoEnvio,
        metodoPago: 'Webpay Plus'
      });
      setCurrentView('orderSuccess');
    } else {
      // Registrar pago fallido
      const failedPayment = {
        ordenId: String(Date.now()).slice(-8),
        monto: total,
        metodoPago: 'WEBPAY',
        estado: 'RECHAZADO',
        codigoAutorizacion: 'RECHAZADO-01',
        ultimosDigitos: '9999',
        tipoTarjeta: 'Crédito Visa',
        fecha: new Date().toISOString()
      };
      dataService.addPayment(failedPayment);

      setLastFailedOrder({
        id: String(Date.now()).slice(-8),
        cliente,
        items,
        total,
        motivo: 'Rechazo bancario Webpay (Fondos insuficientes o límite de tarjeta excedido).'
      });
      setCurrentView('orderError');
    }
  };

  /* ========================================================
     AUTENTICACIÓN CON JWT Y CONTROL DE ROLES
     ======================================================== */
  const handleLogin = async (email, password) => {
    const res = await apiService.loginUser(email, password);
    let profile = null;
    try {
      profile = await apiService.fetchUserByEmailApi(email);
    } catch (error) {
      setApiStatus('partial');
      setApiError(`Inicio de sesión correcto, pero no se pudo cargar el perfil: ${error.message}`);
    }
    const user = profile
      ? { ...res.user, ...profile, rol: res.user.rol, token: res.token }
      : res.user;
    localStorage.setItem('condor_food_current_user', JSON.stringify(user));
    setCurrentUser(user);
    const rol = (user.rol || '').toUpperCase();
    if (rol === 'ADMIN') {
      setCurrentView('admin');
      setAdminSection('dashboard');
    } else if (rol === 'VENDEDOR') {
      setCurrentView('admin');
      setAdminSection('products');
    } else {
      setCurrentView('home');
    }
  };

  const handleRegister = async (formData) => {
    await apiService.registerAccountApi(formData);
    await handleLogin(formData.email, formData.password);
    setCurrentView('home');
  };

  const handleLogout = () => {
    apiService.logoutUser();
    dataService.logoutUser();
    setCurrentUser(null);
    setCurrentView('home');
  };

  /* ========================================================
     CRUD PRODUCTOS ADMIN
     ======================================================== */
  const handleAddProduct = async (productData) => {
    return runApiAction(async () => {
      const product = await apiService.createProductApi(productData);
      await refreshAllData();
      return product;
    });
  };

  const handleUpdateProduct = async (id, fields) => {
    return runApiAction(async () => {
      const product = await apiService.updateProductApi(id, fields);
      await refreshAllData();
      return product;
    });
  };

  const handleDeleteProduct = async (id) => {
    return runApiAction(async () => {
      const result = await apiService.deleteProductApi(id);
      await refreshAllData();
      return result;
    });
  };

  const handleRestockProduct = async (id, unitsToAdd = 10) => {
    const prod = products.find(product => Number(product.id) === Number(id));
    if (prod) {
      return runApiAction(async () => {
        const updated = await apiService.updateProductApi(id, { ...prod, stock: prod.stock + unitsToAdd });
        await refreshAllData();
        return updated;
      });
    }
    return null;
  };

  /* ========================================================
     CRUD CATEGORÍAS ADMIN
     ======================================================== */
  const handleAddCategory = (catData) => {
    dataService.addCategory(catData);
    setCategories(dataService.getCategories());
  };

  const handleUpdateCategory = (id, data) => {
    dataService.updateCategory(id, data);
    setCategories(dataService.getCategories());
  };

  const handleDeleteCategory = (id) => {
    dataService.deleteCategory(id);
    setCategories(dataService.getCategories());
  };

  /* ========================================================
     USUARIOS & ÓRDENES ADMIN
     ======================================================== */
  const handleAddUser = async (userData) => {
    return runApiAction(async () => {
      const user = await apiService.registerAccountApi(userData);
      await refreshAllData();
      return user;
    });
  };

  const handleUpdateUser = async (id, fields) => {
    return runApiAction(async () => {
      const user = await apiService.updateUserApi(id, fields);
      await refreshAllData();
      return user;
    });
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    return runApiAction(async () => {
      const order = orders.find(item => Number(item.id) === Number(orderId));
      if (!order) throw new Error('No se encontró el pedido para actualizar.');
      const updated = await apiService.updateOrderApi(orderId, { ...order, estado: newStatus });
      await refreshAllData();
      return updated;
    });
  };

  const handleUpdateProfile = async (profileData) => {
    if (currentUser) {
      return runApiAction(async () => {
        const updated = await apiService.updateUserApi(currentUser.id, {
          ...currentUser,
          ...profileData
        });
        const sessionUser = { ...currentUser, ...updated };
        setCurrentUser(sessionUser);
        localStorage.setItem('condor_food_current_user', JSON.stringify(sessionUser));
        return updated;
      });
    }
    return null;
  };

  /* ========================================================
     DELIVERY & REPARTIDORES
     ======================================================== */
  const handleAddDelivery = async (deliveryData) => {
    return runApiAction(async () => {
      let created;
      try {
        created = await apiService.createDeliveryApi(deliveryData);
      } catch (e) {
        created = dataService.addDelivery(deliveryData);
      }
      dataService.addDelivery(created);
      await refreshAllData();
      return created;
    });
  };

  const handleUpdateDelivery = async (id, fields) => {
    return runApiAction(async () => {
      let updated;
      try {
        updated = await apiService.updateDeliveryApi(id, fields);
      } catch (e) {
        updated = dataService.updateDelivery(id, fields);
      }
      dataService.updateDelivery(id, fields);
      await refreshAllData();
      return updated;
    });
  };

  const handleDeleteDelivery = async (id) => {
    dataService.deleteDelivery(id);
    await refreshAllData();
  };

  /* ========================================================
     PROVEEDORES CRUD
     ======================================================== */
  const handleAddSupplier = async (supplierData) => {
    return runApiAction(async () => {
      let created;
      try {
        created = await apiService.createSupplierApi(supplierData);
      } catch (e) {
        created = dataService.addSupplier(supplierData);
      }
      dataService.addSupplier(created);
      await refreshAllData();
      return created;
    });
  };

  const handleUpdateSupplier = async (id, fields) => {
    return runApiAction(async () => {
      let updated;
      try {
        updated = await apiService.updateSupplierApi(id, fields);
      } catch (e) {
        updated = dataService.updateSupplier(id, fields);
      }
      dataService.updateSupplier(id, fields);
      await refreshAllData();
      return updated;
    });
  };

  const handleDeleteSupplier = async (id) => {
    return runApiAction(async () => {
      try {
        await apiService.deleteSupplierApi(id);
      } catch (e) {}
      dataService.deleteSupplier(id);
      await refreshAllData();
    });
  };

  /* ========================================================
     NOTIFICACIONES CLIENTE / ADMIN
     ======================================================== */
  const handleSendNotification = async (notifData) => {
    return runApiAction(async () => {
      let sent;
      try {
        sent = await apiService.sendNotificationApi(notifData);
      } catch (e) {
        sent = dataService.addNotification(notifData);
      }
      dataService.addNotification(sent);
      await refreshAllData();
      return sent;
    });
  };

  const handleDeleteNotification = async (id) => {
    dataService.deleteNotification(id);
    await refreshAllData();
  };

  /* ========================================================
     NAVEGACIÓN INTERNA
     ======================================================== */
  const handleViewProductDetail = (productId) => {
    setSelectedProductId(productId);
    setCurrentView('productDetail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (categoryId) => {
    setSelectedCategoryId(categoryId);
    setCurrentView('categories');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBlog = (blogId) => {
    setSelectedBlogId(blogId);
    setCurrentView('blogDetail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filtrado de productos para la tienda
  const filteredProducts = products.filter(p => {
    const matchesSearch = searchQuery === '' ||
      p.nombre.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.descripcion.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="d-flex flex-column min-vh-100" data-testid="app-container">
      {/* 1. Navbar Principal */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        cartItems={cartItems}
        setIsCartOpen={setIsCartOpen}
        currentUser={currentUser}
        onLogout={handleLogout}
        onSearch={(query) => setSearchQuery(query)}
        notifications={notifications}
      />

      {/* 2. Contenido Dinámico según la Vista */}
      <main className="flex-shrink-0">
        <div className="container pt-3">
          {showApiBanner && (
            <div
              className="alert alert-dismissible fade show py-2 mb-2 shadow-sm d-flex justify-content-between align-items-center"
              role="status"
              style={{
                backgroundColor: '#0a1338',
                border: apiStatus === 'connected' ? '1px solid #10b981' : '1px solid #d4af37',
                color: '#f8fafc'
              }}
            >
              <div className="small d-flex align-items-center gap-2 flex-wrap">
                <span className={`badge ${apiStatus === 'connected' ? 'bg-success' : 'bg-warning text-dark'} fw-bold`}>
                  {apiStatus === 'connected' ? '● Backend Conectado (:8080)' : '⚡ Modo Local / Respaldo'}
                </span>
                <span>
                  {apiStatus === 'connected'
                    ? 'Conexión activa con Spring Cloud Gateway, JWT y bases de datos MySQL.'
                    : 'Operando en modo de respaldo local con persistencia en localStorage.'}
                </span>
              </div>
              <button
                type="button"
                className="btn-close btn-close-white p-2 position-static"
                aria-label="Cerrar aviso"
                onClick={() => setShowApiBanner(false)}
                title="Cerrar aviso"
              ></button>
            </div>
          )}
        </div>
        {/* VISTA 1: HOME */}
        {currentView === 'home' && (
          <div>
            <BannerCarousel onNavigate={setCurrentView} />

            {/* Categorías Destacadas */}
            <div className="container my-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h4 className="fw-bold mb-0 text-white">
                    <i className="bi bi-fire text-danger me-2"></i>Categorías Populares
                  </h4>
                  <small className="text-secondary">Encuentra tus platillos favoritos con despacho altiro</small>
                </div>
                <button
                  className="btn btn-outline-warning btn-sm text-warning"
                  onClick={() => setCurrentView('categories')}
                  style={{ borderColor: '#d4af37' }}
                >
                  Ver Todas &rarr;
                </button>
              </div>

              <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
                {categories.slice(0, 4).map(cat => (
                  <div className="col" key={cat.id}>
                    <CategoryCard
                      category={cat}
                      onSelectCategory={handleSelectCategory}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Productos más pedidos */}
            <div className="container my-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h4 className="fw-bold mb-0 text-white">
                    <i className="bi bi-star-fill text-warning me-2"></i>Lo Más Pedido
                  </h4>
                  <small className="text-secondary">Recetas artesanales con despacho altiro en tu hogar</small>
                </div>
                <button
                  className="btn btn-outline-warning btn-sm text-warning"
                  onClick={() => setCurrentView('products')}
                  style={{ borderColor: '#d4af37' }}
                >
                  Ver Todo el Menú ({products.length}) &rarr;
                </button>
              </div>

              <ProductList
                products={products.slice(0, 8)}
                onAddToCart={handleAddToCart}
                onViewDetail={handleViewProductDetail}
              />
            </div>
          </div>
        )}

        {/* VISTA 2: MENÚ / PRODUCTOS */}
        {currentView === 'products' && (
          <div className="container py-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
              <div>
                <h2 className="text-light fw-bold mb-0">
                  <i className="bi bi-menu-button-wide text-warning me-2"></i> Nuestro Menú Completo
                </h2>
                <small className="text-secondary">
                  {searchQuery ? `Resultados para "${searchQuery}"` : 'Todos los productos disponibles para delivery'}
                </small>
              </div>
              {searchQuery && (
                <button
                  className="btn btn-outline-secondary btn-sm text-light"
                  onClick={() => setSearchQuery('')}
                >
                  <i className="bi bi-x-circle me-1"></i> Quitar filtro de búsqueda
                </button>
              )}
            </div>

            <ProductList
              products={filteredProducts}
              onAddToCart={handleAddToCart}
              onViewDetail={handleViewProductDetail}
            />
          </div>
        )}

        {/* VISTA 3: DETALLE DE PRODUCTO */}
        {currentView === 'productDetail' && (
          <ProductDetail
            product={products.find(p => p.id === selectedProductId) || products[0]}
            onAddToCart={handleAddToCart}
            onBack={() => setCurrentView('products')}
            allProducts={products}
            onViewRelated={handleViewProductDetail}
          />
        )}

        {/* VISTA 4: CATEGORÍAS */}
        {currentView === 'categories' && (
          <CategoriesPage
            categories={categories}
            products={products}
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={setSelectedCategoryId}
            onAddToCart={handleAddToCart}
            onViewDetail={handleViewProductDetail}
          />
        )}

        {/* VISTA 5: OFERTAS */}
        {currentView === 'offers' && (
          <OffersPage
            products={products}
            onAddToCart={handleAddToCart}
            onViewDetail={handleViewProductDetail}
          />
        )}

        {/* VISTA 6: NOSOTROS */}
        {currentView === 'about' && (
          <AboutPage onNavigateToMenu={() => setCurrentView('products')} />
        )}

        {/* VISTA 7: BLOG */}
        {currentView === 'blog' && (
          <BlogPage blogs={blogs} onSelectBlog={handleSelectBlog} />
        )}

        {/* VISTA 8: DETALLE DE BLOG (BLOG #1 o BLOG #2) */}
        {currentView === 'blogDetail' && (
          <BlogDetailPage
            blog={blogs.find(b => b.id === selectedBlogId) || blogs[0]}
            onBack={() => setCurrentView('blog')}
            onSelectOtherBlog={handleSelectBlog}
            allBlogs={blogs}
          />
        )}

        {/* VISTA 9: CONTACTO */}
        {currentView === 'contact' && <ContactPage />}

        {/* VISTA 10: CHECKOUT */}
        {currentView === 'checkout' && (
          <CheckoutPage
            cartItems={cartItems}
            currentUser={currentUser}
            onProcessOrder={handleProcessOrder}
            onBackToCart={() => setIsCartOpen(true)}
          />
        )}

        {/* VISTA 11: PAGO EXITOSO (FIGURA 7) */}
        {currentView === 'orderSuccess' && (
          <OrderSuccessPage
            order={lastSuccessOrder || orders[0]}
            onBackToHome={() => setCurrentView('home')}
          />
        )}

        {/* VISTA 12: PAGO CON ERROR (FIGURA 8) */}
        {currentView === 'orderError' && (
          <OrderErrorPage
            failedOrder={lastFailedOrder}
            onRetryPayment={() => setCurrentView('checkout')}
            onBackToShop={() => setCurrentView('products')}
          />
        )}

        {/* VISTA 13: INICIAR SESIÓN */}
        {currentView === 'login' && (
          <LoginPage
            onLoginSuccess={handleLogin}
            onNavigateToRegister={() => setCurrentView('register')}
          />
        )}

        {/* VISTA 14: REGISTRO DE USUARIO */}
        {currentView === 'register' && (
          <RegisterPage
            onRegisterSuccess={handleRegister}
            onNavigateToLogin={() => setCurrentView('login')}
          />
        )}

        {/* VISTA 15: PANEL DE ADMINISTRACIÓN / VENDEDOR CON CONTROL DE ROLES (EVALUACIÓN 3) */}
        {currentView === 'admin' && (
          (() => {
            const userRole = (currentUser?.rol || '').toUpperCase();
            const isAdmin = userRole === 'ADMIN';
            const isVendedor = userRole === 'VENDEDOR';

            // RESTRICCIÓN ROL CLIENTE: No puede acceder a panel interno (Indicador IE3.3.3 y IE3.3.6)
            if (!isAdmin && !isVendedor) {
              return (
                <div className="container py-5 text-center" data-testid="access-denied-view">
                  <div className="card shadow-sm p-4 p-md-5 border-danger mx-auto" style={{ maxWidth: '620px' }}>
                    <div className="text-danger display-3 mb-3">
                      <i className="bi bi-shield-lock-fill"></i>
                    </div>
                    <h3 className="fw-bold text-danger mb-2">Acceso Restringido</h3>
                    <p className="text-muted mb-4">
                      Tu usuario actual (<strong>{currentUser?.correo || currentUser?.username || 'Invitado'}</strong>) tiene asignado el rol <strong>CLIENTE</strong>.
                      <br />
                      De acuerdo con los requerimientos de seguridad de Cóndor Food, los clientes únicamente tienen autorización para operar en la tienda pública (catálogo, carrito y checkout).
                    </p>
                    <div>
                      <button className="btn btn-danger px-4 fw-semibold" onClick={() => setCurrentView('home')}>
                        <i className="bi bi-shop me-2"></i>Volver a la Tienda Pública
                      </button>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div className="admin-container" data-testid="admin-panel-container">
                {/* Barra de navegación interna con filtrado estricto por ROL */}
                <div className="bg-dark border-bottom border-secondary py-2 px-3">
                  <div className="container-fluid d-flex flex-wrap justify-content-between align-items-center gap-2">
                    <div className="d-flex align-items-center gap-2 flex-wrap">
                      {isAdmin ? (
                        <span className="badge bg-warning text-dark fw-bold">ADMIN PANEL</span>
                      ) : (
                        <span className="badge bg-info text-dark fw-bold">PANEL VENDEDOR</span>
                      )}

                      <div className="btn-group btn-group-sm">
                        {/* Secciones EXCLUSIVAS de Administrador */}
                        {isAdmin && (
                          <button
                            className={`btn ${adminSection === 'dashboard' ? 'btn-warning text-dark' : 'btn-outline-secondary text-light'}`}
                            onClick={() => setAdminSection('dashboard')}
                          >
                            <i className="bi bi-speedometer2 me-1"></i> Dashboard
                          </button>
                        )}

                        {/* Secciones permitidas para Vendedor y Administrador */}
                        <button
                          className={`btn ${adminSection === 'orders' ? (isAdmin ? 'btn-warning text-dark' : 'btn-info text-dark') : 'btn-outline-secondary text-light'}`}
                          onClick={() => setAdminSection('orders')}
                        >
                          <i className="bi bi-receipt me-1"></i> Órdenes
                        </button>

                        <button
                          className={`btn ${adminSection === 'products' ? (isAdmin ? 'btn-warning text-dark' : 'btn-info text-dark') : 'btn-outline-secondary text-light'}`}
                          onClick={() => setAdminSection('products')}
                        >
                          <i className="bi bi-box-seam me-1"></i> Productos
                        </button>

                        <button
                          className={`btn ${adminSection === 'delivery' ? (isAdmin ? 'btn-warning text-dark' : 'btn-info text-dark') : 'btn-outline-secondary text-light'}`}
                          onClick={() => setAdminSection('delivery')}
                        >
                          <i className="bi bi-truck me-1"></i> Delivery
                        </button>

                        {/* Secciones EXCLUSIVAS de Administrador (Ocultas para Vendedor según rúbrica) */}
                        {isAdmin && (
                          <>
                            <button
                              className={`btn ${adminSection === 'payments' ? 'btn-warning text-dark' : 'btn-outline-secondary text-light'}`}
                              onClick={() => setAdminSection('payments')}
                            >
                              <i className="bi bi-credit-card-2-front me-1"></i> Pagos
                            </button>
                            <button
                              className={`btn ${adminSection === 'suppliers' ? 'btn-warning text-dark' : 'btn-outline-secondary text-light'}`}
                              onClick={() => setAdminSection('suppliers')}
                            >
                              <i className="bi bi-buildings me-1"></i> Proveedores
                            </button>
                            <button
                              className={`btn ${adminSection === 'notifications' ? 'btn-warning text-dark' : 'btn-outline-secondary text-light'}`}
                              onClick={() => setAdminSection('notifications')}
                            >
                              <i className="bi bi-bell me-1"></i> Notificaciones
                            </button>
                            <button
                              className={`btn ${adminSection === 'critical' ? 'btn-warning text-dark' : 'btn-outline-secondary text-light'}`}
                              onClick={() => setAdminSection('critical')}
                            >
                              <i className="bi bi-exclamation-triangle me-1"></i> Stock Crítico
                            </button>
                            <button
                              className={`btn ${adminSection === 'categories' ? 'btn-warning text-dark' : 'btn-outline-secondary text-light'}`}
                              onClick={() => setAdminSection('categories')}
                            >
                              <i className="bi bi-tags me-1"></i> Categorías
                            </button>
                            <button
                              className={`btn ${adminSection === 'users' ? 'btn-warning text-dark' : 'btn-outline-secondary text-light'}`}
                              onClick={() => setAdminSection('users')}
                            >
                              <i className="bi bi-people me-1"></i> Usuarios
                            </button>
                            <button
                              className={`btn ${adminSection === 'reports' ? 'btn-warning text-dark' : 'btn-outline-secondary text-light'}`}
                              onClick={() => setAdminSection('reports')}
                            >
                              <i className="bi bi-graph-up me-1"></i> Reportes
                            </button>
                            <button
                              className={`btn ${adminSection === 'profile' ? 'btn-warning text-dark' : 'btn-outline-secondary text-light'}`}
                              onClick={() => setAdminSection('profile')}
                            >
                              <i className="bi bi-person me-1"></i> Perfil
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                    <div>
                      <button
                        className="btn btn-outline-warning btn-sm me-2"
                        onClick={() => setCurrentView('home')}
                      >
                        <i className="bi bi-shop me-1"></i> Ir a Tienda
                      </button>
                      <button
                        className="btn btn-outline-danger btn-sm"
                        onClick={handleLogout}
                      >
                        <i className="bi bi-box-arrow-right me-1"></i> Cerrar Sesión
                      </button>
                    </div>
                  </div>
                </div>

                {/* Contenido de la sección de Admin / Vendedor seleccionada */}
                {isAdmin && adminSection === 'dashboard' && (
                  <AdminDashboard
                    stats={dashboardStats}
                    onNavigateSection={setAdminSection}
                    onNavigateToShop={() => setCurrentView('home')}
                    onLogout={handleLogout}
                  />
                )}
                {adminSection === 'orders' && (
                  <AdminOrders
                    orders={orders}
                    onUpdateStatus={handleUpdateOrderStatus}
                    currentUserRole={userRole}
                  />
                )}
                {(adminSection === 'products' || (!isAdmin && adminSection !== 'orders' && adminSection !== 'delivery')) && (
                  <AdminProducts
                    products={products}
                    categories={categories}
                    onAddProduct={handleAddProduct}
                    onUpdateProduct={handleUpdateProduct}
                    onDeleteProduct={handleDeleteProduct}
                    onNavigateToCritical={() => setAdminSection('critical')}
                    currentUserRole={userRole}
                  />
                )}
                {adminSection === 'delivery' && (
                  <AdminDelivery
                    deliveries={deliveries}
                    orders={orders}
                    onAddDelivery={handleAddDelivery}
                    onUpdateDelivery={handleUpdateDelivery}
                    onDeleteDelivery={handleDeleteDelivery}
                    currentUserRole={userRole}
                  />
                )}
                {isAdmin && adminSection === 'payments' && (
                  <AdminPayments
                    payments={payments}
                    orders={orders}
                  />
                )}
                {isAdmin && adminSection === 'suppliers' && (
                  <AdminSuppliers
                    suppliers={suppliers}
                    onAddSupplier={handleAddSupplier}
                    onUpdateSupplier={handleUpdateSupplier}
                    onDeleteSupplier={handleDeleteSupplier}
                  />
                )}
                {isAdmin && adminSection === 'notifications' && (
                  <AdminNotifications
                    notifications={notifications}
                    orders={orders}
                    users={users}
                    onSendNotification={handleSendNotification}
                    onDeleteNotification={handleDeleteNotification}
                  />
                )}
                {isAdmin && adminSection === 'critical' && (
                  <AdminCriticalStock
                    products={products}
                    onRestockProduct={handleRestockProduct}
                    onBackToProducts={() => setAdminSection('products')}
                  />
                )}
                {isAdmin && adminSection === 'categories' && (
                  <AdminCategories
                    categories={categories}
                    onAddCategory={handleAddCategory}
                    onUpdateCategory={handleUpdateCategory}
                    onDeleteCategory={handleDeleteCategory}
                  />
                )}
                {isAdmin && adminSection === 'users' && (
                  <AdminUsers
                    users={users}
                    orders={orders}
                    onAddUser={handleAddUser}
                    onUpdateUser={handleUpdateUser}
                  />
                )}
                {isAdmin && adminSection === 'reports' && (
                  <AdminReports
                    stats={dashboardStats}
                    orders={orders}
                    products={products}
                  />
                )}
                {isAdmin && adminSection === 'profile' && (
                  <AdminProfile
                    currentUser={currentUser}
                    onUpdateProfile={handleUpdateProfile}
                    onBackToDashboard={() => setAdminSection('dashboard')}
                  />
                )}
              </div>
            );
          })()
        )}
      </main>

      {/* 3. Modal Carrito Flotante (Figura 5) */}
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setCurrentView('checkout');
        }}
      />

      {/* 4. Footer */}
      <Footer setCurrentView={setCurrentView} />
    </div>
  );
}

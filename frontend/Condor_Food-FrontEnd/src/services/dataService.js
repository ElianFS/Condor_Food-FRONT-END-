/**
 * Cóndor Food - Data Service con Persistencia en LocalStorage
 * Actúa como una fuente de datos simulada (simulando una base de datos)
 * Implementa operaciones CRUD completas sobre Productos, Categorías, Órdenes y Usuarios.
 */

import {
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_USERS,
  INITIAL_ORDERS,
  INITIAL_BLOGS,
  INITIAL_DELIVERIES,
  INITIAL_PAYMENTS,
  INITIAL_SUPPLIERS,
  INITIAL_NOTIFICATIONS
} from '../data/mockData.js';

const STORAGE_KEYS = {
  PRODUCTS: 'condor_food_products',
  CATEGORIES: 'condor_food_categories',
  USERS: 'condor_food_users',
  ORDERS: 'condor_food_orders',
  CURRENT_USER: 'condor_food_current_user',
  CART: 'condor_food_cart',
  BLOGS: 'condor_food_blogs',
  DELIVERIES: 'condor_food_deliveries',
  PAYMENTS: 'condor_food_payments',
  SUPPLIERS: 'condor_food_suppliers',
  NOTIFICATIONS: 'condor_food_notifications'
};

/**
 * Helper seguro para acceder a localStorage
 */
function getStorage(key, fallback) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const data = window.localStorage.getItem(key);
      if (data) return JSON.parse(data);
    }
  } catch (e) {
    console.warn(`Error al leer ${key} de localStorage:`, e);
  }
  return fallback;
}

function setStorage(key, value) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
  } catch (e) {
    console.warn(`Error al guardar ${key} en localStorage:`, e);
  }
}

/**
 * Inicializador de base de datos simulada con datos iniciales
 */
export function initDatabase() {
  if (!getStorage(STORAGE_KEYS.PRODUCTS, null)) {
    setStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  }
  if (!getStorage(STORAGE_KEYS.CATEGORIES, null)) {
    setStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
  }
  if (!getStorage(STORAGE_KEYS.USERS, null)) {
    setStorage(STORAGE_KEYS.USERS, INITIAL_USERS);
  }
  if (!getStorage(STORAGE_KEYS.ORDERS, null)) {
    setStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  }
  if (!getStorage(STORAGE_KEYS.BLOGS, null)) {
    setStorage(STORAGE_KEYS.BLOGS, INITIAL_BLOGS);
  }
  if (!getStorage(STORAGE_KEYS.CART, null)) {
    setStorage(STORAGE_KEYS.CART, []);
  }
  if (!getStorage(STORAGE_KEYS.DELIVERIES, null)) {
    setStorage(STORAGE_KEYS.DELIVERIES, INITIAL_DELIVERIES);
  }
  if (!getStorage(STORAGE_KEYS.PAYMENTS, null)) {
    setStorage(STORAGE_KEYS.PAYMENTS, INITIAL_PAYMENTS);
  }
  if (!getStorage(STORAGE_KEYS.SUPPLIERS, null)) {
    setStorage(STORAGE_KEYS.SUPPLIERS, INITIAL_SUPPLIERS);
  }
  if (!getStorage(STORAGE_KEYS.NOTIFICATIONS, null)) {
    setStorage(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
  }
}

// Inicializar de inmediato al importar
initDatabase();

/* ========================================================
   1. CRUD DE PRODUCTOS
   ======================================================== */

/** LEER todos los productos */
export function getProducts() {
  const stored = getStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  return stored.map(prod => {
    if (!prod.imagen) {
      const match = INITIAL_PRODUCTS.find(p => Number(p.id) === Number(prod.id));
      return { ...prod, imagen: match?.imagen || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80' };
    }
    return prod;
  });
}

/** LEER un producto por ID */
export function getProductById(id) {
  const products = getProducts();
  return products.find(p => Number(p.id) === Number(id)) || null;
}

/** CREAR un nuevo producto */
export function addProduct(productData) {
  const products = getProducts();
  const nextId = products.length > 0 ? Math.max(...products.map(p => Number(p.id) || 0)) + 1 : 1;
  const newProduct = {
    id: nextId,
    nombre: productData.nombre || 'Nuevo Producto',
    categoria: productData.categoria || 'hamburguesas',
    precio: Number(productData.precio) || 0,
    precioOriginal: Number(productData.precioOriginal) || Number(productData.precio) || 0,
    enOferta: Boolean(productData.enOferta),
    descuento: Number(productData.descuento) || 0,
    stock: Number(productData.stock) || 0,
    stockMinimo: Number(productData.stockMinimo) || 5,
    descripcion: productData.descripcion || '',
    tiempoPreparacion: productData.tiempoPreparacion || '15 min',
    popular: Boolean(productData.popular),
    imagen: productData.imagen || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80'
  };

  products.push(newProduct);
  setStorage(STORAGE_KEYS.PRODUCTS, products);
  return newProduct;
}

/** ACTUALIZAR un producto existente */
export function updateProduct(id, updatedFields) {
  const products = getProducts();
  const index = products.findIndex(p => Number(p.id) === Number(id));
  if (index === -1) return null;

  products[index] = {
    ...products[index],
    ...updatedFields,
    id: Number(id), // Mantener el ID
    precio: updatedFields.precio !== undefined ? Number(updatedFields.precio) : products[index].precio,
    stock: updatedFields.stock !== undefined ? Number(updatedFields.stock) : products[index].stock
  };

  setStorage(STORAGE_KEYS.PRODUCTS, products);
  return products[index];
}

/** ELIMINAR un producto */
export function deleteProduct(id) {
  const products = getProducts();
  const filtered = products.filter(p => Number(p.id) !== Number(id));
  setStorage(STORAGE_KEYS.PRODUCTS, filtered);
  return filtered.length !== products.length;
}

/** FILTRAR productos en oferta */
export function getOffers() {
  const products = getProducts();
  return products.filter(p => p.enOferta === true);
}

/** FILTRAR productos con stock crítico (<= stockMinimo) */
export function getCriticalStock(threshold = 5) {
  const products = getProducts();
  return products.filter(p => p.stock <= (p.stockMinimo || threshold));
}

/* ========================================================
   2. CRUD DE CATEGORÍAS
   ======================================================== */

/** LEER categorías */
export function getCategories() {
  const stored = getStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
  return stored.map(cat => {
    if (!cat.imagen) {
      const match = INITIAL_CATEGORIES.find(c => c.id === cat.id);
      return { ...cat, imagen: match?.imagen || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80' };
    }
    return cat;
  });
}

/** CREAR categoría */
export function addCategory(categoryData) {
  const categories = getCategories();
  const id = categoryData.id || categoryData.nombre.toLowerCase().replace(/\s+/g, '-');
  const newCat = {
    id,
    nombre: categoryData.nombre,
    icono: categoryData.icono || 'bi-tag',
    descripcion: categoryData.descripcion || ''
  };
  categories.push(newCat);
  setStorage(STORAGE_KEYS.CATEGORIES, categories);
  return newCat;
}

/** ACTUALIZAR categoría */
export function updateCategory(id, updatedData) {
  const categories = getCategories();
  const index = categories.findIndex(c => c.id === id);
  if (index === -1) return null;
  categories[index] = { ...categories[index], ...updatedData };
  setStorage(STORAGE_KEYS.CATEGORIES, categories);
  return categories[index];
}

/** ELIMINAR categoría */
export function deleteCategory(id) {
  const categories = getCategories();
  const filtered = categories.filter(c => c.id !== id);
  setStorage(STORAGE_KEYS.CATEGORIES, filtered);
  return filtered.length !== categories.length;
}

/* ========================================================
   3. CRUD DE ÓRDENES Y COMPRAS
   ======================================================== */

/** LEER todas las órdenes */
export function getOrders() {
  return getStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
}

/** LEER una orden por ID */
export function getOrderById(id) {
  const orders = getOrders();
  return orders.find(o => String(o.id) === String(id)) || null;
}

/** CREAR una nueva orden / boleta */
export function createOrder(orderPayload) {
  const orders = getOrders();
  const orderNumber = String(Date.now()).slice(-8); // ej: 20240705 o correlativo numérico
  const newOrder = {
    id: orderPayload.id || orderNumber,
    fecha: orderPayload.fecha || new Date().toLocaleString('es-CL'),
    clienteId: orderPayload.clienteId || 'GUEST',
    cliente: orderPayload.cliente || {},
    items: orderPayload.items || [],
    subtotal: orderPayload.subtotal || 0,
    costoEnvio: orderPayload.costoEnvio || 0,
    total: orderPayload.total || 0,
    metodoPago: orderPayload.metodoPago || 'Webpay / Débito',
    estado: orderPayload.estado || 'Pendiente'
  };

  // Descontar inventario de cada producto comprado
  const products = getProducts();
  newOrder.items.forEach(item => {
    const prod = products.find(p => Number(p.id) === Number(item.productoId));
    if (prod) {
      prod.stock = Math.max(0, prod.stock - (item.cantidad || 1));
    }
  });
  setStorage(STORAGE_KEYS.PRODUCTS, products);

  orders.unshift(newOrder);
  setStorage(STORAGE_KEYS.ORDERS, orders);
  return newOrder;
}

/** ACTUALIZAR estado de una orden */
export function updateOrderStatus(id, newStatus) {
  const orders = getOrders();
  const order = orders.find(o => String(o.id) === String(id));
  if (!order) return null;
  order.estado = newStatus;
  setStorage(STORAGE_KEYS.ORDERS, orders);
  return order;
}

/** LEER órdenes de un usuario */
export function getOrdersByUserId(userId) {
  const orders = getOrders();
  return orders.filter(o => o.clienteId === userId || o.cliente?.email === userId);
}

/* ========================================================
   4. GESTIÓN DE USUARIOS Y SESIÓN
   ======================================================== */

/** LEER usuarios */
export function getUsers() {
  return getStorage(STORAGE_KEYS.USERS, INITIAL_USERS);
}

/** LEER usuario por ID */
export function getUserById(id) {
  const users = getUsers();
  return users.find(u => u.id === id) || null;
}

/** REGISTRAR nuevo usuario */
export function registerUser(userData) {
  const users = getUsers();
  const existing = users.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
  if (existing) {
    throw new Error('Ya existe una cuenta con este correo electrónico.');
  }

  const nextId = `USR-${String(users.length + 1).padStart(2, '0')}`;
  const newUser = {
    id: nextId,
    nombre: userData.nombre,
    apellidos: userData.apellidos || '',
    email: userData.email,
    password: userData.password,
    telefono: userData.telefono || '+56 9 ',
    rol: userData.rol || 'cliente',
    direccion: {
      calle: userData.calle || userData.direccion?.calle || '',
      departamento: userData.departamento || userData.direccion?.departamento || '',
      region: userData.region || userData.direccion?.region || 'Región Metropolitana de Santiago',
      comuna: userData.comuna || userData.direccion?.comuna || 'Santiago',
      indicaciones: userData.indicaciones || userData.direccion?.indicaciones || ''
    },
    fechaRegistro: new Date().toISOString().split('T')[0]
  };

  users.push(newUser);
  setStorage(STORAGE_KEYS.USERS, users);
  return newUser;
}

/** AUTENTICAR usuario */
export function loginUser(email, password) {
  const users = getUsers();
  const found = users.find(
    u => u.email.toLowerCase() === email.toLowerCase().trim() && u.password === password
  );
  if (!found) {
    throw new Error('Credenciales inválidas. Comprueba tu correo y contraseña.');
  }

  // Guardar en sesión
  setStorage(STORAGE_KEYS.CURRENT_USER, found);
  return found;
}

/** OBTENER usuario actualmente autenticado */
export function getCurrentUser() {
  return getStorage(STORAGE_KEYS.CURRENT_USER, null);
}

/** CERRAR SESIÓN */
export function logoutUser() {
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
}

/** ACTUALIZAR usuario */
export function updateUser(id, updatedFields) {
  const users = getUsers();
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return null;
  users[index] = { ...users[index], ...updatedFields };
  setStorage(STORAGE_KEYS.USERS, users);

  // Si es el usuario actual, refrescar sesión
  const current = getCurrentUser();
  if (current && current.id === id) {
    setStorage(STORAGE_KEYS.CURRENT_USER, users[index]);
  }
  return users[index];
}

/* ========================================================
   5. BLOGS
   ======================================================== */
export function getBlogs() {
  return getStorage(STORAGE_KEYS.BLOGS, INITIAL_BLOGS);
}

export function getBlogById(id) {
  const blogs = getBlogs();
  return blogs.find(b => Number(b.id) === Number(id)) || null;
}

/* ========================================================
   6. CARRITO PERSISTENTE
   ======================================================== */
export function getStoredCart() {
  return getStorage(STORAGE_KEYS.CART, []);
}

export function saveStoredCart(cartItems) {
  setStorage(STORAGE_KEYS.CART, cartItems);
}

/* ========================================================
   7. MÉTRICAS DEL DASHBOARD ADMINISTRATIVO
   ======================================================== */
export function getDashboardStats() {
  const orders = getOrders();
  const products = getProducts();
  const users = getUsers();

  const totalSales = orders.reduce((acc, curr) => acc + (Number(curr.total) || 0), 0);
  const criticalProducts = products.filter(p => p.stock <= (p.stockMinimo || 5));

  return {
    totalCompras: orders.length,
    crecimientoCompras: '+20%',
    totalProductos: products.length,
    productosEnStock: products.reduce((acc, p) => acc + (p.stock || 0), 0),
    totalUsuarios: users.length,
    totalVentas: totalSales,
    productosCriticosCount: criticalProducts.length,
    ultimasOrdenes: orders.slice(0, 5)
  };
}

/* ========================================================
   8. GESTIÓN DE DELIVERY & REPARTOS (MICROSERVICIO DELIVERY)
   ======================================================== */
export function getDeliveries() {
  return getStorage(STORAGE_KEYS.DELIVERIES, INITIAL_DELIVERIES);
}

export function addDelivery(deliveryData) {
  const deliveries = getDeliveries();
  const nextId = deliveries.length > 0 ? Math.max(...deliveries.map(d => Number(d.id) || 0)) + 1 : 1;
  const newDelivery = {
    id: nextId,
    pedidoId: Number(deliveryData.pedidoId) || nextId,
    repartidorNombre: deliveryData.repartidorNombre || 'Repartidor Cóndor',
    patenteVehiculo: deliveryData.patenteVehiculo || 'CF-0000',
    direccionEntrega: deliveryData.direccionEntrega || 'Dirección de Entrega',
    estado: deliveryData.estado || 'PENDIENTE',
    fechaSalida: deliveryData.fechaSalida || new Date().toISOString().replace('T', ' ').slice(0, 16),
    fechaEntrega: deliveryData.fechaEntrega || null
  };
  deliveries.unshift(newDelivery);
  setStorage(STORAGE_KEYS.DELIVERIES, deliveries);
  return newDelivery;
}

export function updateDelivery(id, fields) {
  const deliveries = getDeliveries();
  const index = deliveries.findIndex(d => Number(d.id) === Number(id));
  if (index !== -1) {
    deliveries[index] = { ...deliveries[index], ...fields };
    setStorage(STORAGE_KEYS.DELIVERIES, deliveries);
    return deliveries[index];
  }
  return null;
}

export function deleteDelivery(id) {
  const deliveries = getDeliveries();
  const updated = deliveries.filter(d => Number(d.id) !== Number(id));
  setStorage(STORAGE_KEYS.DELIVERIES, updated);
  return true;
}

/* ========================================================
   9. GESTIÓN DE PAGOS Y TRANSACCIONES (MICROSERVICIO PAGOS)
   ======================================================== */
export function getPayments() {
  return getStorage(STORAGE_KEYS.PAYMENTS, INITIAL_PAYMENTS);
}

export function addPayment(paymentData) {
  const payments = getPayments();
  const nextId = payments.length > 0 ? Math.max(...payments.map(p => Number(p.id) || 0)) + 1 : 1;
  const newPayment = {
    id: nextId,
    pedidoId: Number(paymentData.pedidoId) || nextId,
    monto: Number(paymentData.monto) || 0,
    metodoPago: paymentData.metodoPago || 'WEBPAY_DEBITO',
    estado: paymentData.estado || 'APROBADO',
    transaccionId: paymentData.transaccionId || `TX-${Date.now().toString().slice(-8)}`,
    fechaPago: new Date().toISOString().replace('T', ' ').slice(0, 16)
  };
  payments.unshift(newPayment);
  setStorage(STORAGE_KEYS.PAYMENTS, payments);
  return newPayment;
}

/* ========================================================
   10. GESTIÓN DE PROVEEDORES (MICROSERVICIO PROVEEDOR)
   ======================================================== */
export function getSuppliers() {
  return getStorage(STORAGE_KEYS.SUPPLIERS, INITIAL_SUPPLIERS);
}

export function addSupplier(supplierData) {
  const suppliers = getSuppliers();
  const nextId = suppliers.length > 0 ? Math.max(...suppliers.map(s => Number(s.idProveedor) || 0)) + 1 : 1;
  const newSupplier = {
    idProveedor: nextId,
    nombreEmpresa: supplierData.nombreEmpresa || 'Nuevo Proveedor',
    rutEmpresa: supplierData.rutEmpresa || '77.000.000-0',
    direccion: supplierData.direccion || 'Santiago, Chile',
    telefono: supplierData.telefono || '+56 9 0000 0000',
    correo: supplierData.correo || 'proveedor@condorfood.cl'
  };
  suppliers.unshift(newSupplier);
  setStorage(STORAGE_KEYS.SUPPLIERS, suppliers);
  return newSupplier;
}

export function updateSupplier(id, fields) {
  const suppliers = getSuppliers();
  const index = suppliers.findIndex(s => Number(s.idProveedor) === Number(id));
  if (index !== -1) {
    suppliers[index] = { ...suppliers[index], ...fields };
    setStorage(STORAGE_KEYS.SUPPLIERS, suppliers);
    return suppliers[index];
  }
  return null;
}

export function deleteSupplier(id) {
  const suppliers = getSuppliers();
  const updated = suppliers.filter(s => Number(s.idProveedor) !== Number(id));
  setStorage(STORAGE_KEYS.SUPPLIERS, updated);
  return true;
}

/* ========================================================
   11. CENTRO DE NOTIFICACIONES (MICROSERVICIO NOTIFICACIONES)
   ======================================================== */
export function getNotifications() {
  return getStorage(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
}

export function addNotification(notificationData) {
  const notifications = getNotifications();
  const nextId = notifications.length > 0 ? Math.max(...notifications.map(n => Number(n.id) || 0)) + 1 : 1;
  const newNotification = {
    id: nextId,
    pedidoId: Number(notificationData.pedidoId) || null,
    usuarioEmail: notificationData.usuarioEmail || 'cliente@condorfood.cl',
    mensaje: notificationData.mensaje || 'Actualización de tu pedido en Cóndor Food',
    fechaEnvio: new Date().toISOString().replace('T', ' ').slice(0, 16)
  };
  notifications.unshift(newNotification);
  setStorage(STORAGE_KEYS.NOTIFICATIONS, notifications);
  return newNotification;
}

export function deleteNotification(id) {
  const notifications = getNotifications();
  const updated = notifications.filter(n => Number(n.id) !== Number(id));
  setStorage(STORAGE_KEYS.NOTIFICATIONS, updated);
  return true;
}

/**
 * RESETEAR datos a los iniciales (ideal para demostraciones del profesor)
 */
export function resetDatabase() {
  setStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  setStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
  setStorage(STORAGE_KEYS.USERS, INITIAL_USERS);
  setStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  setStorage(STORAGE_KEYS.BLOGS, INITIAL_BLOGS);
  setStorage(STORAGE_KEYS.CART, []);
  setStorage(STORAGE_KEYS.DELIVERIES, INITIAL_DELIVERIES);
  setStorage(STORAGE_KEYS.PAYMENTS, INITIAL_PAYMENTS);
  setStorage(STORAGE_KEYS.SUPPLIERS, INITIAL_SUPPLIERS);
  setStorage(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
  return true;
}

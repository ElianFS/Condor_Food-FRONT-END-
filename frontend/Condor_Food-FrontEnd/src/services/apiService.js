/**
 * Cliente HTTP para los microservicios Spring Boot de Cóndor Food.
 * Adapta los contratos Java a los modelos que consumen las vistas React.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const STORAGE_KEYS = {
  TOKEN: 'condor_food_jwt_token',
  CURRENT_USER: 'condor_food_current_user'
};

function getStorageItem(key) {
  try {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

export function getAuthToken() {
  return getStorageItem(STORAGE_KEYS.TOKEN);
}

export function getCurrentUser() {
  try {
    const raw = getStorageItem(STORAGE_KEYS.CURRENT_USER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function hasRole(requiredRole) {
  const user = getCurrentUser();
  return Boolean(user?.rol && user.rol.toUpperCase() === requiredRole.toUpperCase());
}

async function apiRequest(endpoint, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };
  const token = getAuthToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const url = `${API_BASE_URL}${endpoint}`;
  let response;
  try {
    response = await fetch(url, { ...options, headers });
  } catch (error) {
    console.warn(`[Cóndor Food API] No se pudo conectar con ${url}:`, error.message);
    throw new Error(`No se pudo conectar con el backend (${API_BASE_URL}).`);
  }

  const body = await response.text();
  let data = body;
  if (body && (response.headers.get('content-type') || '').includes('application/json')) {
    try {
      data = JSON.parse(body);
    } catch {
      throw new Error(`El backend devolvió una respuesta JSON inválida para ${endpoint}.`);
    }
  }

  if (!response.ok) {
    const message = typeof data === 'object'
      ? data.message || data.error
      : data;
    const error = new Error(message || `Error HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return data;
}

function requireList(data, endpoint) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.content)) return data.content;
  throw new Error(`Respuesta inválida del backend al consultar ${endpoint}.`);
}

function normalizeProduct(product) {
  const price = Number(product.precio) || 0;
  return {
    ...product,
    id: Number(product.id),
    nombre: product.nombre ?? product.nombreProducto ?? '',
    descripcion: product.descripcion || '',
    precio: price,
    precioOriginal: Number(product.precioOriginal) || price,
    categoria: String(product.categoria ?? ''),
    stock: Number(product.stock ?? product.Stock) || 0,
    stockMinimo: Number(product.stockMinimo ?? product.stock_minimo) || 5,
    imagen: product.imagen || 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
    enOferta: Boolean(product.enOferta),
    descuento: Number(product.descuento) || 0,
    tiempoPreparacion: product.tiempoPreparacion || '15 min'
  };
}

function productPayload(product) {
  return {
    nombreProducto: product.nombre,
    descripcion: product.descripcion || '',
    precio: Number(product.precio),
    categoria: String(product.categoria ?? ''),
    prooveedorId: product.prooveedorId ? Number(product.prooveedorId) : null,
    stock: Number(product.stock) || 0,
    stockMinimo: Number(product.stockMinimo) || 5,
    imagen: product.imagen || ''
  };
}

function normalizeStatus(status) {
  const statuses = {
    PENDIENTE: 'Pendiente',
    PAGADO: 'Pagado',
    PREPARANDO: 'En Preparación',
    EN_PREPARACION: 'En Preparación',
    EN_CAMINO: 'En Reparto',
    EN_REPARTO: 'En Reparto',
    ENTREGADO: 'Entregado',
    CANCELADO: 'Cancelado'
  };
  return statuses[String(status || '').toUpperCase()] || status || 'Pendiente';
}

function backendStatus(status) {
  const statuses = {
    'Pendiente': 'PENDIENTE',
    'Pagado': 'PAGADO',
    'En Preparación': 'EN_PREPARACION',
    'En Reparto': 'EN_REPARTO',
    'Entregado': 'ENTREGADO',
    'Cancelado': 'CANCELADO'
  };
  return statuses[status] || String(status || 'PENDIENTE').toUpperCase();
}

function normalizeOrder(order) {
  const customerName = order.clienteNombre || order.cliente?.nombre || '';
  const [nombre = '', ...apellidos] = customerName.split(' ');
  return {
    ...order,
    id: order.id,
    fecha: order.fechaPedido || order.fecha || '',
    total: Number(order.total) || 0,
    estado: normalizeStatus(order.estado),
    clienteId: order.usuarioId ?? order.clienteId ?? null,
    cliente: {
      nombre: order.cliente?.nombre || nombre,
      apellidos: order.cliente?.apellidos || apellidos.join(' '),
      email: order.clienteCorreo || order.cliente?.email || '',
      telefono: order.clienteTelefono || order.cliente?.telefono || '',
      calle: order.direccionEntrega || order.direccion || order.cliente?.calle || '',
      comuna: order.comuna || order.cliente?.comuna || '',
      region: order.cliente?.region || '',
      departamento: order.cliente?.departamento || ''
    },
    items: Array.isArray(order.items) ? order.items : []
  };
}

function addressText(userData) {
  if (typeof userData.direccion === 'string') return userData.direccion;
  const address = userData.direccion || {};
  return [
    userData.calle || address.calle,
    userData.departamento || address.departamento,
    userData.comuna || address.comuna,
    userData.region || address.region
  ].filter(Boolean).join(', ') || 'No informada';
}

function userPayload(userData) {
  return {
    run: userData.run || '',
    nombre: userData.nombre || '',
    apellido: userData.apellido || userData.apellidos || '',
    correo: userData.correo || userData.email || userData.username || '',
    telefono: userData.telefono || 'No informado',
    direccion: addressText(userData),
    password: userData.password || '',
    rol: String(userData.rol || 'CLIENTE').toUpperCase()
  };
}

function normalizeUser(user) {
  const address = user.direccion;
  return {
    ...user,
    id: user.id,
    run: user.run || '',
    nombre: user.nombre || '',
    apellidos: user.apellidos || user.apellido || '',
    email: user.email || user.correo || user.username || '',
    correo: user.correo || user.email || user.username || '',
    telefono: user.telefono || '',
    direccion: typeof address === 'string'
      ? { calle: address, comuna: '', region: '', departamento: '' }
      : (address || {}),
    direccionCompleta: typeof address === 'string' ? address : addressText(user),
    rol: String(user.rol || 'CLIENTE').toUpperCase(),
    fechaRegistro: user.fechaRegistro || '',
    password: ''
  };
}

function orderPayload(order) {
  const customer = order.cliente || {};
  return {
    total: Number(order.total) || 0,
    estado: backendStatus(order.estado),
    direccionEntrega: customer.calle || order.direccionEntrega || order.direccion || '',
    clienteNombre: [customer.nombre, customer.apellidos].filter(Boolean).join(' '),
    clienteCorreo: customer.email || order.clienteCorreo || '',
    clienteTelefono: customer.telefono || order.clienteTelefono || '',
    comuna: customer.comuna || order.comuna || '',
    usuarioId: order.usuarioId ?? order.clienteId ?? null,
    pagoId: order.pagoId ?? null,
    deliveryId: order.deliveryId ?? null
  };
}

export async function loginUser(username, password) {
  const data = await apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password })
  });
  const token = typeof data === 'string' ? data : data?.token;
  if (!token) throw new Error('El backend no devolvió un token de acceso.');

  const sessionUser = {
    username: data.username || username,
    nombre: data.nombre || username.split('@')[0],
    rol: String(data.rol || 'CLIENTE').toUpperCase(),
    correo: data.username || username,
    email: data.username || username,
    token
  };

  localStorage.setItem(STORAGE_KEYS.TOKEN, token);
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(sessionUser));
  return { success: true, user: sessionUser, token };
}

export async function validateTokenApi() {
  return apiRequest('/api/auth/validate');
}

export function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  return { success: true };
}

export async function fetchProductsApi() {
  const data = await apiRequest('/api/inventario');
  return requireList(data, '/api/inventario').map(normalizeProduct);
}

export async function fetchProductByIdApi(id) {
  const data = await apiRequest(`/api/inventario/${id}`);
  return data ? normalizeProduct(data) : null;
}

export async function createProductApi(productData) {
  const data = await apiRequest('/api/inventario', {
    method: 'POST',
    body: JSON.stringify(productPayload(productData))
  });
  return normalizeProduct(data);
}

export async function updateProductApi(id, productData) {
  const data = await apiRequest(`/api/inventario/${id}`, {
    method: 'PUT',
    body: JSON.stringify(productPayload(productData))
  });
  return normalizeProduct(data);
}

export async function deleteProductApi(id) {
  return apiRequest(`/api/inventario/${id}`, { method: 'DELETE' });
}

export async function fetchOrdersApi() {
  const data = await apiRequest('/api/pedidos');
  return requireList(data, '/api/pedidos').map(normalizeOrder);
}

export async function createOrderApi(order) {
  const data = await apiRequest('/api/pedidos', {
    method: 'POST',
    body: JSON.stringify(orderPayload(order))
  });
  return normalizeOrder(data);
}

export async function updateOrderApi(id, order) {
  const data = await apiRequest(`/api/pedidos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(orderPayload(order))
  });
  return normalizeOrder(data);
}

export async function fetchUsersApi() {
  const data = await apiRequest('/api/usuarios');
  return requireList(data, '/api/usuarios').map(normalizeUser);
}

export async function fetchUserByEmailApi(email) {
  try {
    const data = await apiRequest(`/api/usuarios/correo/${encodeURIComponent(email)}`);
    return data ? normalizeUser(data) : null;
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
}

export async function createUserApi(userData) {
  const data = await apiRequest('/api/usuarios', {
    method: 'POST',
    body: JSON.stringify(userPayload(userData))
  });
  return normalizeUser(data);
}

export async function updateUserApi(id, userData) {
  const data = await apiRequest(`/api/usuarios/${id}`, {
    method: 'PUT',
    body: JSON.stringify(userPayload(userData))
  });
  return normalizeUser(data);
}

export async function registerAccountApi(userData) {
  const username = userData.email || userData.username;
  const password = userData.password;
  if (!username || !password) throw new Error('Correo y contraseña son obligatorios.');

  await apiRequest('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      username,
      password,
      rol: String(userData.rol || 'CLIENTE').toUpperCase()
    })
  });
  return createUserApi({ ...userData, correo: username });
}

export async function fetchReportsApi() {
  const data = await apiRequest('/api/reportes');
  return requireList(data, '/api/reportes');
}

export async function fetchTotalOrdersApi() {
  const data = await apiRequest('/api/reportes/estadisticas/pedidos-totales');
  const total = Number(typeof data === 'object' ? data.total ?? data.cantidad : data);
  if (!Number.isFinite(total)) {
    throw new Error('El backend devolvió un total de pedidos inválido.');
  }
  return total;
}

/* ========================================================
   DELIVERY (MICROSERVICIO DELIVERY)
   ======================================================== */
export async function fetchDeliveriesApi() {
  const data = await apiRequest('/api/delivery');
  return requireList(data, '/api/delivery');
}

export async function fetchDeliveryByIdApi(id) {
  return apiRequest(`/api/delivery/${id}`);
}

export async function createDeliveryApi(deliveryData) {
  return apiRequest('/api/delivery', {
    method: 'POST',
    body: JSON.stringify({
      patenteVehiculo: deliveryData.patenteVehiculo,
      direccionEntrega: deliveryData.direccionEntrega,
      repartidorNombre: deliveryData.repartidorNombre,
      pedidoId: Number(deliveryData.pedidoId),
      estado: deliveryData.estado || 'PENDIENTE'
    })
  });
}

export async function updateDeliveryApi(id, deliveryData) {
  return apiRequest(`/api/delivery/${id}`, {
    method: 'PUT',
    body: JSON.stringify({
      patenteVehiculo: deliveryData.patenteVehiculo,
      direccionEntrega: deliveryData.direccionEntrega,
      repartidorNombre: deliveryData.repartidorNombre,
      pedidoId: Number(deliveryData.pedidoId),
      estado: deliveryData.estado
    })
  });
}

export async function deleteDeliveryApi(id) {
  return apiRequest(`/api/delivery/${id}`, { method: 'DELETE' });
}

/* ========================================================
   PAGOS Y TRANSACCIONES (MICROSERVICIO PAGOS)
   ======================================================== */
export async function fetchPaymentsApi() {
  const data = await apiRequest('/api/pagos');
  return requireList(data, '/api/pagos');
}

export async function fetchPaymentByIdApi(id) {
  return apiRequest(`/api/pagos/${id}`);
}

export async function createPaymentApi(paymentData) {
  return apiRequest('/api/pagos', {
    method: 'POST',
    body: JSON.stringify({
      monto: Number(paymentData.monto),
      metodoPago: paymentData.metodoPago,
      estado: paymentData.estado || 'APROBADO',
      transaccionId: paymentData.transaccionId || `TX-${Date.now().toString().slice(-8)}`,
      pedidoId: Number(paymentData.pedidoId)
    })
  });
}

export async function updatePaymentApi(id, paymentData) {
  return apiRequest(`/api/pagos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(paymentData)
  });
}

export async function deletePaymentApi(id) {
  return apiRequest(`/api/pagos/${id}`, { method: 'DELETE' });
}

/* ========================================================
   PROVEEDORES Y SUMINISTROS (MICROSERVICIO PROVEEDOR)
   ======================================================== */
export async function fetchSuppliersApi() {
  const data = await apiRequest('/api/proveedores');
  return requireList(data, '/api/proveedores');
}

export async function fetchSupplierByIdApi(id) {
  return apiRequest(`/api/proveedores/${id}`);
}

export async function createSupplierApi(supplierData) {
  return apiRequest('/api/proveedores', {
    method: 'POST',
    body: JSON.stringify({
      nombreEmpresa: supplierData.nombreEmpresa,
      rutEmpresa: supplierData.rutEmpresa,
      direccion: supplierData.direccion,
      telefono: supplierData.telefono,
      correo: supplierData.correo
    })
  });
}

export async function updateSupplierApi(id, supplierData) {
  return apiRequest(`/api/proveedores/${id}`, {
    method: 'PUT',
    body: JSON.stringify({
      nombreEmpresa: supplierData.nombreEmpresa,
      rutEmpresa: supplierData.rutEmpresa,
      direccion: supplierData.direccion,
      telefono: supplierData.telefono,
      correo: supplierData.correo
    })
  });
}

export async function deleteSupplierApi(id) {
  return apiRequest(`/api/proveedores/${id}`, { method: 'DELETE' });
}

/* ========================================================
   NOTIFICACIONES Y ALERTAS (MICROSERVICIO NOTIFICACIONES)
   ======================================================== */
export async function fetchNotificationsApi() {
  const data = await apiRequest('/api/notificaciones');
  return requireList(data, '/api/notificaciones');
}

export async function sendNotificationApi(notificationData) {
  return apiRequest('/api/notificaciones', {
    method: 'POST',
    body: JSON.stringify({
      pedidoId: Number(notificationData.pedidoId),
      usuarioEmail: notificationData.usuarioEmail,
      mensaje: notificationData.mensaje
    })
  });
}

/* ========================================================
   FACTURACIÓN Y BOLETAS (MICROSERVICIO FACTURACIÓN)
   ======================================================== */
export async function fetchInvoicesApi() {
  const data = await apiRequest('/api/facturas');
  return requireList(data, '/api/facturas');
}

export async function fetchInvoiceByIdApi(id) {
  return apiRequest(`/api/facturas/${id}`);
}

export async function createInvoiceApi(invoiceData) {
  return apiRequest('/api/facturas', {
    method: 'POST',
    body: JSON.stringify(invoiceData)
  });
}

export default {
  loginUser,
  validateTokenApi,
  logoutUser,
  getCurrentUser,
  getAuthToken,
  hasRole,
  fetchProductsApi,
  fetchProductByIdApi,
  createProductApi,
  updateProductApi,
  deleteProductApi,
  fetchOrdersApi,
  createOrderApi,
  updateOrderApi,
  fetchUsersApi,
  fetchUserByEmailApi,
  createUserApi,
  updateUserApi,
  registerAccountApi,
  fetchReportsApi,
  fetchTotalOrdersApi,
  fetchDeliveriesApi,
  fetchDeliveryByIdApi,
  createDeliveryApi,
  updateDeliveryApi,
  deleteDeliveryApi,
  fetchPaymentsApi,
  fetchPaymentByIdApi,
  createPaymentApi,
  updatePaymentApi,
  deletePaymentApi,
  fetchSuppliersApi,
  fetchSupplierByIdApi,
  createSupplierApi,
  updateSupplierApi,
  deleteSupplierApi,
  fetchNotificationsApi,
  sendNotificationApi,
  fetchInvoicesApi,
  fetchInvoiceByIdApi,
  createInvoiceApi
};

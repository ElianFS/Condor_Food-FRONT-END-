/**
 * Mocks y Fixtures para Pruebas Unitarias de Jasmine y Karma
 * Permite aislar los componentes React de dependencias externas (LocalStorage, API, Red).
 */

export const MOCK_PRODUCTS = [
  {
    id: 101,
    nombre: 'Hamburguesa Cóndor Test',
    categoria: 'hamburguesas',
    precio: 6500,
    precioOriginal: 7500,
    enOferta: true,
    descuento: 13,
    stock: 15,
    stockMinimo: 5,
    descripcion: 'Doble carne, queso cheddar y salsa especial.',
    imagen: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200'
  },
  {
    id: 102,
    nombre: 'Papas Rústicas Test',
    categoria: 'acompanamientos',
    precio: 2500,
    precioOriginal: 2500,
    enOferta: false,
    descuento: 0,
    stock: 20,
    stockMinimo: 5,
    descripcion: 'Papas con piel y sal marina.',
    imagen: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=200'
  },
  {
    id: 103,
    nombre: 'Bebida Cóndor Test 500ml',
    categoria: 'bebidas',
    precio: 1500,
    precioOriginal: 1500,
    enOferta: false,
    descuento: 0,
    stock: 2, // Stock crítico
    stockMinimo: 5,
    descripcion: 'Bebida fría en lata.',
    imagen: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200'
  }
];

export const MOCK_CATEGORIES = [
  { id: 'hamburguesas', nombre: 'Hamburguesas', icono: 'bi-egg-fried', descripcion: 'Hamburguesas artesanales' },
  { id: 'combos', nombre: 'Combos Cóndor', icono: 'bi-box-seam', descripcion: 'Combos familiares' }
];

export const MOCK_USER = {
  id: 'USR-TEST-01',
  nombre: 'Pedro',
  apellidos: 'Becker',
  email: 'pedro.becker20@example.com',
  rol: 'cliente',
  direccion: {
    calle: 'Los Crisantemos, Edificio Norte',
    departamento: 'Depto 603',
    region: 'Región Metropolitana de Santiago',
    comuna: 'Cerrillos',
    indicaciones: 'Dejar en conserjería'
  }
};

export const MOCK_ORDER = {
  id: '20240705',
  fecha: '2026-10-27 12:00',
  cliente: MOCK_USER,
  items: [
    { productoId: 101, nombre: 'Hamburguesa Cóndor Test', precio: 6500, cantidad: 2, subtotal: 13000 },
    { productoId: 102, nombre: 'Papas Rústicas Test', precio: 2500, cantidad: 1, subtotal: 2500 }
  ],
  subtotal: 15500,
  costoEnvio: 0,
  total: 15500,
  metodoPago: 'Webpay Plus',
  estado: 'En Preparación'
};

/**
 * Mock de LocalStorage para pruebas aisladas
 */
export class MockLocalStorage {
  constructor() {
    this.store = {};
  }
  getItem(key) {
    return this.store[key] || null;
  }
  setItem(key, value) {
    this.store[key] = String(value);
  }
  removeItem(key) {
    delete this.store[key];
  }
  clear() {
    this.store = {};
  }
}

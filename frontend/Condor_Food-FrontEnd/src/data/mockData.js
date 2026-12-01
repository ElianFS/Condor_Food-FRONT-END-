/**
 * Cóndor Food - Mock Data Inicial
 * Fuente de datos simulada para la aplicación de delivery rápido en React.
 * Permite inicializar y sincronizar con localStorage para persistencia real.
 */

export const INITIAL_CATEGORIES = [
  {
    id: 'hamburguesas',
    nombre: 'Hamburguesas',
    icono: 'bi-egg-fried',
    descripcion: '100% vacuno premium y pan brioche artesanal',
    imagen: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'combos',
    nombre: 'Combos & Promos',
    icono: 'bi-box-seam',
    descripcion: 'Combos familiares e individuales con bebida y papas',
    imagen: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'acompanamientos',
    nombre: 'Acompañamientos',
    icono: 'bi-basket',
    descripcion: 'Papas fritas rústicas, empanadas y salsas caseras',
    imagen: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'bebidas',
    nombre: 'Bebidas & Jugos',
    icono: 'bi-cup-straw',
    descripcion: 'Gaseosas bien frías, jugos naturales y energéticas',
    imagen: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'postres',
    nombre: 'Postres Chilenos',
    icono: 'bi-cake2',
    descripcion: 'Torta tres leches, mote con huesillo y churros',
    imagen: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_PRODUCTS = [
  {
    id: 1,
    nombre: 'Hamburguesa Cóndor Magna',
    categoria: 'hamburguesas',
    precio: 6500,
    precioOriginal: 7500,
    enOferta: true,
    descuento: 13,
    stock: 18,
    stockMinimo: 5,
    descripcion: 'Doble carne de 150g, queso cheddar fundido, tocino crujiente, cebolla caramelizada y salsa Cóndor secreta en suave pan brioche.',
    tiempoPreparacion: '15-20 min',
    popular: true,
    imagen: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 2,
    nombre: 'Hamburguesa Clásica con Queso',
    categoria: 'hamburguesas',
    precio: 5000,
    precioOriginal: 5000,
    enOferta: false,
    descuento: 0,
    stock: 25,
    stockMinimo: 5,
    descripcion: 'Carne artesanal de 150g a la plancha, lechuga fresca, tomate, pepinillos y salsa de la casa.',
    tiempoPreparacion: '12-15 min',
    popular: true,
    imagen: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 3,
    nombre: 'Combo Cóndor Familiar',
    categoria: 'combos',
    precio: 18990,
    precioOriginal: 22990,
    enOferta: true,
    descuento: 17,
    stock: 12,
    stockMinimo: 4,
    descripcion: '4 Hamburguesas Clásicas + 2 porciones de Papas Grandes + 1 Bebida de 1.5L a elección + 4 salsas caseras.',
    tiempoPreparacion: '25-30 min',
    popular: true,
    imagen: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 4,
    nombre: 'Chorrillana Porteña Tradicional',
    categoria: 'acompanamientos',
    precio: 8900,
    precioOriginal: 9900,
    enOferta: false,
    descuento: 0,
    stock: 3, // Stock crítico para probar alertas en el panel admin!
    stockMinimo: 5,
    descripcion: 'Cama crujiente de papas fritas rústicas, abundante carne picada de vacuno, cebolla frita caramelizada y dos huevos fritos.',
    tiempoPreparacion: '20-25 min',
    popular: true,
    imagen: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 5,
    nombre: 'Papas Fritas Rústicas Grandes',
    categoria: 'acompanamientos',
    precio: 2500,
    precioOriginal: 2500,
    enOferta: false,
    descuento: 0,
    stock: 40,
    stockMinimo: 8,
    descripcion: 'Papas recién cortadas con piel, sazonadas con sal marina y merquén suave. Vienen con salsa de ajo.',
    tiempoPreparacion: '10-12 min',
    popular: false,
    imagen: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 6,
    nombre: 'Empanadas de Pino Cóndor (x2)',
    categoria: 'acompanamientos',
    precio: 4500,
    precioOriginal: 5200,
    enOferta: true,
    descuento: 13,
    stock: 2, // Stock crítico!
    stockMinimo: 5,
    descripcion: 'Dos empanadas tradicionales al horno rellenas de pino de vacuno picado a cuchillo, aceituna sevillana y huevo duro.',
    tiempoPreparacion: '15 min',
    popular: false,
    imagen: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 7,
    nombre: 'Bebida 500ml (Variedades)',
    categoria: 'bebidas',
    precio: 1500,
    precioOriginal: 1500,
    enOferta: false,
    descuento: 0,
    stock: 65,
    stockMinimo: 10,
    descripcion: 'Botella individual fría. Opciones disponibles: Coca-Cola, Coca-Cola Zero, Sprite, Fanta.',
    tiempoPreparacion: 'Inmediata',
    popular: false,
    imagen: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 8,
    nombre: 'Bebida 1.5L Familiar',
    categoria: 'bebidas',
    precio: 2400,
    precioOriginal: 2990,
    enOferta: true,
    descuento: 20,
    stock: 30,
    stockMinimo: 6,
    descripcion: 'Ideal para compartir con la familia o amigos. Variedades Coca-Cola, Sprite o Fanta.',
    tiempoPreparacion: 'Inmediata',
    popular: false,
    imagen: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 9,
    nombre: 'Jugo Natural de Frambuesa 500ml',
    categoria: 'bebidas',
    precio: 2500,
    precioOriginal: 2500,
    enOferta: false,
    descuento: 0,
    stock: 14,
    stockMinimo: 4,
    descripcion: 'Exquisita pulpa natural de frambuesas del sur de Chile, endulzado o al natural.',
    tiempoPreparacion: '5 min',
    popular: true,
    imagen: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 10,
    nombre: 'Mote con Huesillo Tradicional',
    categoria: 'postres',
    precio: 2800,
    precioOriginal: 3200,
    enOferta: true,
    descuento: 12,
    stock: 20,
    stockMinimo: 5,
    descripcion: 'Vaso de 500ml con dos huesillos deshidratados en su néctar de chancaca y canela, con abundante mote de trigo tierno.',
    tiempoPreparacion: 'Inmediata',
    popular: true,
    imagen: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 11,
    nombre: 'Torta Tres Leches Artesanal',
    categoria: 'postres',
    precio: 3800,
    precioOriginal: 3800,
    enOferta: false,
    descuento: 0,
    stock: 1, // Stock crítico!
    stockMinimo: 4,
    descripcion: 'Porción generosa de bizcochuelo esponjoso empapado en tres tipos de leche y coronado con merengue suizo.',
    tiempoPreparacion: 'Inmediata',
    popular: false,
    imagen: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_USERS = [
  {
    id: 'USR-01',
    nombre: 'Pedro',
    apellidos: 'Becker Hacker',
    email: 'pedro.becker20@example.com',
    password: 'password123',
    telefono: '+56 9 1234 5678',
    rol: 'cliente',
    direccion: {
      calle: 'Los Crisantemos, Edificio Norte',
      departamento: 'Depto 603',
      region: 'Región Metropolitana de Santiago',
      comuna: 'Cerrillos',
      indicaciones: 'El martes no estaremos en el depto, pero puede dejárselo con el conserje.'
    },
    fechaRegistro: '2026-03-15'
  },
  {
    id: 'USR-02',
    nombre: 'Administrador',
    apellidos: 'Cóndor Food',
    email: 'admin@condorfood.cl',
    password: 'admin',
    telefono: '+56 9 9988 7766',
    rol: 'admin',
    direccion: {
      calle: 'Av. Libertador Bernardo O\'Higgins 1234',
      departamento: 'Piso 8',
      region: 'Región Metropolitana de Santiago',
      comuna: 'Santiago Centro',
      indicaciones: 'Oficina Central Cóndor Food'
    },
    fechaRegistro: '2026-01-01'
  },
  {
    id: 'USR-03',
    nombre: 'Camila',
    apellidos: 'Soto Valdés',
    email: 'camila.soto@correo.cl',
    password: 'password123',
    telefono: '+56 9 7654 3210',
    rol: 'cliente',
    direccion: {
      calle: 'Av. Providencia 1920',
      departamento: '402',
      region: 'Región Metropolitana de Santiago',
      comuna: 'Providencia',
      indicaciones: 'Timbre número 402'
    },
    fechaRegistro: '2026-05-10'
  }
];

export const INITIAL_ORDERS = [
  {
    id: '20240705',
    fecha: '2026-07-05 20:30',
    clienteId: 'USR-01',
    cliente: {
      nombre: 'Pedro',
      apellidos: 'Becker',
      email: 'pedro.becker20@example.com',
      calle: 'Los Crisantemos, Edificio Norte',
      departamento: 'Depto 603',
      region: 'Región Metropolitana de Santiago',
      comuna: 'Cerrillos',
      indicaciones: 'El martes no estaremos en el depto, pero puede dejárselo con el conserje.'
    },
    items: [
      { productoId: 1, nombre: 'Hamburguesa Cóndor Magna', precio: 6500, cantidad: 2, subtotal: 13000, imagen: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&auto=format&fit=crop&q=80' },
      { productoId: 4, nombre: 'Chorrillana Porteña Tradicional', precio: 8900, cantidad: 1, subtotal: 8900, imagen: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=200&auto=format&fit=crop&q=80' },
      { productoId: 7, nombre: 'Bebida 500ml', precio: 1500, cantidad: 3, subtotal: 4500, imagen: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=200&auto=format&fit=crop&q=80' },
      { productoId: 8, nombre: 'Costo de Envío', precio: 2375, cantidad: 1, subtotal: 2375, imagen: '' }
    ],
    subtotal: 26400,
    costoEnvio: 2375,
    total: 28775,
    metodoPago: 'Webpay / Débito',
    estado: 'Entregado'
  },
  {
    id: '20240706',
    fecha: '2026-10-25 14:15',
    clienteId: 'USR-03',
    cliente: {
      nombre: 'Camila',
      apellidos: 'Soto Valdés',
      email: 'camila.soto@correo.cl',
      calle: 'Av. Providencia 1920',
      departamento: '402',
      region: 'Región Metropolitana de Santiago',
      comuna: 'Providencia',
      indicaciones: 'Timbre 402'
    },
    items: [
      { productoId: 3, nombre: 'Combo Cóndor Familiar', precio: 18990, cantidad: 1, subtotal: 18990, imagen: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=200&auto=format&fit=crop&q=80' }
    ],
    subtotal: 18990,
    costoEnvio: 0,
    total: 18990,
    metodoPago: 'Tarjeta de Crédito',
    estado: 'En Reparto'
  },
  {
    id: '20240707',
    fecha: '2026-10-26 19:40',
    clienteId: 'USR-01',
    cliente: {
      nombre: 'Pedro',
      apellidos: 'Becker',
      email: 'pedro.becker20@example.com',
      calle: 'Los Crisantemos, Edificio Norte',
      departamento: 'Depto 603',
      region: 'Región Metropolitana de Santiago',
      comuna: 'Cerrillos',
      indicaciones: 'Llamar al celular al llegar'
    },
    items: [
      { productoId: 2, nombre: 'Hamburguesa Clásica con Queso', precio: 5000, cantidad: 2, subtotal: 10000, imagen: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=200&auto=format&fit=crop&q=80' },
      { productoId: 5, nombre: 'Papas Fritas Rústicas Grandes', precio: 2500, cantidad: 1, subtotal: 2500, imagen: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=200&auto=format&fit=crop&q=80' }
    ],
    subtotal: 12500,
    costoEnvio: 1500,
    total: 14000,
    metodoPago: 'Efectivo',
    estado: 'En Preparación'
  }
];

export const INITIAL_BLOGS = [
  {
    id: 1,
    titulo: 'Los secretos de la mejor hamburguesa artesanal chilena',
    resumen: 'Aprende sobre la molienda de carne nacional, el balance perfecto de grasa 80/20 y el tostado en pan brioche.',
    autor: 'Chef Rodrigo Tapia',
    fecha: '2026-10-18',
    categoria: 'Cocina & Técnicas',
    tiempoLectura: '4 min',
    imagen: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=80',
    contenido: [
      'En Cóndor Food creemos que una gran hamburguesa no nace por accidente, sino por respeto a los ingredientes locales.',
      'El secreto principal está en la proporción cárnica: un blend de huachalomo y sobrecostilla con 80% carne magra y 20% grasa natural para lograr jugosidad extrema sin resultar grasosa.',
      'El sellado a alta temperatura en plancha de hierro fundido produce la clásica Reacción de Maillard, creando una costra crocante y caramelizada que encierra todos los sabores en su interior.',
      'Finalmente, el pan brioche debe ser ligeramente tostado con mantequilla de campo para evitar que absorba la humedad de la salsa Cóndor y mantenga su textura firme hasta el último bocado.'
    ]
  },
  {
    id: 2,
    titulo: 'Delivery sustentable y rápido: El compromiso Cóndor Food',
    resumen: 'Cómo optimizamos nuestras rutas de despacho y utilizamos envases 100% compostables sin plásticos de un solo uso.',
    autor: 'Equipo de Sustentabilidad',
    fecha: '2026-10-22',
    categoria: 'Medio Ambiente',
    tiempoLectura: '3 min',
    imagen: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?w=800&auto=format&fit=crop&q=80',
    contenido: [
      'Llegar "altiro a tu hogar" no solo es cuestión de velocidad, sino de conciencia ecológica y responsabilidad con nuestras comunidades.',
      'En este segundo semestre hemos eliminado por completo el plumavit y plásticos convencionales, reemplazándolos por cajas de bagazo de caña de azúcar y papel kraft reciclado.',
      'Nuestras bolsas térmicas de reparto son reutilizables y nuestras flotas de motos eléctricas han reducido en un 42% la huella de carbono por pedido en las comunas de Santiago.',
      'Agradecemos a todos nuestros clientes por unirse a este cambio que beneficia a nuestro planeta.'
    ]
  },
  {
    id: 3,
    titulo: 'Guía de maridaje: Salsas caseras y bebidas refrescantes',
    resumen: 'Descubre qué bebida y salsa combinan mejor con cada corte y hamburguesa para llevar tu pedido al siguiente nivel.',
    autor: 'Carolina Morales - Sommelier Culinaria',
    fecha: '2026-10-24',
    categoria: 'Consejos Gastronómicos',
    tiempoLectura: '5 min',
    imagen: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=800&auto=format&fit=crop&q=80',
    contenido: [
      'Combinar adecuadamente la grasa, la acidez y el picor realza el sabor de cualquier plato fast-food artesanal.',
      'Para nuestra Hamburguesa Cóndor Magna, recomendamos la salsa Tártara suave con toques de alcaparras y un jugo natural de frambuesa bien frío que corta la intensidad del queso cheddar.',
      'Si prefieres la Chorrillana Porteña, el maridaje indiscutible es una bebida de cola bien carbonatada con hielo, acompañada de nuestra salsa de ají verde suave con cilantro.',
      '¡Atrévete a probar y encuentra tu combinación preferida en cada pedido!'
    ]
  }
];

export const INITIAL_DELIVERIES = [
  {
    id: 1,
    pedidoId: 20240705,
    repartidorNombre: 'Esteban Paredes',
    patenteVehiculo: 'JJ-1234',
    direccionEntrega: 'Los Crisantemos, Edificio Norte, Cerrillos',
    estado: 'ENTREGADO',
    fechaSalida: '2026-07-05 20:35',
    fechaEntrega: '2026-07-05 20:58'
  },
  {
    id: 2,
    pedidoId: 20240706,
    repartidorNombre: 'Matías Soto',
    patenteVehiculo: 'KL-5678',
    direccionEntrega: 'Av. Providencia 1920, Providencia',
    estado: 'EN_CAMINO',
    fechaSalida: '2026-10-25 14:20',
    fechaEntrega: null
  },
  {
    id: 3,
    pedidoId: 20240707,
    repartidorNombre: 'Gonzalo Fierro',
    patenteVehiculo: 'MN-9012',
    direccionEntrega: 'Los Crisantemos 402, Cerrillos',
    estado: 'PENDIENTE',
    fechaSalida: null,
    fechaEntrega: null
  }
];

export const INITIAL_PAYMENTS = [
  {
    id: 1,
    pedidoId: 20240705,
    monto: 28775,
    metodoPago: 'WEBPAY_DEBITO',
    estado: 'APROBADO',
    transaccionId: 'TX-89234812',
    fechaPago: '2026-07-05 20:32'
  },
  {
    id: 2,
    pedidoId: 20240706,
    monto: 18990,
    metodoPago: 'WEBPAY_CREDITO',
    estado: 'APROBADO',
    transaccionId: 'TX-90123841',
    fechaPago: '2026-10-25 14:17'
  },
  {
    id: 3,
    pedidoId: 20240707,
    monto: 14000,
    metodoPago: 'EFECTIVO',
    estado: 'PENDIENTE',
    transaccionId: 'TX-EFECTIVO-01',
    fechaPago: '2026-10-26 19:42'
  }
];

export const INITIAL_SUPPLIERS = [
  {
    idProveedor: 1,
    nombreEmpresa: 'Carnes Premium del Sur SpA',
    rutEmpresa: '76.890.123-4',
    direccion: 'Camino Melipilla 1250, Maipú',
    telefono: '+56 2 2890 1200',
    correo: 'ventas@carnespremium.cl'
  },
  {
    idProveedor: 2,
    nombreEmpresa: 'Panadería Tradicional Brioche Ltda',
    rutEmpresa: '77.456.789-1',
    direccion: 'Av. Matta 450, Santiago',
    telefono: '+56 2 2555 4321',
    correo: 'contacto@panaderiabrioche.cl'
  },
  {
    idProveedor: 3,
    nombreEmpresa: 'Agrícola Valle Central S.A.',
    rutEmpresa: '78.112.334-K',
    direccion: 'Ruta 5 Sur Km 45, Paine',
    telefono: '+56 9 7890 1122',
    correo: 'pedidos@vallecentral.cl'
  },
  {
    idProveedor: 4,
    nombreEmpresa: 'Distribuidora Lácteos Los Volcanes',
    rutEmpresa: '79.223.445-5',
    direccion: 'Av. El Salto 3000, Recoleta',
    telefono: '+56 2 2789 6543',
    correo: 'contacto@losvolcanes.cl'
  }
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    pedidoId: 20240705,
    usuarioEmail: 'pedro.becker20@example.com',
    mensaje: '¡Tu pedido #20240705 ha sido entregado exitosamente! Buen provecho.',
    fechaEnvio: '2026-07-05 20:59'
  },
  {
    id: 2,
    pedidoId: 20240706,
    usuarioEmail: 'camila.soto@correo.cl',
    mensaje: 'Tu pedido #20240706 va en camino con el repartidor Matías Soto (Patente: KL-5678).',
    fechaEnvio: '2026-10-25 14:21'
  },
  {
    id: 3,
    pedidoId: 20240707,
    usuarioEmail: 'pedro.becker20@example.com',
    mensaje: 'Pedido #20240707 recibido en cocina. Estamos preparando tus platillos.',
    fechaEnvio: '2026-10-26 19:41'
  }
];


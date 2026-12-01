-- ===================================================================
-- SCRIPT DE INICIALIZACION Y CARGA DE DATOS - CONDOR FOOD (EVALUACION 3)
-- Asignatura: DSY1104 Desarrollo Fullstack II - Duoc UC
-- ===================================================================

-- 1. BASE DE DATOS DE AUTENTICACION
CREATE DATABASE IF NOT EXISTS condorfood_autenticacion CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE condorfood_autenticacion;

CREATE TABLE IF NOT EXISTS usuarios_auth (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol VARCHAR(50) NOT NULL
);

INSERT INTO usuarios_auth (username, password, rol) VALUES
('admin@condorfood.cl', 'admin123', 'ADMIN'),
('vendedor@condorfood.cl', 'vendedor123', 'VENDEDOR'),
('cliente@condorfood.cl', 'cliente123', 'CLIENTE')
ON DUPLICATE KEY UPDATE rol=VALUES(rol);

-- 2. BASE DE DATOS DE USUARIOS
CREATE DATABASE IF NOT EXISTS condorfood_usuarios CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE condorfood_usuarios;

CREATE TABLE IF NOT EXISTS usuarios (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    run VARCHAR(20) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    correo VARCHAR(100) NOT NULL UNIQUE,
    telefono VARCHAR(30) NOT NULL,
    direccion VARCHAR(200) NOT NULL,
    password VARCHAR(255) NOT NULL,
    rol VARCHAR(50) NOT NULL,
    estado VARCHAR(20) DEFAULT 'ACTIVO',
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO usuarios (run, nombre, apellido, correo, telefono, direccion, password, rol, estado, fecha_registro) VALUES
('11.111.111-1', 'Ignacio', 'Herrera', 'admin@condorfood.cl', '+56 9 1234 5678', 'Av. Providencia 1234, Santiago', 'admin123', 'ADMIN', 'ACTIVO', NOW()),
('22.222.222-2', 'Camila', 'Vargas', 'vendedor@condorfood.cl', '+56 9 8765 4321', 'Calle Estado 450, Santiago Centro', 'vendedor123', 'VENDEDOR', 'ACTIVO', NOW()),
('33.333.333-3', 'Matías', 'Fernández', 'cliente@condorfood.cl', '+56 9 5555 4444', 'Av. Apoquindo 4800, Las Condes', 'cliente123', 'CLIENTE', 'ACTIVO', NOW())
ON DUPLICATE KEY UPDATE nombre=VALUES(nombre);

-- 3. BASE DE DATOS DE INVENTARIO (PRODUCTOS)
CREATE DATABASE IF NOT EXISTS condorfood_inventario CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE condorfood_inventario;

CREATE TABLE IF NOT EXISTS inventario (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nombre_producto VARCHAR(150) NOT NULL,
    descripcion TEXT,
    precio INT NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    stock INT DEFAULT 50,
    stock_minimo INT DEFAULT 10,
    imagen VARCHAR(255) DEFAULT '/assets/img/default.jpg'
);

INSERT INTO inventario (id, nombre_producto, descripcion, precio, categoria, stock, stock_minimo, imagen) VALUES
(1, 'Hamburguesa Clásica Cóndor', 'Carne 180g, queso cheddar derretido, lechuga hidropónica, tomate fresco y salsa tártara de la casa en pan brioche.', 6990, 'hamburguesas', 25, 10, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop'),
(2, 'Hamburguesa La Chacarera', 'Carne 180g con auténtico poroto verde fresco al dente, rodajas de tomate, ají verde encurtido y mayonesa casera chilena.', 7990, 'hamburguesas', 18, 10, 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop'),
(3, 'Hamburguesa Doble Cuarto', 'Doble porción de carne Angus 360g, cuádruple queso americano, cebolla morada caramelizada y pepinillos agridulces.', 8990, 'hamburguesas', 12, 10, 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop'),
(4, 'Combo Cóndor Legendario', 'Hamburguesa Clásica + Papas Fritas Supremas medianas + Bebida 500ml a elección. El combo más pedido de la casa.', 9990, 'combos', 30, 10, 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&auto=format&fit=crop'),
(5, 'Combo Familiar Cordillera', '4 Hamburguesas Clásicas + 2 Porciones familiares de Papas + 4 Bebidas 500ml + 4 Empanaditas Cóndor de cortesía.', 28990, 'combos', 15, 5, 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600&auto=format&fit=crop'),
(6, 'Papas Fritas Cóndor Rústicas', 'Corte rústico artesanal con piel, fritas dos veces para máxima crocancia exterior y suavidad interior, sazonadas con sal de mar.', 3490, 'acompanamientos', 40, 15, 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop'),
(7, 'Papas Fritas Supremas Cheddar & Bacon', 'Papas rústicas bañadas en abundante salsa de queso cheddar fundido, tocino crujiente picado y cebollín fresco.', 4990, 'acompanamientos', 5, 10, 'https://images.unsplash.com/photo-1585109649139-366815a0d713?w=600&auto=format&fit=crop'),
(8, 'Aros de Cebolla Crocantes', 'Aros de cebolla morada dulce rebozados en panko crujiente y servidos con salsa barbacoa ahumada.', 3990, 'acompanamientos', 2, 10, 'https://images.unsplash.com/photo-1639024471285-0af5085f6475?w=600&auto=format&fit=crop'),
(9, 'Bebida Lata 350ml', 'Lata fría de 350ml: Coca-Cola original, Coca-Cola Zero, Sprite o Fanta naranja.', 1790, 'bebidas', 60, 20, 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop'),
(10, 'Jugo Natural de Frambuesa', 'Pulpa 100% natural de frambuesa del Valle de Curicó, endulzado suavemente con azúcar de caña orgánica (400ml).', 2890, 'bebidas', 22, 10, 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop'),
(11, 'Postre Torta Amor en Vaso', 'Capas de hojarasca crujiente artesanal, manjar blanco de campo, crema chantilly fresca y mermelada de frambuesas ácidas.', 3690, 'postres', 14, 10, 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop'),
(12, 'Helado Artesanal Lúcuma Manjar', 'Copa de helado artesanal de lúcuma chilena con veta de manjar casero y nueces tostadas picadas.', 3290, 'postres', 20, 10, 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&auto=format&fit=crop')
ON DUPLICATE KEY UPDATE nombre_producto=VALUES(nombre_producto);

-- 4. BASE DE DATOS DE PEDIDOS (ORDENES)
CREATE DATABASE IF NOT EXISTS condorfood_pedidos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE condorfood_pedidos;

CREATE TABLE IF NOT EXISTS pedidos (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cliente_nombre VARCHAR(150) NOT NULL,
    cliente_correo VARCHAR(100) NOT NULL,
    cliente_telefono VARCHAR(30),
    direccion VARCHAR(200) NOT NULL,
    comuna VARCHAR(100),
    total INT NOT NULL,
    estado VARCHAR(50) DEFAULT 'PENDIENTE',
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO pedidos (id, cliente_nombre, cliente_correo, cliente_telefono, direccion, comuna, total, estado, fecha) VALUES
(20240701, 'Matías Fernández', 'cliente@condorfood.cl', '+56 9 5555 4444', 'Av. Apoquindo 4800, Depto 502', 'Las Condes', 18470, 'ENTREGADO', DATE_SUB(NOW(), INTERVAL 3 DAY)),
(20240702, 'Carla Muñoz', 'carla.munoz@gmail.com', '+56 9 7777 8888', 'Los Leones 1540', 'Providencia', 13980, 'EN_REPARTO', DATE_SUB(NOW(), INTERVAL 1 DAY)),
(20240703, 'Rodrigo Soto', 'rodrigo.soto@hotmail.com', '+56 9 3333 2222', 'San Diego 240, Depto 12B', 'Santiago Centro', 9990, 'EN_PREPARACION', NOW())
ON DUPLICATE KEY UPDATE cliente_nombre=VALUES(cliente_nombre);

-- 5. BASE DE DATOS DE FACTURACION (BOLETAS)
CREATE DATABASE IF NOT EXISTS condorfood_facturacion CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE condorfood_facturacion;

CREATE TABLE IF NOT EXISTS facturas (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    numero_boleta VARCHAR(50) NOT NULL UNIQUE,
    id_pedido BIGINT NOT NULL,
    cliente_nombre VARCHAR(150) NOT NULL,
    cliente_correo VARCHAR(100) NOT NULL,
    total INT NOT NULL,
    iva INT NOT NULL,
    subtotal INT NOT NULL,
    fecha_emision DATETIME DEFAULT CURRENT_TIMESTAMP,
    metodo_pago VARCHAR(50) DEFAULT 'WEBPAY'
);

INSERT INTO facturas (numero_boleta, id_pedido, cliente_nombre, cliente_correo, total, iva, subtotal, fecha_emision, metodo_pago) VALUES
('BOL-20240701', 20240701, 'Matías Fernández', 'cliente@condorfood.cl', 18470, 2949, 15521, DATE_SUB(NOW(), INTERVAL 3 DAY), 'WEBPAY_CREDITO'),
('BOL-20240702', 20240702, 'Carla Muñoz', 'carla.munoz@gmail.com', 13980, 2232, 11748, DATE_SUB(NOW(), INTERVAL 1 DAY), 'WEBPAY_DEBITO'),
('BOL-20240703', 20240703, 'Rodrigo Soto', 'rodrigo.soto@hotmail.com', 9990, 1595, 8395, NOW(), 'WEBPAY_DEBITO')
ON DUPLICATE KEY UPDATE cliente_nombre=VALUES(cliente_nombre);

-- 6. BASE DE DATOS DE PAGOS (TRANSACCIONES WEBPAY)
CREATE DATABASE IF NOT EXISTS condorfood_pagos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE condorfood_pagos;

CREATE TABLE IF NOT EXISTS pagos (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    monto DOUBLE NOT NULL,
    metodo_pago VARCHAR(50) DEFAULT 'WEBPAY',
    estado VARCHAR(50) NOT NULL,
    transaccion_id VARCHAR(100) NOT NULL,
    fecha_pago DATETIME DEFAULT CURRENT_TIMESTAMP,
    pedido_id BIGINT NOT NULL
);

INSERT INTO pagos (id, monto, metodo_pago, estado, transaccion_id, fecha_pago, pedido_id) VALUES
(1, 18470, 'WEBPAY', 'PAGADO', 'TX-984321', DATE_SUB(NOW(), INTERVAL 3 DAY), 20240701),
(2, 13980, 'WEBPAY', 'PAGADO', 'TX-984322', DATE_SUB(NOW(), INTERVAL 1 DAY), 20240702),
(3, 9990, 'WEBPAY', 'PAGADO', 'TX-984323', NOW(), 20240703)
ON DUPLICATE KEY UPDATE estado=VALUES(estado);

-- 7. BASE DE DATOS DE DELIVERY (DESPACHOS Y REPARTIDORES)
CREATE DATABASE IF NOT EXISTS condorfood_delivery CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE condorfood_delivery;

CREATE TABLE IF NOT EXISTS delivery (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    patente_vehiculo VARCHAR(50) NOT NULL,
    direccion_entrega VARCHAR(255) NOT NULL,
    repartidor_nombre VARCHAR(100) NOT NULL,
    pedido_id BIGINT NOT NULL,
    estado VARCHAR(50) NOT NULL,
    fecha_salida DATETIME,
    fecha_entrega DATETIME
);

INSERT INTO delivery (id, patente_vehiculo, direccion_entrega, repartidor_nombre, pedido_id, estado, fecha_salida, fecha_entrega) VALUES
(1, 'JK-5521', 'Av. Apoquindo 4800, Depto 502, Las Condes', 'Carlos Rivas', 20240701, 'ENTREGADO', DATE_SUB(NOW(), INTERVAL 3 DAY), DATE_SUB(NOW(), INTERVAL 3 DAY)),
(2, 'TR-9942', 'Los Leones 1540, Providencia', 'Felipe Valdés', 20240702, 'EN_CAMINO', DATE_SUB(NOW(), INTERVAL 1 HOUR), NULL),
(3, 'AB-1234', 'San Diego 240, Depto 12B, Santiago Centro', 'Rodrigo Díaz', 20240703, 'PENDIENTE', NULL, NULL)
ON DUPLICATE KEY UPDATE repartidor_nombre=VALUES(repartidor_nombre);

-- 8. BASE DE DATOS DE PROVEEDORES (CONVENIOS Y ABASTECIMIENTO)
CREATE DATABASE IF NOT EXISTS condorfood_proveedor CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE condorfood_proveedor;

CREATE TABLE IF NOT EXISTS proveedores (
    id_proveedor BIGINT AUTO_INCREMENT PRIMARY KEY,
    nombre_empresa VARCHAR(150) NOT NULL,
    rut_empresa VARCHAR(50) NOT NULL,
    direccion VARCHAR(255) NOT NULL,
    telefono VARCHAR(50) NOT NULL,
    correo VARCHAR(100) NOT NULL
);

INSERT INTO proveedores (id_proveedor, nombre_empresa, rut_empresa, direccion, telefono, correo) VALUES
(1, 'Carnes del Sur Ltda.', '76.123.456-7', 'Panamericana Sur Km 45, Buin', '+56 2 2845 1100', 'ventas@carnesdelsur.cl'),
(2, 'Panadería & Bollería Valparaíso', '78.987.654-3', 'Av. Argentina 890, Valparaíso', '+56 32 254 7890', 'pedidos@panaderiavalpo.cl'),
(3, 'Distribuidora Hortalizas del Valle', '77.456.789-1', 'Camino a Melipilla 4500, Maipú', '+56 9 7654 3210', 'contacto@hortalizasvalle.cl'),
(4, 'Lácteos & Quesos Cordillera', '79.321.654-K', 'Fundo El Roble s/n, Los Ángeles', '+56 43 234 5678', 'contacto@lacteoscordillera.cl')
ON DUPLICATE KEY UPDATE nombre_empresa=VALUES(nombre_empresa);

-- 9. BASE DE DATOS DE NOTIFICACIONES (AVISOS A CLIENTES)
CREATE DATABASE IF NOT EXISTS condorfood_notificaciones CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE condorfood_notificaciones;

CREATE TABLE IF NOT EXISTS notificacion (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    pedido_id BIGINT,
    usuario_email VARCHAR(100) NOT NULL,
    mensaje TEXT NOT NULL,
    fecha_envio DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO notificacion (id, pedido_id, usuario_email, mensaje, fecha_envio) VALUES
(1, 20240701, 'cliente@condorfood.cl', 'Tu pedido #20240701 ha sido entregado exitosamente por Carlos Rivas. ¡Buen provecho!', DATE_SUB(NOW(), INTERVAL 3 DAY)),
(2, 20240702, 'carla.munoz@gmail.com', 'Tu pedido #20240702 ya va en camino hacia Los Leones 1540 en vehículo TR-9942.', DATE_SUB(NOW(), INTERVAL 1 HOUR)),
(3, 20240703, 'rodrigo.soto@hotmail.com', '¡Pago recibido! Tu pedido #20240703 está en cocina en preparación.', NOW())
ON DUPLICATE KEY UPDATE mensaje=VALUES(mensaje);

-- 10. BASE DE DATOS DE REPORTES (MÉTRICAS Y ANALÍTICA)
CREATE DATABASE IF NOT EXISTS condorfood_reportes CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE condorfood_reportes;

CREATE TABLE IF NOT EXISTS reporte (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    tipo_reporte VARCHAR(100) NOT NULL,
    descripcion TEXT,
    fecha_generacion DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO reporte (id, tipo_reporte, descripcion, fecha_generacion) VALUES
(1, 'VENTAS_DIARIAS', 'Cierre de ventas diarias exitoso con 3 órdenes procesadas en plataforma.', NOW()),
(2, 'DESPACHOS_ON_TIME', 'Tasa de entregas a tiempo sobre el 95% en la Región Metropolitana.', NOW())
ON DUPLICATE KEY UPDATE tipo_reporte=VALUES(tipo_reporte);

-- Mensaje de éxito
SELECT 'Bases de datos y tablas de Cóndor Food inicializadas correctamente con éxito' AS Estado;

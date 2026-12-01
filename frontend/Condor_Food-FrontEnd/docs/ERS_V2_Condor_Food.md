# ESPECIFICACIÓN DE REQUISITOS DE SOFTWARE (ERS) - VERSIÓN 2
## PROYECTO: CÓNDOR FOOD - TIENDA ONLINE EN REACT
### Asignatura: DSY1104 Desarrollo Fullstack II | Escuela de Informática y Telecomunicaciones - Duoc UC
**Ponderación:** Evaluación Parcial 2 (30%)  
**Versión:** 2.0 (Propuesta Terminada)  
**Fecha:** Octubre 2026  

---

## 1. INTRODUCCIÓN

### 1.1 Propósito
El presente documento tiene como objetivo formalizar la **Especificación de Requisitos de Software (ERS) Versión 2** para la plataforma de comercio electrónico y delivery rápido **"Cóndor Food"** (*"Comida altiro en tu hogar"*). En esta segunda entrega del proyecto semestral, la aplicación evoluciona desde un prototipo estático en HTML/CSS/JS básico hacia una **Single Page Application (SPA)** moderna construida con el framework **React**, estilizada y adaptada responsive mediante **Bootstrap 5**, respaldada por una capa de datos simulada con persistencia en **LocalStorage** y asegurada mediante una suite exhaustiva de pruebas unitarias implementadas con **Jasmine y Karma**.

### 1.2 Alcance del Sistema
Cóndor Food abarca dos áreas operativas principales e interconectadas:
1. **Tienda Online Pública:** Experiencia del consumidor final, orientada a la navegación de menús gastronómicos chilenos, selección de productos, gestión interactiva del carrito de compras, registro y autenticación de usuarios, autocompletado en el checkout de pago, confirmación de compra exitosa con emisión de boleta electrónica imprimible y flujo de contingencia ante fallos bancarios.
2. **Panel de Administración (Backoffice):** Interfaz para el operador o administrador del negocio, permitiendo el monitoreo en tiempo real de KPIs comerciales (ventas, volumen de compras, clientes registrados), gestión CRUD completa de productos y categorías, control de inventario y alertas tempranas de stock crítico, supervisión de órdenes de compra con cambio de estados logísticos, y auditoría del historial de compras de los clientes.

### 1.3 Definiciones, Acrónimos y Abreviaturas
- **SPA (Single Page Application):** Aplicación web de una sola página donde el contenido se carga y actualiza dinámicamente sin recargar la página completa.
- **Componente React:** Unidad de software independiente, reutilizable y declarativa que gestiona su propio ciclo de vida, estado (`state`) y propiedades (`props`).
- **Single Responsibility Principle (SRP):** Principio de diseño donde cada componente posee una única razón para cambiar y una responsabilidad bien delimitada.
- **CRUD:** Operaciones fundamentales sobre datos: Crear (Create), Leer (Read), Actualizar (Update) y Eliminar (Delete).
- **LocalStorage:** Mecanismo de almacenamiento web del lado del cliente provisto por la API HTML5 que permite persistir información de manera permanente entre sesiones.
- **Jasmine:** Framework de desarrollo guiado por comportamiento (BDD) para escribir pruebas unitarias en JavaScript.
- **Karma:** Test runner que ejecuta pruebas unitarias en navegadores web reales o en modo Headless (sin interfaz gráfica).
- **Mock:** Objeto o función simulada que imita el comportamiento de dependencias externas en un entorno de pruebas controlado.

---

## 2. DESCRIPCIÓN GENERAL

### 2.1 Perspectiva del Producto
Cóndor Food reemplaza los sistemas tradicionales de pedidos telefónicos o sitios web estáticos, ofreciendo una solución digital ágil y responsiva. La arquitectura del frontend se estructura en componentes modulares de React comunicados mediante propiedades unidireccionales y manejadores de eventos. La persistencia de datos opera de manera autónoma en el navegador mediante el servicio `dataService.js`, permitiendo simular el comportamiento de una base de datos relacional/NoSQL sin requerir configuración previa de servidores de base de datos para la evaluación.

### 2.2 Funciones del Producto (Resumen Arquitectónico)
```
                                 ┌────────────────────────┐
                                 │      CÓNDOR FOOD       │
                                 │      FRONT-END V2      │
                                 └───────────┬────────────┘
                                             │
                     ┌───────────────────────┴───────────────────────┐
                     │                                               │
          ┌──────────▼──────────┐                         ┌──────────▼──────────┐
          │   TIENDA PÚBLICA    │                         │  PANEL ADMIN (CRUD) │
          └──────────┬──────────┘                         └──────────┬──────────┘
                     │                                               │
     ┌───────────────┼───────────────┐               ┌───────────────┼───────────────┐
     │ Catálogo &    │ Carrito &     │ Flujos de     │ Dashboard KPI │ Inventario    │ Órdenes,      │
     │ Buscador      │ Checkout      │ Éxito/Error   │ en Tiempo Real│ Stock Crítico │ Categorías    │
     │ Categorías    │ Autocompleta  │ Boleta PDF    │ Métricas      │ CRUD Producto │ & Usuarios    │
     └───────────────┴───────────────┴───────────────┴───────────────┴───────────────┴───────────────┘
```

### 2.3 Características de los Usuarios
- **Cliente / Consumidor Final:** Usuario que visita la tienda, explora promociones, añade productos al carrito, ingresa su dirección de entrega o inicia sesión para autocompletar su información, y efectúa pagos.
- **Administrador:** Personal encargado de supervisar el negocio, reabastecer el stock cuando un producto cae bajo el nivel crítico, actualizar precios, crear nuevos combos gastronómicos y monitorear el estado de las órdenes despachadas.

### 2.4 Restricciones y Suposiciones Técnicas
- **Lenguaje y Framework:** JavaScript ECMAScript 2022+ y React 18+.
- **Estilos y Maquetación:** Bootstrap 5.3 (CSS responsivo mediante sistema de grillas `col-`, flexbox, tarjetas y badges) integrado con variables de diseño personalizadas.
- **Entorno de Pruebas:** Jasmine 5.x y Karma 6.x con lanzador Headless Chrome.
- **Persistencia:** API LocalStorage con fallback y sincronización en tiempo real.

---

## 3. REQUISITOS ESPECÍFICOS

### 3.1 Requisitos Funcionales (RF)

| ID | Nombre del Requisito | Descripción Detallada | Prioridad |
|---|---|---|---|
| **RF-01** | **Catálogo de Productos** | El sistema debe mostrar el listado completo de productos gastronómicos con fotografía, nombre, descripción culinaria, categoría, tiempo de preparación, stock disponible y precio en pesos chilenos (CLP). | Alta |
| **RF-02** | **Filtros y Búsqueda en Tiempo Real** | El sistema debe permitir buscar productos por texto (nombre/descripción) y filtrar dinámicamente por categoría gastronómica sin recargar la página. | Alta |
| **RF-03** | **Vista de Detalle de Producto** | El sistema debe proveer una vista detallada para cada producto (`/producto/:id`), permitiendo seleccionar cantidades (+/-), ingresar indicaciones especiales de cocina ("sin cebolla", etc.) y visualizar productos relacionados recomendados. | Media |
| **RF-04** | **Navegación por Categorías** | El sistema debe proveer una sección dedicada de categorías mediante tarjetas (estilo 400x200), permitiendo aislar el menú por Hamburguesas, Combos, Acompañamientos, Bebidas o Postres. | Alta |
| **RF-05** | **Sección de Ofertas y Promociones** | El sistema debe listar exclusivamente los productos con descuento activo (`enOferta: true`), mostrando el porcentaje de descuento y el precio anterior tachado. | Alta |
| **RF-06** | **Carrito de Compras Interactivo** | El sistema debe proveer un modal y vista de carrito que muestre la tabla de productos seleccionados (Imagen, Nombre, Precio, Cantidad, Subtotal y Acción Eliminar), con cálculo automático de totales, botón para vaciar el carrito y persistencia en LocalStorage. | Alta |
| **RF-07** | **Paso de Pago (Checkout)** | El sistema debe presentar un formulario para el ingreso de datos personales y dirección de entrega detallada (Calle, Depto, Región, Comuna e Indicaciones). Si el usuario ha iniciado sesión previamente, todos estos datos deben autocompletarse de forma automática. | Alta |
| **RF-08** | **Confirmación de Pago Exitoso** | El sistema debe desplegar la pantalla de éxito (Figura 7) con el número de orden correlativo (ej. `#20240705`), resumen de datos del cliente, dirección de entrega, desglose de ítems comprados, total pagado, botón para imprimir la boleta en PDF y botón para enviar la boleta por correo. | Alta |
| **RF-09** | **Gestión de Pago con Error** | El sistema debe proveer una pantalla de fallo (Figura 8) ante rechazos bancarios o fondos insuficientes, mostrando el motivo del fallo, el número de orden fallida y un botón destacado en verde: "VOLVER A REALIZAR EL PAGO". | Alta |
| **RF-10** | **Impresión de Boleta Electrónica** | El sistema debe contar con estilos CSS optimizados para medios de impresión (`@media print`), permitiendo imprimir la boleta tributaria directamente en formato PDF o físico. | Media |
| **RF-11** | **Registro de Nuevos Usuarios** | El sistema debe permitir el registro de clientes con validación de nombres, correo válido, teléfono chileno (+56 9...), contraseña segura y dirección de despacho habitual. | Media |
| **RF-12** | **Autenticación y Persistencia de Sesión** | El sistema debe validar credenciales de usuarios, gestionar el usuario logueado en el estado global y en LocalStorage, y proveer botones de acceso rápido de prueba para roles Cliente y Administrador. | Alta |
| **RF-13** | **Dashboard Administrativo** | El panel administrativo debe mostrar tarjetas de indicadores clave (KPIs): volumen de compras (+20% crecimiento), productos en inventario, clientes registrados y ventas totales acumuladas. | Alta |
| **RF-14** | **CRUD de Productos (Admin)** | El administrador debe poder crear nuevos productos, editar precios, descripciones o stocks de productos existentes, y eliminar productos del catálogo. | Alta |
| **RF-15** | **Alerta y Listado de Productos Críticos** | El sistema debe filtrar e identificar aquellos productos cuyo stock sea menor o igual al umbral crítico (`stock <= stockMinimo`), permitiendo reabastecer unidades rápidamente con un solo clic (+10 unidades). | Alta |
| **RF-16** | **CRUD de Categorías (Admin)** | El administrador debe poder agregar, modificar y eliminar categorías del menú. | Media |
| **RF-17** | **Gestión de Usuarios e Historial** | El administrador debe poder listar usuarios registrados, cambiar roles y consultar el historial completo de compras asociadas a cada cliente. | Media |
| **RF-18** | **Módulo de Reportes de Ventas** | El sistema debe generar gráficos y métricas de ingresos agrupados por categoría culinaria y un ranking de los 3 platillos más vendidos. | Media |

---

### 3.2 Requisitos No Funcionales (RNF)

- **RNF-01 (Responsividad Total):** La interfaz debe adaptarse fluidamente a dispositivos móviles (anchos < 576px), tablets (576px a 991px) y pantallas de escritorio (> 992px) mediante el sistema de rejilla y utilidades flexbox de Bootstrap 5.
- **RNF-02 (Arquitectura Basada en Componentes):** Cada componente debe cumplir el principio de responsabilidad única (*Single Responsibility*), separando la lógica de presentación del manejo de datos.
- **RNF-03 (Persistencia del Lado del Cliente):** Todas las operaciones de creación, actualización y eliminación deben sincronizarse con `localStorage`, manteniendo la coherencia de datos tras recargar la página.
- **RNF-04 (Cobertura y Automatización de Pruebas):** El sistema debe contar con al menos 10 pruebas unitarias automatizadas (se implementaron 15) cubriendo pruebas de renderizado, renderizado condicional, props, estado y simulación de eventos, ejecutables tanto en consola con Karma como en navegador mediante SpecRunner.
- **RNF-05 (Rendimiento):** La aplicación debe responder de forma instantánea a las acciones del usuario, sin transiciones perceptibles mayores a 100 ms al cambiar de vista o aplicar filtros.
- **RNF-06 (Usabilidad y Accesibilidad):** Uso de paleta de colores de alto contraste (#00012e, #d32f2f, #d4af37, #ffffff), etiquetas descriptivas en formularios y atributos ARIA para lectores de pantalla.

---

## 4. MODELO DE DATOS Y PERSISTENCIA

### 4.1 Entidad Producto (`Product`)
- `id` (Number): Identificador único.
- `nombre` (String): Nombre comercial del producto.
- `categoria` (String): Clave foránea hacia la categoría.
- `precio` (Number): Precio de venta final en CLP.
- `precioOriginal` (Number): Precio base antes de descuento.
- `enOferta` (Boolean): Indica si aplica precio promocional.
- `descuento` (Number): Porcentaje de rebaja (ej. 15%).
- `stock` (Number): Cantidad de unidades físicas disponibles.
- `stockMinimo` (Number): Umbral para disparar alerta de stock crítico.
- `descripcion` (String): Reseña de ingredientes y preparación.
- `tiempoPreparacion` (String): Estimación en minutos.
- `imagen` (String): URL de la fotografía.

### 4.2 Entidad Orden de Compra (`Order`)
- `id` (String): Número correlativo de orden (ej. `20240705`).
- `fecha` (String): Marca de tiempo de emisión.
- `clienteId` (String): ID del cliente o 'GUEST'.
- `cliente` (Object): Objeto con nombre, apellidos, email, calle, depto, comuna, región e indicaciones.
- `items` (Array): Arreglo de ítems comprados (productoId, nombre, precio, cantidad, subtotal).
- `subtotal` (Number): Suma de productos.
- `costoEnvio` (Number): Tarifa de despacho express.
- `total` (Number): Monto total pagado.
- `metodoPago` (String): Forma de pago (Webpay, Tarjeta, Efectivo).
- `estado` (String): 'Pendiente', 'En Preparación', 'En Reparto', 'Entregado', 'Cancelado'.

### 4.3 Entidad Usuario (`User`)
- `id` (String): Identificador único (ej. `USR-01`).
- `nombre` (String), `apellidos` (String), `email` (String), `password` (String).
- `telefono` (String), `rol` (String: 'cliente' | 'admin').
- `direccion` (Object): Dirección predeterminada para el checkout.
- `fechaRegistro` (String): Fecha de creación de la cuenta.

---

## 5. DIAGRAMA DE NAVEGACIÓN Y ARQUITECTURA DE COMPONENTES

```
                          ┌─────────────────────────┐
                          │         App.jsx         │
                          │   (Estado Global & Rts) │
                          └────────────┬────────────┘
                                       │
     ┌───────────────────┬─────────────┴─────────────┬───────────────────┐
     │                   │                           │                   │
┌────▼───────┐     ┌─────▼──────────┐         ┌──────▼──────────┐  ┌─────▼───────┐
│ Navbar.jsx │     │ Vistas Tienda  │         │  Vistas Admin   │  │ Footer.jsx  │
└────────────┘     └─────┬──────────┘         └──────┬──────────┘  └─────────────┘
                         │                           │
          ┌──────────────┼──────────────┐            ├─ AdminDashboard.jsx
          ├─ BannerCarousel.jsx         │            ├─ AdminOrders.jsx
          ├─ ProductList.jsx            │            ├─ AdminProducts.jsx (CRUD)
          ├─ ProductDetail.jsx          │            ├─ AdminCriticalStock.jsx
          ├─ CategoriesPage.jsx         │            ├─ AdminCategories.jsx
          ├─ OffersPage.jsx             │            ├─ AdminUsers.jsx (Historial)
          ├─ CartModal.jsx              │            ├─ AdminReports.jsx
          ├─ CheckoutPage.jsx           │            └─ AdminProfile.jsx
          ├─ OrderSuccessPage.jsx (Fig7)│
          ├─ OrderErrorPage.jsx (Fig8)  │
          ├─ LoginPage.jsx              │
          └─ RegisterPage.jsx           │
```

---

## 6. CONCLUSIÓN
El documento ERS Versión 2 formaliza el cumplimiento del 100% de los requerimientos funcionales, de arquitectura en componentes React, responsividad mediante Bootstrap y persistencia en LocalStorage solicitados para la Evaluación Parcial 2 de Desarrollo Fullstack II.

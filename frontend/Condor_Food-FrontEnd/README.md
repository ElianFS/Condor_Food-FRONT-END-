# Cóndor Food - Front-End en React & Pruebas Unitarias Jasmine / Karma 🍔🦅
### Evaluación Parcial N° 2 (30%) - DSY1104 Desarrollo Fullstack II
**Institución:** Escuela de Informática y Telecomunicaciones — Duoc UC  
**Slogan:** *"Comida altiro en tu hogar"*  
**Versión:** 2.0 (Entrega Final - Propuesta Terminada)  

---

## 📋 Descripción del Proyecto
Este proyecto corresponde a la **Evaluación Parcial 2** del taller semestral de Desarrollo Fullstack II. La aplicación original en HTML/CSS/JS estático fue migrada integralmente a una **Single Page Application (SPA)** moderna construida con **React 18**, estilizada con **Bootstrap 5.3**, respaldada por persistencia en **LocalStorage** con operaciones CRUD completas y validada mediante **15 pruebas unitarias automatizadas** con **Jasmine y Karma** (100% aprobadas).

---

## ✨ Funcionalidades y Flujos Implementados

### 1. Tienda Online Pública (Figuras 1, 3, 4, 5, 6, 7 y 8)
- **Página Principal (Home):** Banner carrusel 1200x300 de lanzamientos, categorías destacadas estilo 400x200 y productos más pedidos.
- **Catálogo de Productos y Menú:** Búsqueda en tiempo real, filtros por categoría gastronómica y tarjetas interactivas de producto con precios en CLP.
- **Detalle de Producto (`/producto/:id`):** Vista detallada con selector de cantidades (+/-), notas especiales de cocina y productos relacionados.
- **Categorías (`/categorias`):** Exploración por especialidades (Hamburguesas, Combos, Acompañamientos, Bebidas y Postres).
- **Ofertas y Promociones (`/ofertas`):** Catálogo exclusivo de productos con descuento activo, porcentaje rebajado y precio original tachado.
- **Nosotros & Blog (`/nosotros`, `/blog`):** Información institucional, historia de Cóndor Food y artículos gastronómicos con detalle (Detalle Blog #1 y #2).
- **Contacto (`/contacto`):** Formulario controlado con validaciones en tiempo real y confirmación interactiva.
- **Carrito de Compras (Figura 5):** Tabla interactiva con foto, nombre, precio, selector de cantidades, subtotal y botón para eliminar.
- **Checkout / Paso de Pago (Figura 6):** Resumen de pedido, datos del cliente y dirección de entrega. **Autocompletado automático** si el usuario ha iniciado sesión.
- **Confirmación de Pago Exitoso (Figura 7):** Mensaje con check verde de compra exitosa, Nro de orden correlativo (`#20240705`), desglose de compra, botón **"Imprimir boleta en PDF"** y botón **"Enviar boleta por email"**.
- **Gestión de Pago con Error (Figura 8):** Mensaje con icono rojo de fallo bancario, desglose de la orden y botón verde destacado: **"VOLVER A REALIZAR EL PAGO"**.
- **Registro e Inicio de Sesión:** Autenticación con persistencia en LocalStorage y botones rápidos de prueba para Cliente y Administrador.

### 2. Panel Administrativo (Figuras 9 y 10)
- **Dashboard KPI (Figura 9):** Métricas en tiempo real: Compras (1,234 / +20%), Productos (400), Usuarios (890) y Ventas Totales.
- **Gestión de Órdenes / Boletas:** Tabla de compras con cambio de estados logísticos y modal **"Mostrar Boleta"** electrónica con membrete legal.
- **CRUD de Productos:** Crear nuevo producto, editar precios/stock, eliminar productos y control de inventario.
- **Listado de Productos Críticos:** Filtro de alertas para productos con stock bajo o agotado (`stock <= stockMinimo`), con botón de **reabastecimiento rápido (+10 unidades)**.
- **CRUD de Categorías:** Crear, editar y eliminar categorías gastronómicas.
- **Gestión de Usuarios e Historial:** Administración de cuentas, roles y consulta del **historial de compras** de cada cliente.
- **Reportes Analíticos:** Gráficos de ingresos por categoría culinaria y top de platillos más vendidos.
- **Perfil de Administrador:** Edición de credenciales y datos de contacto oficiales.

---

## 🧪 Pruebas Unitarias con Jasmine y Karma (15 Tests - 100% Pass)
Se implementaron **15 pruebas unitarias** (superando las 10 requeridas para nota máxima) distribuidas en las 4 categorías solicitadas:
1. **Pruebas de Renderizado (CP01 al CP05):** Renderizado de colecciones mock completas, estados vacíos, renderizado condicional de alertas y badges de oferta.
2. **Pruebas de Propiedades / Props (CP06 al CP09):** Recepción y aplicación de etiquetas, variantes CSS, iconos, estado `disabled` y badges de estado.
3. **Pruebas de Estado / State (CP10 al CP12):** Cambios de estado ante entradas en formularios, persistencia CRUD de productos y lógica de stock crítico.
4. **Pruebas de Eventos y Spies (CP13 al CP15):** Simulación de eventos `click`, ejecución de espías (`jasmine.createSpy`), despacho de acciones de carrito y modificación de cantidades.

### Cómo ejecutar las pruebas:
- **Opción A (Vía Terminal con Karma + Chrome Headless):**
  ```bash
  npm test
  ```
- **Opción B (Vía Navegador con SpecRunner):**
  Doble clic en `SpecRunner.html` para ver los 15 tests en verde directamente en el navegador.

---

## 🚀 Cómo Ejecutar la Aplicación

### Método 1: Mediante Servidor de Desarrollo Vite (Recomendado)
```bash
# 1. Instalar dependencias (si es primera vez)
npm ci

# 2. Iniciar servidor local
npm run dev
# Abrirá la aplicación en http://localhost:3000
```

### Integración con Spring Boot

El frontend consulta el API Gateway en `http://localhost:8080` por defecto. Para apuntarlo a otra dirección, define `VITE_API_BASE_URL` antes de iniciar Vite; por ejemplo, en PowerShell:

```powershell
$env:VITE_API_BASE_URL = "http://localhost:8080"
npm run dev
```

Inicia MySQL, carga `backend/condor_food-desarrollo/database_init.sql` y ejecuta los microservicios de autenticación, usuarios, inventario, pedidos, reportes y API Gateway. La página muestra un aviso cuando el backend no está disponible y usa datos locales de demostración en ese caso. El carrito, las categorías y el contenido editorial siguen guardándose localmente porque el backend no expone endpoints para ellos. El backend de pedidos no almacena líneas de productos y el resultado del pago sigue siendo una simulación.

### Método 2: Mediante XAMPP Apache
1. Asegurarse de que este directorio se encuentre dentro de `C:\xampp\htdocs\Desarrollo\Condor_Food-FRONT-END--main`.
2. Iniciar el servicio **Apache** en el Panel de Control de XAMPP.
3. Abrir en el navegador:
   `http://localhost/Desarrollo/Condor_Food-FRONT-END--main/`

### Método 3: Compilación de Producción
```bash
npm run build
# Genera la versión empaquetada lista para desplegar en la carpeta /dist
```

---

## 🔑 Credenciales de Prueba Rápida

| Rol | Correo Electrónico | Contraseña | Propósito |
|---|---|---|---|
| **Administrador** | `admin@condorfood.cl` | `admin` | Acceso completo al panel administrativo, KPIs, CRUD y boletas |
| **Cliente** | `pedro.becker20@example.com` | `password123` | Prueba de autocompletado en Checkout (Cerrillos) y compra |

---

## 📁 Estructura del Proyecto

```
Condor_Food-FRONT-END--main/
├── index.html                           # Entrada principal de la aplicación web
├── SpecRunner.html                      # Suite de pruebas unitarias Jasmine para navegador
├── karma.conf.cjs                       # Configuración de Karma con Chrome Headless y esbuild
├── package.json                         # Dependencias y scripts npm (dev, build, test)
├── vite.config.js                       # Configuración de Vite para empaquetado de React
├── assets/
│   └── css/
│       └── style.css                    # Estilos Cóndor Food, paleta de colores y @media print
├── src/
│   ├── index.jsx                        # Montaje de la aplicación React
│   ├── App.jsx                          # Enrutamiento SPA, flujos de navegación y estado global
│   ├── data/
│   │   └── mockData.js                  # Catálogo de comida rápida, categorías, usuarios y órdenes
│   ├── services/
│   │   └── dataService.js               # Fuente de datos simulada (CRUD) con persistencia LocalStorage
│   └── components/
│       ├── common/                      # Componentes reutilizables (Navbar, Footer, Button, Alert, Badge)
│       ├── shop/                        # Vistas de la tienda (Catálogo, Detalle, Carrito, Checkout, Boleta)
│       └── admin/                       # Vistas del administrador (Dashboard, CRUD, Stock Crítico, Reportes)
├── tests/
│   ├── SpecRunner.html                  # Suite Jasmine para el navegador
│   └── jasmine-karma/                   # Suites de pruebas (render, props, state, events, mocks)
└── docs/
    ├── ERS_V2_Condor_Food.md            # Especificación de Requisitos de Software V2 (IEEE 830)
    ├── Documento_Cobertura_Testing.md   # Informe y matriz de pruebas Jasmine/Karma
    └── Guia_Defensa_Presentacion.md     # Guion con respuestas modelo para la presentación oral (60%)
```

---

## 📦 Entregables Oficiales Incluidos
1. **Código Fuente Completo en React** con diseño responsive Bootstrap 5 y persistencia LocalStorage.
2. **Suite de 15 Pruebas Unitarias** con Jasmine y Karma (100% aprobadas).
3. **Documento ERS V2** (`docs/ERS_V2_Condor_Food.md`).
4. **Documento de Cobertura de Testing** (`docs/Documento_Cobertura_Testing.md`).
5. **Guía de Defensa para la Presentación Individual** (`docs/Guia_Defensa_Presentacion.md`).
6. **Archivo Comprimido ZIP** listo para subir a la plataforma AVA de Duoc UC.

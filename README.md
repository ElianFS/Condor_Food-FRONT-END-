<div align="center">
  <img src="frontend/Condor_Food-FrontEnd/public/condor-logo.svg" alt="Cóndor Food Logo" width="260" />

  <h1>Cóndor Food — Plataforma Fullstack de Delivery Gastronómico</h1>

  <p>
    <strong>Evaluación Parcial 3 — DSY1104 Desarrollo Fullstack II (Duoc UC)</strong><br />
    Arquitectura de <strong>10 Microservicios Spring Boot</strong> + <strong>API Gateway</strong> + <strong>Frontend React &amp; Vite</strong> con autenticación <strong>JWT</strong> y control de acceso por roles (<strong>RBAC</strong>).
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=00012e" alt="React 18" />
    <img src="https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" />
    <img src="https://img.shields.io/badge/Spring_Boot-3.x-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" alt="Spring Boot" />
    <img src="https://img.shields.io/badge/JWT-HS256-d4af37?style=for-the-badge&logo=jsonwebtokens&logoColor=00012e" alt="JWT" />
    <img src="https://img.shields.io/badge/MySQL-8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
    <img src="https://img.shields.io/badge/Swagger-OpenAPI_3-85EA2D?style=for-the-badge&logo=swagger&logoColor=00012e" alt="Swagger" />
  </p>

  <p>
    <a href="#vista-previa">Vista Previa</a> •
    <a href="#arquitectura">Arquitectura</a> •
    <a href="#microservicios-y-puertos">Microservicios</a> •
    <a href="#seguridad-jwt-y-roles">Roles y Credenciales</a> •
    <a href="#instalación-y-ejecución">Cómo Ejecutar</a> •
    <a href="#documentación">Documentación</a>
  </p>
</div>

---

## Acerca del Proyecto

**Cóndor Food** es una plataforma web Fullstack de e-commerce y gestión gastronómica que integra una tienda pública para clientes con un panel administrativo completo (12 módulos de Backoffice) y un terminal de ventas por rol.

### Funcionalidades Principales

- **Tienda Pública:** Hero banner interactivo, catálogo con filtros por categoría y búsqueda, ficha detallada de producto, carrito de compras persistente, checkout con cálculo de envío y pantallas de confirmación/rechazo de pago.
- **Autenticación y Sesiones JWT:** Inicio de sesión y registro conectados a `autenticacion-service` (`:8086`) con tokens firmados (`HS256`), persistencia de sesión en `localStorage` y validación de token ante recargas.
- **Control de Acceso Basado en Roles (RBAC):**
  - `ADMIN`: Acceso completo a los 12 módulos del panel interno.
  - `VENDEDOR`: Acceso restringido a gestión de **Productos** y **Órdenes**.
  - `CLIENTE`: Acceso exclusivo a la tienda pública (bloqueo visual `Acceso Restringido` si intenta ingresar al panel interno).
- **Resiliencia Frontend:** Modo conectado en vivo al API Gateway (`:8080`) con respaldo automático local (`localStorage`) si algún microservicio se encuentra apagado.

---

## Vista Previa

<table>
  <tr>
    <td align="center" width="50%">
      <img src="documentacion/capturas/01_home_hero_banner.png" alt="Inicio Cóndor Food" />
      <br /><sub><b>Tienda Pública — Inicio y Categorías Populares</b></sub>
    </td>
    <td align="center" width="50%">
      <img src="documentacion/capturas/02_menu_catalogo.png" alt="Catálogo Gastronómico" />
      <br /><sub><b>Catálogo Dinámico con Stock en Tiempo Real</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="documentacion/capturas/07_login_jwt.png" alt="Login JWT" />
      <br /><sub><b>Autenticación JWT y Accesos Rápidos por Rol</b></sub>
    </td>
    <td align="center" width="50%">
      <img src="documentacion/capturas/09_admin_dashboard.png" alt="Panel Administrador" />
      <br /><sub><b>Backoffice Administrativo (12 Módulos Integrados)</b></sub>
    </td>
  </tr>
</table>

> Las 19 capturas completas del sistema están disponibles en [`documentacion/capturas/`](documentacion/capturas/).

---

## Arquitectura

Todas las peticiones del Frontend pasan por **Spring Cloud Gateway (`:8080`)**, encargado de la configuración global de **CORS**, la validación de tokens en `JwtAuthFilter` y el enrutamiento hacia cada microservicio.

```mermaid
flowchart LR
    FE["Frontend React + Vite\n(http://localhost:5173)"] -->|"HTTP REST + Bearer JWT"| GW["API Gateway\n(http://localhost:8080)"]

    GW -->|"/api/auth/**"| AUTH["Autenticación :8086"]
    GW -->|"/api/usuarios/**"| USR["Usuarios :8081"]
    GW -->|"/api/inventario/**"| INV["Inventario :8082"]
    GW -->|"/api/pagos/**"| PAG["Pagos :8083"]
    GW -->|"/api/delivery/**"| DEL["Delivery :8084"]
    GW -->|"/api/pedidos/**"| PED["Pedidos :8085"]
    GW -->|"/api/proveedores/**"| PRV["Proveedores :8087"]
    GW -->|"/api/facturas/**"| FAC["Facturación :8088"]
    GW -->|"/api/notificaciones/**"| NOT["Notificaciones :8089"]
    GW -->|"/api/reportes/**"| REP["Reportes :8090"]

    AUTH & USR & INV & PAG & DEL & PED & PRV & FAC & NOT & REP --> DB[("MySQL :3306")]
```

---

## Microservicios y Puertos

| Servicio | Puerto | Ruta en API Gateway | Responsabilidad |
| :--- | :---: | :--- | :--- |
| **API Gateway** | `8080` | `http://localhost:8080` | Enrutamiento central, CORS global y filtro `JwtAuthFilter` |
| **Usuarios** | `8081` | `/api/usuarios/**` | Gestión de cuentas, perfiles y roles |
| **Inventario** | `8082` | `/api/inventario/**` | Catálogo de productos, stock y alertas de stock crítico |
| **Pagos** | `8083` | `/api/pagos/**` | Registro de pagos y comprobantes Webpay |
| **Delivery** | `8084` | `/api/delivery/**` | Despachos, repartidores y seguimiento de entregas |
| **Pedidos** | `8085` | `/api/pedidos/**` | Creación y ciclo de vida de órdenes de compra |
| **Autenticación** | `8086` | `/api/auth/**` | Login, registro y emisión/validación de tokens JWT |
| **Proveedores** | `8087` | `/api/proveedores/**` | Directorio y gestión de proveedores de insumos |
| **Facturación** | `8088` | `/api/facturas/**` | Emisión y consulta de boletas / facturas |
| **Notificaciones** | `8089` | `/api/notificaciones/**` | Historial de avisos por correo y alertas del sistema |
| **Reportes** | `8090` | `/api/reportes/**` | Métricas de ventas y consolidado de órdenes |

> **Swagger UI** disponible en cada microservicio: `http://localhost:<PUERTO>/swagger-ui/index.html`

---

## Seguridad JWT y Roles

El sistema incluye tres cuentas precargadas en [`database_init.sql`](backend/condor_food-desarrollo/database_init.sql) y accesibles desde los botones rápidos del login:

| Rol | Correo / Usuario | Contraseña | Permisos |
| :--- | :--- | :--- | :--- |
| **ADMIN** | `admin@condorfood.cl` | `admin123` | Acceso total al Backoffice (12 módulos) y CRUD completo |
| **VENDEDOR** | `vendedor@condorfood.cl` | `vendedor123` | Gestión de productos y seguimiento de órdenes |
| **CLIENTE** | `cliente@condorfood.cl` | `cliente123` | Tienda pública, carrito y checkout (panel interno bloqueado) |

---

## Instalación y Ejecución

### Requisitos Previos

- **Java JDK 17+** (para los microservicios Spring Boot)
- **Node.js 18+** y **npm** (para el Frontend React + Vite)
- **MySQL 8.0+** corriendo en `localhost:3306`

### 1. Inicializar la Base de Datos

Ejecuta el script SQL en tu servidor MySQL para crear las bases de datos y los datos iniciales:

```bash
mysql -u root < backend/condor_food-desarrollo/database_init.sql
```

### 2. Iniciar el Backend (Microservicios + API Gateway)

En Windows, ejecuta el iniciador automático ubicado en la carpeta del backend:

```powershell
cd backend\condor_food-desarrollo
.\iniciar_backend.bat
```

Esto iniciará el **API Gateway (`:8080`)**, **Autenticación (`:8086`)**, **Usuarios (`:8081`)**, **Inventario (`:8082`)** y **Pedidos (`:8085`)**.  
Para iniciar cualquiera de los demás microservicios (`pagos`, `delivery`, `proveedor`, `facturacion`, `notificaciones`, `reportes`), ejecuta `.\mvnw.cmd spring-boot:run` dentro de su carpeta.

### 3. Iniciar el Frontend (React + Vite)

```bash
cd frontend/Condor_Food-FrontEnd
npm install
npm run dev
```

Abre `http://localhost:5173` en tu navegador. Cuando el API Gateway esté activo en `:8080`, el indicador superior mostrará **`● Backend Conectado (:8080)`**.

### 4. Ejecutar Pruebas Unitarias (Frontend)

```bash
cd frontend/Condor_Food-FrontEnd
npm test
```

---

## Estructura del Repositorio

```text
.
├── backend/
│   └── condor_food-desarrollo/       # 10 microservicios Spring Boot + API Gateway + database_init.sql
├── frontend/
│   └── Condor_Food-FrontEnd/         # Aplicación React 18 + Vite + Bootstrap 5 + tests Jasmine/Karma
├── documentacion/
│   ├── capturas/                     # 19 capturas reales tomadas desde el navegador
│   ├── DSY1104_Evaluacion_Parcial_3_Documentacion_APIs_e_Integracion_Condor_Food_Oficial.docx
│   ├── DSY1104_Evaluacion_Parcial_3_Manual_de_Usuario_Condor_Food_Oficial.docx
│   ├── DSY1104_Evaluacion_Parcial_3_Documentacion_APIs_Condor_Food.xlsx
│   └── *.md                          # ERS V3, documentación API y manual de usuario
├── Proyecto_Backend_Condor_Food.zip  # Paquete entregable Backend
├── Proyecto_Frontend_Condor_Food.zip # Paquete entregable Frontend
└── README.md
```

---

## Documentación

- **Anexo 2 — Documentación de APIs e Integración (Word):** [`DSY1104_Evaluacion_Parcial_3_Documentacion_APIs_e_Integracion_Condor_Food_Oficial.docx`](documentacion/DSY1104_Evaluacion_Parcial_3_Documentacion_APIs_e_Integracion_Condor_Food_Oficial.docx)
- **Anexo 3 — Matriz de Endpoints (Excel):** [`DSY1104_Evaluacion_Parcial_3_Documentacion_APIs_Condor_Food.xlsx`](documentacion/DSY1104_Evaluacion_Parcial_3_Documentacion_APIs_Condor_Food.xlsx)
- **Anexo 4 — Manual de Usuario (Word):** [`DSY1104_Evaluacion_Parcial_3_Manual_de_Usuario_Condor_Food_Oficial.docx`](documentacion/DSY1104_Evaluacion_Parcial_3_Manual_de_Usuario_Condor_Food_Oficial.docx)
- **Especificación de Requisitos (ERS V3):** [`ERS_Condor_Food_V3.md`](documentacion/ERS_Condor_Food_V3.md)

---

<div align="center">
  <sub>Desarrollado por <strong>Elian Rivera</strong> • DSY1104 Desarrollo Fullstack II — Duoc UC</sub>
</div>

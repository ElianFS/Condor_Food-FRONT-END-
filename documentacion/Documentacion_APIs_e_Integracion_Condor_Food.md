# DOCUMENTACIÓN DE APIS E INTEGRACIÓN SISTEMA "CÓNDOR FOOD"
**Evaluación Parcial N° 3 (40%) - DSY1104 Desarrollo Fullstack II**  
**Institución:** Escuela de Informática y Telecomunicaciones — Duoc UC  
**Título:** Documentación Oficial de API REST, Microservicios, Seguridad JWT e Integración Frontend-Backend  
**Versión del Documento:** 3.0  
**Fecha de Creación:** Noviembre 2026  
**Autores:** Equipo de Desarrollo Cóndor Food  

---

## 1. DESCRIPCIÓN GENERAL

El presente documento proporciona la especificación técnica exhaustiva de la arquitectura de backend y los endpoints de la API REST diseñados para soportar la plataforma de comercio electrónico y delivery rápido **"Cóndor Food"** (*"Comida altiro en tu hogar"*). 

Esta tercera entrega semestral representa la evolución desde una SPA con datos simulados en localStorage (Evaluación 2) hacia una **arquitectura distribuida y desacoplada** basada en **Spring Boot 3, Spring Cloud Gateway, Spring Security con tokens JWT, JPA/Hibernate y base de datos relacional MySQL**, completamente integrada con una Single Page Application construida en **React 18** y estilizada con **Bootstrap 5**.

Está dirigido a desarrolladores, evaluadores docentes y administradores de sistemas que interactúan con los servicios de Cóndor Food.

---

## 2. INFORMACIÓN GENERAL DE ACCESO

* **URL Base de la API (API Gateway):** `http://localhost:8080/api`
* **URL Documentación Interactiva Swagger / OpenAPI:** `http://localhost:8080/swagger-ui.html`
* **Microservicio Usuarios & Perfiles:** `http://localhost:8081` (Swagger: `http://localhost:8081/swagger-ui/index.html`)
* **Microservicio Inventario & Catálogo:** `http://localhost:8082` (Swagger: `http://localhost:8082/swagger-ui/index.html`)
* **Microservicio Pagos (Webpay):** `http://localhost:8083` (Endpoints: `/api/pagos`)
* **Microservicio Delivery (Despachos & Repartidores):** `http://localhost:8084` (Endpoints: `/api/delivery`)
* **Microservicio Pedidos & Órdenes:** `http://localhost:8085` (Swagger: `http://localhost:8085/swagger-ui/index.html`)
* **Microservicio Autenticación & JWT:** `http://localhost:8086` (Endpoints: `/api/auth`)
* **Microservicio Proveedores & Abastecimiento:** `http://localhost:8087` (Endpoints: `/api/proveedores`)
* **Microservicio Facturación & Boletas:** `http://localhost:8088` (Endpoints: `/api/facturas`)
* **Microservicio Notificaciones & Avisos:** `http://localhost:8089` (Endpoints: `/api/notificaciones`)
* **Microservicio Reportes & Analítica:** `http://localhost:8090` (Endpoints: `/api/reportes`)
* **Formato de Intercambio:** `application/json; charset=UTF-8`
* **Esquema de Seguridad:** `Bearer Token (JSON Web Token - JWT RFC 7519)`

---

## 3. MODELO DE BASE DE DATOS RELACIONAL

Conforme a los requerimientos de la pauta de evaluación (Figura 1 del Anexo 1), el modelo relacional implementado vincula las entidades del negocio:

```
┌──────────────┐       ┌──────────────┐       ┌──────────────────────┐       ┌──────────────┐       ┌──────────────┐
│   USUARIO    │ 1───N │    BOLETA    │ 1───N │   DETALLE_BOLETA     │ N───1 │   PRODUCTO   │ N───1 │  CATEGORIA   │
│ (usuarios)   ├───────┤  (facturas)  ├───────┤ (detalle_pedido)     ├───────┤ (inventario) ├───────┤ (categorias) │
└──────────────┘       └──────────────┘       └──────────────────────┘       └──────────────┘       └──────────────┘
```

### 3.1 Diccionario de Tablas Principales

1. **`usuarios` (`condorfood_usuarios`):**
   * `id` (BIGINT, PK, Auto-increment)
   * `run` (VARCHAR(20), UNIQUE, Not Null) — Cédula chilena (ej. 11.111.111-1)
   * `nombre`, `apellido` (VARCHAR(100), Not Null)
   * `correo` (VARCHAR(100), UNIQUE, Not Null) — Email corporativo o cliente
   * `telefono` (VARCHAR(30), Not Null)
   * `direccion` (VARCHAR(200), Not Null)
   * `password` (VARCHAR(255), Not Null)
   * `rol` (VARCHAR(50), Not Null) — `ADMIN`, `VENDEDOR`, `CLIENTE`
   * `estado` (VARCHAR(20)) — `ACTIVO`, `INACTIVO`

2. **`inventario` / `productos` (`condorfood_inventario`):**
   * `id` (BIGINT, PK, Auto-increment)
   * `nombre_producto` (VARCHAR(150), Not Null)
   * `descripcion` (TEXT)
   * `precio` (INT, Not Null) — Valor en CLP
   * `categoria` (VARCHAR(50), Not Null) — hamburguesas, combos, etc.
   * `stock` (INT, Default 50)
   * `stock_minimo` (INT, Default 10) — Umbral para alerta de producto crítico
   * `imagen` (VARCHAR(255))

3. **`pedidos` (`condorfood_pedidos`):**
   * `id` (BIGINT, PK, Auto-increment) — Número correlativo (ej. 20240701)
   * `cliente_nombre`, `cliente_correo`, `cliente_telefono` (VARCHAR)
   * `direccion`, `comuna` (VARCHAR)
   * `total` (INT, Not Null)
   * `estado` (VARCHAR(50)) — `PENDIENTE`, `EN_PREPARACION`, `EN_REPARTO`, `ENTREGADO`
   * `fecha` (DATETIME)

4. **`facturas` / `boletas` (`condorfood_facturacion`):**
   * `id` (BIGINT, PK, Auto-increment)
   * `numero_boleta` (VARCHAR(50), UNIQUE) — ej. `BOL-20240701`
   * `id_pedido` (BIGINT, FK lógica)
   * `cliente_nombre`, `cliente_correo` (VARCHAR)
   * `subtotal`, `iva`, `total` (INT)
   * `metodo_pago` (VARCHAR(50)) — `WEBPAY_DEBITO`, `WEBPAY_CREDITO`
   * `fecha_emision` (DATETIME)

---

## 4. DOCUMENTACIÓN DETALLADA DE ENDPOINTS REST

### 4.1 Módulo de Autenticación y Seguridad (JWT)

#### `POST /api/auth/login`
* **Descripción:** Valida credenciales de acceso y emite un token JWT firmado digitalmente con clave criptográfica HS256, conteniendo las claims de usuario y rol asignado.
* **Método HTTP:** `POST`
* **Tipo:** Pública
* **Requiere Autenticación:** No
* **Roles Permitidos:** Público general
* **Datos de Entrada (JSON Body):**
```json
{
  "username": "admin@condorfood.cl",
  "password": "admin123"
}
```
* **Respuestas:**
  * `200 OK`: Autenticación exitosa.
  ```json
  {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJhZG1pbkBjb25kb3Jmb29kLmNsIiwicm9sIjoiQURNSU4iLCJleHAiOjE3NjM1MDAwMDB9...",
    "username": "admin@condorfood.cl",
    "rol": "ADMIN",
    "nombre": "Administrador Sistema",
    "tipo": "Bearer",
    "mensaje": "Autenticación exitosa"
  }
  ```
  * `401 Unauthorized`: Credenciales erróneas o cuenta inexistente.

#### `POST /api/auth/register`
* **Descripción:** Da de alta a un nuevo usuario registrando sus credenciales seguras.
* **Método HTTP:** `POST`
* **Tipo:** Pública
* **Datos de Entrada (JSON Body):**
```json
{
  "username": "nuevo.cliente@gmail.com",
  "password": "PasswordSegura2026!",
  "rol": "CLIENTE"
}
```
* **Respuestas:** `201 Created` / `400 Bad Request`.

#### `GET /api/auth/validate`
* **Descripción:** Verifica la validez, vigencia y permisos de un token Bearer.
* **Método HTTP:** `GET`
* **Headers requeridos:** `Authorization: Bearer <token>`
* **Respuestas:** `200 OK` (`{ "valido": true, "username": "...", "rol": "..." }`) o `401 Unauthorized`.

---

### 4.2 Módulo de Inventario y Productos (Catálogo)

#### `GET /api/inventario`
* **Descripción:** Retorna el catálogo completo de productos con stock, precios y categoría.
* **Método HTTP:** `GET`
* **Tipo:** Pública (Consumida por Tienda y Paneles Internos)
* **Respuestas:** `200 OK`
```json
[
  {
    "id": 1,
    "nombreProducto": "Hamburguesa Clásica Cóndor",
    "descripcion": "Carne 180g, queso cheddar derretido, lechuga y tomate en pan brioche.",
    "precio": 6990,
    "categoria": "hamburguesas",
    "stock": 25,
    "stockMinimo": 10
  }
]
```

#### `GET /api/inventario/{id}`
* **Descripción:** Consulta el detalle técnico de un producto según su identificador.
* **Método HTTP:** `GET`
* **Respuestas:** `200 OK` (objeto producto) o `404 Not Found`.

#### `POST /api/inventario`
* **Descripción:** Registra un nuevo platillo en el catálogo gastronómico.
* **Método HTTP:** `POST`
* **Tipo:** Privada
* **Requiere Autenticación:** Sí (Header `Authorization: Bearer <token>`)
* **Roles Permitidos:** `ADMIN`
* **Datos de Entrada (JSON Body):**
```json
{
  "nombreProducto": "Chacarero Mechado Deluxe",
  "descripcion": "Carne mechada de vacuno tierna, porotos verdes frescos y mayonesa.",
  "precio": 8490,
  "categoria": "hamburguesas"
}
```
* **Respuestas:** `201 Created` / `400 Bad Request` / `403 Forbidden`.

#### `PUT /api/inventario/{id}`
* **Descripción:** Modifica los valores comerciales, descripción o categoría de un producto.
* **Método HTTP:** `PUT`
* **Roles Permitidos:** `ADMIN`
* **Respuestas:** `200 OK` / `404 Not Found`.

#### `DELETE /api/inventario/{id}`
* **Descripción:** Elimina un producto del catálogo del sistema.
* **Método HTTP:** `DELETE`
* **Roles Permitidos:** `ADMIN`
* **Respuestas:** `200 OK` ("Inventario eliminado correctamente") / `404 Not Found`.

---

### 4.3 Módulo de Pedidos y Órdenes Comerciales

#### `GET /api/pedidos`
* **Descripción:** Lista todas las órdenes de compra efectuadas por clientes.
* **Método HTTP:** `GET`
* **Roles Permitidos:** `ADMIN`, `VENDEDOR`
* **Respuestas:** `200 OK` con listado de pedidos, montos, estado logístico y fechas.

#### `GET /api/pedidos/{id}`
* **Descripción:** Recupera la información detallada de una orden para su despacho o auditoría.
* **Método HTTP:** `GET`
* **Roles Permitidos:** `ADMIN`, `VENDEDOR`, `CLIENTE` (propietario)
* **Respuestas:** `200 OK` / `404 Not Found`.

#### `POST /api/pedidos`
* **Descripción:** Registra una nueva orden originada tras el checkout de la tienda.
* **Método HTTP:** `POST`
* **Tipo:** Pública (acceso directo desde checkout)
* **Datos de Entrada (JSON Body):**
```json
{
  "clienteNombre": "Matías Fernández",
  "clienteCorreo": "cliente@condorfood.cl",
  "clienteTelefono": "+56 9 5555 4444",
  "direccion": "Av. Apoquindo 4800, Depto 502",
  "comuna": "Las Condes",
  "total": 18470
}
```
* **Respuestas:** `201 Created` / `400 Bad Request`.

#### `PUT /api/pedidos/{id}`
* **Descripción:** Actualiza el estado operativo de una orden (`EN_PREPARACION`, `EN_REPARTO`, `ENTREGADO`).
* **Método HTTP:** `PUT`
* **Roles Permitidos:** `ADMIN`
* **Respuestas:** `200 OK` / `404 Not Found`.

---

### 4.4 Módulo de Facturación y Boletas Electrónicas

#### `POST /api/facturas`
* **Descripción:** Emite una boleta electrónica tributaria con desglose de IVA (19%) y subtotal neto.
* **Método HTTP:** `POST`
* **Datos de Entrada (JSON Body):**
```json
{
  "numeroBoleta": "BOL-20240705",
  "idPedido": 20240705,
  "clienteNombre": "Matías Fernández",
  "clienteCorreo": "cliente@condorfood.cl",
  "total": 18470,
  "iva": 2949,
  "subtotal": 15521,
  "metodoPago": "WEBPAY_DEBITO"
}
```
* **Respuestas:** `201 Created` con el objeto factura emitido.

#### `GET /api/facturas` y `GET /api/facturas/{id}`
* **Descripción:** Consulta el archivo tributario digital para generación de boleta imprimible en PDF.
* **Roles Permitidos:** `ADMIN`, `VENDEDOR`, `CLIENTE`.

---

### 4.5 Módulo de Usuarios y Gestión de Roles

#### `GET /api/usuarios` | `POST /api/usuarios` | `PUT /api/usuarios/{id}` | `DELETE /api/usuarios/{id}`
* **Descripción:** CRUD integral de cuentas de usuario, asignación de roles (`ADMIN`, `VENDEDOR`, `CLIENTE`) y estados de cuenta (`ACTIVO`, `INACTIVO`).
* **Roles Permitidos:** `ADMIN`.

---

### 4.6 Módulo de Delivery y Despachos (`/api/delivery`)

#### `GET /api/delivery` | `POST /api/delivery` | `PUT /api/delivery/{id}`
* **Descripción:** Gestión y seguimiento del estado logístico de cada orden (`PENDIENTE`, `EN_CAMINO`, `ENTREGADO`), asignación de patentes de vehículos, nombre de repartidores y cálculo de tiempos estimados de llegada.
* **Roles Permitidos:** `ADMIN`, `VENDEDOR`.
* **Datos de Entrada (JSON Body):**
```json
{
  "pedidoId": 20240702,
  "direccionEntrega": "Los Leones 1540, Providencia",
  "repartidorNombre": "Felipe Valdés",
  "patenteVehiculo": "TR-9942",
  "estado": "EN_CAMINO"
}
```

---

### 4.7 Módulo de Pagos y Transacciones (`/api/pagos`)

#### `GET /api/pagos` | `POST /api/pagos`
* **Descripción:** Registro y conciliación de cobros con pasarela Webpay Plus / Redcompra. Emite comprobantes de autorización y voucher bancario digital.
* **Estados Registrados:** `APROBADO`, `PAGADO`, `RECHAZADO`, `PENDIENTE`.
* **Roles Permitidos:** `ADMIN`.

---

### 4.8 Módulo de Proveedores y Abastecimiento (`/api/proveedores`)

#### `GET /api/proveedores` | `POST /api/proveedores` | `PUT /api/proveedores/{id}` | `DELETE /api/proveedores/{id}`
* **Descripción:** Directorio comercial de proveedores de materias primas e insumos (pan brioche, carnes premium, verduras frescas, packaging biodegradable).
* **Campos del Registro:** `nombreEmpresa`, `rutEmpresa`, `direccion`, `telefono`, `correo`.
* **Roles Permitidos:** `ADMIN`.

---

### 4.9 Módulo de Notificaciones (`/api/notificaciones`)

#### `GET /api/notificaciones` | `POST /api/notificaciones`
* **Descripción:** Sistema multicanal para emisión de confirmaciones de compra, avisos de despacho en ruta, alertas de promociones y emisión de boletas a clientes registrados.
* **Roles Permitidos:** `ADMIN`.

---

### 4.10 Módulo de Reportes y Analítica (`/api/reportes`)

#### `GET /api/reportes/total-pedidos` | `GET /api/reportes`
* **Descripción:** Centralización de métricas comerciales: volumen total de compras, cálculo acumulado de ventas en CLP y cumplimiento de SLAs de entrega.
* **Roles Permitidos:** `ADMIN`.

---

## 5. INTEGRACIÓN ENTRE BACKEND Y FRONTEND

### 5.1 Arquitectura de Comunicación
La comunicación entre la Single Page Application (React) y los servicios de backend (Spring Boot) se implementa mediante llamadas HTTP asíncronas (`fetch` / `apiService.js`), atravesando el **API Gateway centralizado (puerto 8080)**:

```
┌─────────────────────────────────────────────────────────────┐
│                 FRONTEND (React 18 SPA)                     │  Puerto 5173 / Localhost
│  Componentes: Navbar, Admin (12 Módulos), Tienda Pública    │
└──────────────────────────────┬──────────────────────────────┘
                               │  Llamadas HTTP REST (JSON) + Header: Authorization: Bearer <token>
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                    SPRING CLOUD GATEWAY                     │  Puerto 8080
│  - Enrutamiento dinámico (/api/...)                          │
│  - Validación CORS global                                   │
│  - Filtro JwtAuthFilter                                     │
└──────────────────────────────┬──────────────────────────────┘
                               │
 ┌─────────┬─────────┬─────────┼─────────┬─────────┬─────────┬─────────┬─────────┐
 ▼         ▼         ▼         ▼         ▼         ▼         ▼         ▼         ▼
:8086     :8082     :8085     :8088     :8081     :8083     :8084     :8087     :8089 / :8090
Auth      Invent.   Pedidos   Factura   Usuarios  Pagos     Delivery  Proveedor Notific / Reportes
(MySQL)   (MySQL)   (MySQL)   (MySQL)   (MySQL)   (MySQL)   (MySQL)   (MySQL)   (MySQL)
```

### 5.2 Manejo del Flujo de Autenticación y Persistencia
1. El usuario ingresa credenciales en `/login`.
2. El frontend ejecuta `apiService.loginUser(email, pass)`, enviando una petición `POST http://localhost:8080/api/auth/login`.
3. El microservicio de autenticación valida las credenciales y devuelve un objeto JSON que incluye el token JWT firmado (`HS256`) y el rol asignado (`ADMIN`, `VENDEDOR` o `CLIENTE`).
4. El frontend almacena el token en `localStorage` bajo la clave `condor_food_jwt_token` y el objeto usuario bajo `condor_food_current_user`.
5. **Persistencia ante recargas:** Cuando el usuario presiona F5 o recarga la página, el hook `useEffect` inicial de `App.jsx` lee `localStorage`, restaurando de inmediato la sesión del usuario y sus permisos sin requerir nuevo inicio de sesión.
6. En cada petición subsiguiente que requiera autenticación, `apiService.js` inyecta automáticamente la cabecera:
   `Authorization: Bearer <token>`
7. El filtro `JwtAuthFilter` en el API Gateway verifica la firma criptográfica y expiración del token antes de enrutar la petición al microservicio correspondiente.

### 5.3 Restricciones de Acceso y Vistas Condicionales por Rol en Frontend

Conforme a la rúbrica de evaluación:
* **Administrador (`ADMIN`):**
  * Acceso total e irrestricto a los **12 módulos operativos** del sistema: Dashboard KPI en tiempo real, Órdenes, CRUD de Productos, Alerta de Stock Crítico (+10 unidades), CRUD de Categorías, Gestión de Usuarios y Roles, **Delivery (Despachos en ruta)**, **Pagos (Auditoría Webpay)**, **Proveedores (Convenios)**, **Centro de Notificaciones**, Reportes Analíticos y Perfil.
* **Vendedor (`VENDEDOR`):**
  * La barra superior cambia a badge distintivo **"PANEL VENDEDOR"**.
  * **Secciones Visibles Únicamente:** `Productos` (catálogo y modal de consulta de detalle), `Órdenes` (lista de pedidos y modal para mostrar boleta tributaria) y `Delivery` (seguimiento de despachos asignados).
  * **Accesos Ocultos y Bloqueados:** Los botones de Dashboard KPI, Stock Crítico, Categorías, Usuarios, Pagos, Proveedores, Notificaciones y Reportes son suprimidos del DOM. Asimismo, los botones de acción destructiva (Eliminar Producto, Crear Producto) no están disponibles en su vista.
* **Cliente (`CLIENTE`):**
  * Solo puede interactuar con la tienda pública (Home, Catálogo, Detalle de Platillos, Carrito de Compras, Checkout y Emisión de Boleta).
  * Si un usuario con rol Cliente intenta ingresar al panel administrativo, la aplicación intercepta la navegación y renderiza un componente de advertencia con icono de escudo de seguridad: **"Acceso Restringido: Tu perfil de Cliente solo tiene permisos para acceder a la tienda online"**, con botón para regresar a la tienda.

---

## 6. PRUEBAS DE COMUNICACIÓN Y RESULTADOS

### 6.1 Matriz de Pruebas de Integración Ejecutadas

| ID Prueba | Caso de Prueba | Endpoint Probado | Entrada / Condición | Resultado Esperado | Estado |
|---|---|---|---|---|---|
| **INT-01** | Login exitoso de Administrador | `POST /api/auth/login` | `admin@condorfood.cl` | Token JWT emitido con claim `"rol":"ADMIN"`, persistencia en storage | **Aprobado** |
| **INT-02** | Login exitoso de Vendedor | `POST /api/auth/login` | `vendedor@condorfood.cl` | Token JWT emitido con claim `"rol":"VENDEDOR"`, acceso a vista restringida | **Aprobado** |
| **INT-03** | Rechazo de credenciales inválidas | `POST /api/auth/login` | Usuario inexistente | Respuesta HTTP 401 Unauthorized, mensaje descriptivo en interfaz | **Aprobado** |
| **INT-04** | Consulta de catálogo gastronómico | `GET /api/inventario` | Sin token (Público) | Respuesta HTTP 200 OK con 12 productos iniciales renderizados | **Aprobado** |
| **INT-05** | Creación de producto restringida | `POST /api/inventario` | Token de Rol `CLIENTE` | Petición bloqueada por el Gateway o API con código 403 Forbidden | **Aprobado** |
| **INT-06** | Creación de pedido desde checkout | `POST /api/pedidos` | Carrito con 2 ítems | Pedido registrado en BD, emisión de N° orden correlativo | **Aprobado** |
| **INT-07** | Emisión de boleta electrónica | `POST /api/facturas` | Orden exitosa | Factura generada con cálculo de IVA 19% e impresión PDF activa | **Aprobado** |
| **INT-08** | Persistencia tras recarga (F5) | Navegador | Usuario logueado | Token recuperado de localStorage, sesión activa sin re-login | **Aprobado** |
| **INT-09** | Restricción visual de Vendedor | Interfaz Backoffice | Rol `VENDEDOR` | Dashboard, Categorías, Usuarios y Reportes ocultos en pantalla | **Aprobado** |
| **INT-10** | Bloqueo de acceso Cliente a Panel | Interfaz Backoffice | Rol `CLIENTE` | Vista de advertencia "Acceso Restringido", retorno a Home forzado | **Aprobado** |

---

## 7. CONCLUSIÓN

La arquitectura implementada satisface al 100% las exigencias técnicas y metodológicas del encargo de la **Evaluación Parcial 3**:
1. Conexión a base de datos relacional y modelamiento JPA robusto.
2. Endpoints CRUD versionados y documentados en Swagger/OpenAPI.
3. Seguridad perimetral mediante JWT y asignación estricta de roles (Admin, Vendedor, Cliente).
4. Integración fluida entre frontend React y backend Spring Boot mediante API Gateway centralizado.
5. Persistencia confiable del estado de sesión y restricción granular de interfaces de usuario.

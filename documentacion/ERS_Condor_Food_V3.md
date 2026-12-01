# ESPECIFICACIÓN DE REQUISITOS DE SOFTWARE (ERS) - VERSIÓN 3
## PROYECTO: CÓNDOR FOOD - PLATAFORMA INTEGRADA FULLSTACK (SPRING BOOT & REACT)
### Asignatura: DSY1104 Desarrollo Fullstack II | Escuela de Informática y Telecomunicaciones - Duoc UC
**Ponderación:** Evaluación Parcial 3 (40%)  
**Versión:** 3.0 (Propuesta Terminada e Integrada)  
**Fecha:** Noviembre 2026  
**Autores:** Equipo de Desarrollo Cóndor Food  

---

## 1. INTRODUCCIÓN

### 1.1 Propósito
El presente documento formaliza la **Especificación de Requisitos de Software (ERS) Versión 3.0** para el sistema integral de comercio electrónico y delivery gastronómico **"Cóndor Food"** (*"Comida altiro en tu hogar"*). 

Esta tercera entrega culmina el ciclo de desarrollo integrando la Single Page Application (SPA) en **React 18** con una arquitectura backend desacoplada en **Spring Boot 3**, coordinada mediante un **API Gateway centralizado**, asegurada con tokens **JWT (JSON Web Tokens)**, documentada con **Swagger/OpenAPI**, respaldada por una base de datos relacional **MySQL** y gobernada por un modelo de **Control de Acceso Basado en Roles (RBAC)** con perfiles diferenciados para **Administrador**, **Vendedor** y **Cliente**.

### 1.2 Alcance del Sistema
Cóndor Food abarca tres áreas operativas fundamentales:
1. **Tienda Online Pública (Consumidor Final):** Catálogo con búsqueda y filtros por categorías gastronómicas, vista de detalle con notas especiales de cocina, carrito interactivo con cálculo en tiempo real, checkout autocompletado, confirmación de compra exitosa con emisión de boleta electrónica imprimible en PDF y contingencia ante fallos bancarios.
2. **Panel de Vendedor de Sucursal (Operador Comercial):** Vista de acceso restringido para personal de salón o despacho. Permite consultar la lista oficial de productos con su ficha técnica detallada y auditar la lista de órdenes y boletas recepcionadas, manteniendo estrictamente ocultos e inaccesibles los módulos de administración general.
3. **Panel de Administración (Backoffice Ejecutivo):** Acceso y control total del ecosistema: monitoreo de KPIs en tiempo real, CRUD completo de productos y categorías gastronómicas, alertas y reabastecimiento rápido de stock crítico (+10 unidades), administración de usuarios y roles, y reportes analíticos de ventas.

### 1.3 Definiciones, Acrónimos y Abreviaturas
* **API REST (Representational State Transfer):** Estilo de arquitectura de software para sistemas hipermedia distribuidos mediante protocolo HTTP y formatos estándar (JSON).
* **Spring Boot:** Framework empresarial en Java para la construcción de microservicios robustos, autónomos y listos para producción.
* **Spring Cloud Gateway:** Componente que actúa como punto de entrada único (Reverse Proxy) para el enrutamiento inteligente, control de CORS y filtrado de seguridad perimetral.
* **JWT (JSON Web Token):** Estándar abierto (RFC 7519) para la transmisión segura y compacta de información autenticada entre partes como un objeto JSON firmado criptográficamente.
* **RBAC (Role-Based Access Control):** Método de control de acceso a recursos computacionales basado en los roles asignados a los usuarios autorizados.
* **JPA / Hibernate:** Estándar y motor de mapeo objeto-relacional (ORM) para la persistencia de datos en bases de datos relacionales SQL.
* **Swagger / OpenAPI:** Conjunto de especificaciones y herramientas de código abierto para describir, producir, consumir y visualizar servicios web RESTful interactivos.

---

## 2. DESCRIPCIÓN GENERAL

### 2.1 Perspectiva del Producto y Arquitectura Distribuida
El sistema opera bajo un patrón arquitectónico desacoplado cliente-servidor:

```
┌────────────────────────────────────────────────────────┐
│               CAPA CLIENTE (FRONTEND SPA)              │
│       React 18 + Vite + Bootstrap 5 + LocalStorage     │
│   (Tienda Pública, Vista Vendedor y Vista Admin)      │
└───────────────────────────┬────────────────────────────┘
                            │  Peticiones HTTP REST (JSON)
                            │  Header: Authorization: Bearer <JWT>
                            ▼
┌────────────────────────────────────────────────────────┐
│             CAPA ENRUTAMIENTO (API GATEWAY)            │
│       Spring Cloud Gateway (Puerto 8080)               │
│   (Validación CORS, JwtAuthFilter, Enrutador)          │
└───────────────────────────┬────────────────────────────┘
                            │
         ┌──────────────────┼──────────────────┬──────────────────┐
         ▼                  ▼                  ▼                  ▼
┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│ SERVICIO AUTH    │ │ SERVICIO INVENT. │ │ SERVICIO PEDIDOS │ │ SERVICIO FACT.   │
│ (Puerto 8086)    │ │ (Puerto 8082)    │ │ (Puerto 8085)    │ │ (Puerto 8088)    │
│ Generador JWT    │ │ CRUD Productos   │ │ Gestión Órdenes  │ │ Boletas e IVA    │
└────────┬─────────┘ └────────┬─────────┘ └────────┬─────────┘ └────────┬─────────┘
         │                    │                    │                    │
         ▼                    ▼                    ▼                    ▼
┌────────────────────────────────────────────────────────────────────────────────┐
│                   CAPA DE DATOS RELACIONAL (MYSQL SERVER 8.0)                  │
│  condorfood_autenticacion | condorfood_inventario | condorfood_pedidos | ...   │
└────────────────────────────────────────────────────────────────────────────────┘
```

### 2.2 Características de los Usuarios y Roles (Pauta Oficial)
* **1. Administrador (`ADMIN`):**
  * Acceso total a todas las funciones del backend y frontend.
  * Supervisión de indicadores comerciales (KPIs), creación, edición y eliminación de productos y categorías, reposición de stock crítico (+10 un.), asignación de roles de usuario, auditoría de órdenes y consulta de reportes analíticos.
* **2. Vendedor (`VENDEDOR`):**
  * Perfil restringido a operaciones de sucursal.
  * **Permisos otorgados:** Visualización de la lista de productos y su detalle técnico; visualización de la lista de órdenes y su boleta electrónica.
  * **Restricciones estrictas:** Todos los demás accesos (Dashboard, Stock Crítico, Categorías, Usuarios, Reportes y acciones de borrado/creación) no deben aparecer ni ser accesibles en su interfaz.
* **3. Cliente (`CLIENTE`):**
  * Usuario final de la tienda online.
  * Navegación por el catálogo gastronómico, filtros, carrito de compras, ingreso o autocompletado de datos de despacho en checkout y recepción de comprobante de compra. No tiene acceso a paneles internos.

---

## 3. REQUISITOS ESPECÍFICOS

### 3.1 Requisitos Funcionales (RF)

| ID | Módulo | Nombre del Requisito | Descripción Detallada | Prioridad |
|---|---|---|---|---|
| **RF-01** | Tienda | **Catálogo de Productos** | Mostrar catálogo completo con foto, nombre, descripción, categoría, stock y precio en CLP. | Alta |
| **RF-02** | Tienda | **Búsqueda y Filtros** | Búsqueda en tiempo real por texto y filtros dinámicos por categorías culinarias. | Alta |
| **RF-03** | Tienda | **Detalle de Producto** | Vista `/producto/:id` con selector de cantidades (+/-) y campo de notas especiales para cocina. | Media |
| **RF-04** | Tienda | **Carrito Interactivo** | Modal con tabla de productos, subtotales automáticos, modificación de unidades y vaciado. | Alta |
| **RF-05** | Tienda | **Checkout Autocompletado** | Formulario de despacho con autocompletado automático si el usuario ha iniciado sesión. | Alta |
| **RF-06** | Tienda | **Boleta Imprimible (PDF)** | Pantalla de confirmación con Nro de orden correlativo e impresión directa de boleta en PDF. | Alta |
| **RF-07** | Tienda | **Gestión de Pago Fallido** | Pantalla de contingencia ante rechazo bancario con botón para reintentar el pago. | Alta |
| **RF-08** | Admin | **Dashboard KPI** | Métricas en tiempo real: compras, productos en menú, clientes registrados y ventas totales. | Alta |
| **RF-09** | Admin | **CRUD de Productos** | Creación, lectura, actualización y eliminación física de platillos gastronómicos. | Alta |
| **RF-10** | Admin | **Alerta Stock Crítico** | Detección de productos con `stock <= stockMinimo` y botón de reposición rápida (+10 un.). | Alta |
| **RF-11** | Admin | **CRUD de Categorías** | Alta, edición y baja de especialidades culinarias. | Media |
| **RF-12** | Admin | **Gestión de Usuarios** | Administración de cuentas de usuario, asignación de roles y consulta de historial de compras. | Alta |
| **RF-13** | Admin | **Reportes de Ventas** | Gráficos analíticos de ingresos por categoría culinaria y ranking de productos más pedidos. | Media |
| **RF-14** | Vendedor| **Lista de Productos (Vendedor)**| Visualización en modo consulta del catálogo de productos y stock sin botones de edición. | Alta |
| **RF-15** | Vendedor| **Detalle de Producto (Vendedor)**| Modal de consulta técnica de producto con especificaciones, ingredientes y tiempo estimado. | Alta |
| **RF-16** | Vendedor| **Lista de Órdenes (Vendedor)**| Visualización de la lista de órdenes recepcionadas y filtrado por estado logístico. | Alta |
| **RF-17** | Vendedor| **Detalle de Boleta (Vendedor)**| Visualización y auditoría del documento tributario electrónico asociado a un pedido. | Alta |
| **RF-18** | Vendedor| **Ocultamiento de Accesos Admin**| Supresión completa de los menús Dashboard, Stock Crítico, Categorías, Usuarios y Reportes. | Alta |
| **RF-19** | Backend| **Persistencia en Base de Datos** | Conexión del backend Spring Boot a base de datos MySQL relacional con modelos JPA/Hibernate. | Alta |
| **RF-20** | Backend| **Servicios API REST** | Endpoints RESTful versionados (`/api/inventario`, `/api/pedidos`, `/api/usuarios`, etc.). | Alta |
| **RF-21** | Backend| **Documentación Swagger/OpenAPI**| Publicación de especificación OpenAPI interactiva y accesible vía Swagger UI. | Alta |
| **RF-22** | Integrac.|**Comunicación REST Frontend** | Integración del frontend con la API REST mediante llamadas asíncronas con token Bearer. | Alta |
| **RF-23** | Seguridad|**Autenticación JWT con Roles** | Emisión de tokens firmados HS256 con claims de usuario y rol (ADMIN, VENDEDOR, CLIENTE). | Alta |
| **RF-24** | Seguridad|**Persistencia de Sesión F5** | Mantenimiento del estado autenticado en frontend ante recargas de página vía localStorage. | Alta |
| **RF-25** | Seguridad|**Restricción de Interfaces** | Bloqueo perimetral y visual de rutas según permisos del rol autenticado. | Alta |

---

### 3.2 Requisitos No Funcionales (RNF)

* **RNF-01 (Seguridad Criptográfica):** Las contraseñas se almacenan de forma protegida y los tokens JWT se firman mediante algoritmo simétrico HMAC SHA-256 con clave secreta robusta de 256 bits y tiempo de expiración programado.
* **RNF-02 (Arquitectura Basada en Microservicios):** Desacoplamiento funcional entre los servicios de negocio (Catálogo, Pedidos, Usuarios, Facturación) orquestados por un API Gateway con control de CORS.
* **RNF-03 (Tolerancia a Fallos y Fallback):** El frontend implementa un cliente HTTP resiliente con modo de demostración local si el backend no responde, asegurando continuidad operativa ininterrumpida.
* **RNF-04 (Diseño Responsivo):** Interfaz adaptada a smartphones (<576px), tablets (768px-991px) y estaciones de escritorio (>992px) mediante el sistema de rejilla fluida de Bootstrap 5.
* **RNF-05 (Rendimiento y Tiempos de Respuesta):** Las consultas de catálogo y validación de tokens responden en un tiempo inferior a 250 milisegundos en entorno local.
* **RNF-06 (Mantenibilidad y Clean Code):** Separación rigurosa de responsabilidades en el backend (Controlador $\rightarrow$ Servicio $\rightarrow$ Repositorio $\rightarrow$ Entidad) y en el frontend (Componentes de Presentación $\rightarrow$ Servicios de Integración $\rightarrow$ Almacenamiento).
* **RNF-07 (Interoperabilidad de Datos):** Intercambio de información normalizado en formato JSON conforme a las especificaciones RFC 8259.
* **RNF-08 (Compatibilidad Multiplataforma):** El sistema backend es ejecutable mediante Maven Wrapper independiente del sistema operativo anfitrión.

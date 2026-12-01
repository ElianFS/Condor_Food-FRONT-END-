# MANUAL DE USUARIO - SISTEMA "CÓNDOR FOOD"
**Evaluación Parcial N° 3 (40%) - DSY1104 Desarrollo Fullstack II**  
**Institución:** Escuela de Informática y Telecomunicaciones — Duoc UC  
**Título:** Manual Oficial de Operación, Instalación y Uso por Roles del Sistema Cóndor Food  
**Versión del Documento:** 3.0  
**Fecha de Creación:** Noviembre 2026  
**Autores:** Equipo de Desarrollo Cóndor Food  

---

## 1. INTRODUCCIÓN

### 1.1 Propósito del Documento
El propósito de este manual es guiar al usuario final, operadores de sucursal (vendedores), administradores del sistema y evaluadores académicos en la instalación, configuración y utilización integral de la plataforma de comercio electrónico gastronómico **"Cóndor Food"** (*"Comida altiro en tu hogar"*). Cubre tanto las funciones de la tienda pública de pedidos como los paneles de gestión interna restringidos según los roles asignados por el sistema de autenticación JWT.

### 1.2 Descripción del Sistema
**Cóndor Food** es una solución fullstack moderna compuesta por:
1. **Frontend Web (React 18 & Bootstrap 5):** Interfaz interactiva SPA con navegación fluida, catálogo de platillos típicos chilenos (hamburguesas, combos, acompañamientos, bebidas, postres), carrito dinámico, checkout con autocompletado y emisión de boleta electrónica imprimible en formato PDF.
2. **Backend Distribuido (Spring Boot 3 & Spring Cloud):** Arquitectura de microservicios coordinados por un **API Gateway (puerto 8080)**, con seguridad basada en tokens **JWT**, autorización por roles (**ADMIN**, **VENDEDOR**, **CLIENTE**), documentación interactiva **Swagger/OpenAPI** y persistencia en base de datos relacional **MySQL**.

### 1.3 Cómo usar este manual
* Si eres un **evaluador docente o desarrollador**, consulta la sección **3 (Requisitos)** y **4 (Instalación y Configuración)** para levantar los servicios en tu entorno local.
* Si deseas probar el **inicio de sesión y los perfiles**, consulta la sección **5 (Comenzando)** donde se indican las credenciales preconfiguradas para cada uno de los 3 roles exigidos en la rúbrica.
* Si deseas conocer las **operaciones disponibles por cada rol**, revisa la sección **6 (Uso del Software)**.

---

## 2. EVIDENCIA DE DOCUMENTACIÓN Y NOTACIÓN

Conforme a las directivas del Anexo 4 de Duoc UC:
* Cada función documentada incluye: **Número**, **Título**, **Descripción Textual**, **Flujo Paso a Paso** y **Reglas de Acceso por Rol**.
* Los elementos visuales y componentes de interfaz cuentan con bordes identificatorios y etiquetas de estado.

---

## 3. REQUISITOS DEL SISTEMA

### 3.1 Hardware Necesario
* **Procesador:** Intel Core i3 / AMD Ryzen 3 o superior (mínimo 2 núcleos físicos).
* **Memoria RAM:** Mínimo 8 GB de memoria RAM (recomendado 16 GB para ejecutar múltiples microservicios Spring Boot simultáneos).
* **Almacenamiento:** Mínimo 2 GB de espacio libre en disco (SSD recomendado).
* **Conectividad:** Conexión de red local (Loopback / Localhost) activa.

### 3.2 Software Necesario
* **Sistema Operativo:** Windows 10/11, macOS Monterey+ o Linux Ubuntu 20.04+.
* **Java Development Kit (JDK):** Versión 17 o 21 (LTS) instalada y configurada en la variable `JAVA_HOME`.
* **Node.js & npm:** Node.js v18.x o v20.x y npm v9.x o superior.
* **Motor de Base de Datos:** MySQL Server 8.0+ o MariaDB 10.5+ (con servicio ejecutándose en el puerto estándar `3306`).
* **Navegador Web:** Google Chrome, Microsoft Edge, Mozilla Firefox o Safari actualizado.
* **Herramienta de Base de Datos (Opcional):** MySQL Workbench, DBeaver, phpMyAdmin o terminal CLI de MySQL.

---

## 4. INSTALACIÓN Y CONFIGURACIÓN PASO A PASO

### Paso 1: Inicialización de la Base de Datos MySQL
1. Abre tu gestor de base de datos preferido (ej. MySQL Workbench o XAMPP).
2. Abre el archivo de inicialización incluido en el backend:
   `Fullstack evaluacion 3/Evaluacion parcial 3/backend/condor_food-desarrollo/database_init.sql`
3. Ejecuta el script completo. Este comando creará automáticamente las bases de datos de los microservicios (`condorfood_autenticacion`, `condorfood_usuarios`, `condorfood_inventario`, `condorfood_pedidos`, `condorfood_facturacion`) y cargará los registros iniciales de prueba (usuarios con roles, catálogo de productos y órdenes).
4. Mantén MySQL ejecutándose en el puerto `3306` mientras usas la aplicación.

### Paso 2: Ejecución del Backend en Spring Boot
1. Navega hasta la carpeta del backend:
   ```bash
   cd "Fullstack evaluacion 3/Evaluacion parcial 3/backend/condor_food-desarrollo"
   ```
2. Para iniciar los microservicios principales de forma automatizada en Windows, ejecuta el archivo por lotes:
   ```cmd
   iniciar_backend.bat
   ```
   *Alternativamente, puedes iniciar cada servicio de forma individual con Maven:*
   * **API Gateway (8080):** `cd apigateway && ./mvnw spring-boot:run`
   * **Autenticación (8086):** `cd autenticacion && ./mvnw spring-boot:run`
   * **Inventario (8082):** `cd inventario && ./mvnw spring-boot:run`
   * **Pedidos (8085):** `cd pedido && ./mvnw spring-boot:run`
   * **Usuarios (8081):** `cd usuario && ./mvnw spring-boot:run`
   * **Facturación (8088):** `cd facturacion && ./mvnw spring-boot:run`
3. Verifica que el API Gateway esté activo abriendo en el navegador:
   `http://localhost:8080/actuator/health` (debe responder `{"status":"UP"}`).

### Paso 3: Ejecución del Frontend en React
1. Abre una nueva terminal en la carpeta del frontend:
   ```bash
   cd "Fullstack evaluacion 3/Evaluacion parcial 3/frontend/Condor_Food-FrontEnd"
   ```
2. Inicia el servidor de desarrollo Vite:
   ```bash
   npm run dev
   ```
3. Abre `http://localhost:3000` (puerto configurado en Vite). El frontend consulta el API Gateway en `http://localhost:8080`. Si el backend no está disponible, la página mostrará un aviso y cargará datos locales de demostración.
4. Productos, usuarios, autenticación, pedidos y el total de pedidos usan los endpoints disponibles del backend. El carrito, categorías y blog siguen siendo locales; el backend actual no guarda el detalle de productos de cada pedido y el pago continúa simulado.

---

## 5. COMENZANDO: INICIO DE SESIÓN Y ROLES DEL SISTEMA

### 5.1 Credenciales de Acceso por Rol (Rúbrica Oficial)
El sistema cuenta con botones de **Acceso Rápido de Prueba** en la pantalla de inicio de sesión (`/login`) para facilitar la evaluación presencial del docente:

| Rol del Sistema | Correo / Username | Contraseña | Alcance de Permisos |
|---|---|---|---|
| 🛡️ **ADMINISTRADOR** | `admin@condorfood.cl` | `admin123` | **Acceso Total:** KPIs, CRUD Productos, Alerta Stock Crítico (+10 un.), CRUD Categorías, Gestión Usuarios, Órdenes, Reportes y Perfil. |
| 🏪 **VENDEDOR** | `vendedor@condorfood.cl` | `vendedor123` | **Acceso Restringido:** Solo visualiza la lista de productos y su detalle técnico, y la lista de órdenes con su boleta. Todos los demás menús están ocultos. |
| 👤 **CLIENTE** | `cliente@condorfood.cl` | `cliente123` | **Solo Tienda:** Catálogo, búsqueda, filtros, carrito de compras, checkout con autocompletado y boleta electrónica. Acceso a paneles internos bloqueado. |

### 5.2 Interfaz Inicial Anotada (Tienda Pública)
* **Barra Superior (Header):**
  * **Logo Cóndor Food (🦅 CF):** Clic para retornar a la portada en cualquier momento.
  * **Buscador en Tiempo Real:** Permite escribir cualquier ingrediente o platillo (ej. "chacarera", "lúcuma", "papas").
  * **Menú de Usuario / Login:** Botones para "Iniciar Sesión" y "Crear Cuenta", o menú desplegable con nombre y badge de rol si hay sesión activa.
* **Barra de Navegación de Tienda:**
  * Enlaces a **Home**, **Categorías**, **Ofertas**, **Nosotros**, **Blog** y **Contacto**.
  * **Botón Verde de Carrito Flotante:** Muestra el número total de unidades y el subtotal acumulado en pesos chilenos (`$ CLP`).

---

## 6. GUÍA DE USO DETALLADA POR ROL

### 6.1 Guía del Rol CLIENTE (Tienda Online)

#### Función 1: Exploración del Catálogo y Vista Detallada de Producto
1. Haz clic en **"Categorías"** o **"Ver Menú Completo"** en la página de inicio.
2. Utiliza el filtro por categorías gastronómicas (Hamburguesas, Combos, Acompañamientos, Bebidas o Postres) o escribe en la barra de búsqueda.
3. Haz clic sobre cualquier tarjeta de producto para abrir la **Vista de Detalle** (`/producto/:id`).
4. Selecciona la cantidad de unidades deseadas (+ / -).
5. Opcionalmente, ingresa indicaciones especiales para cocina en el campo de texto (ej. *"Sin cebolla por favor"*, *"Papas bien doradas"*).
6. Presiona el botón verde **"Añadir al Carrito"**.

#### Función 2: Carrito de Compras Interactivo
1. Haz clic en el botón **"🛒 Carrito $X.XXX"** ubicado en el extremo derecho del navbar.
2. Se desplegará el modal interactivo con la tabla detallada de ítems: Imagen, Nombre del platillo, Precio unitario, Selector de cantidades (+/-), Subtotal calculado y botón de eliminación con icono de papelera.
3. Verifica el resumen de subtotales y presiona **"Continuar al Pago"** para ir al Checkout.

#### Función 3: Checkout con Autocompletado Automático
1. Si has iniciado sesión como Cliente, el sistema **autocompleta automáticamente** tu Nombre, Apellidos, Correo Electrónico, Teléfono chileno y Dirección habitual guardada.
2. Si eres un usuario invitado, ingresa tus datos en el formulario controlado.
3. Selecciona tu Comuna de despacho en la Región Metropolitana (el costo de envío se calculará de inmediato).
4. Elige entre simular un **"Pago Exitoso con Webpay"** o probar el flujo de contingencia **"Simular Rechazo Bancario"**.

#### Función 4: Confirmación de Pago Exitoso y Boleta Imprimible (PDF)
1. Al confirmarse la transacción, se despliega la pantalla de éxito con el check verde y el N° de orden correlativo (ej. `#20240705`).
2. Se muestra el desglose comercial completo con IVA (19%) desglosado.
3. Presiona el botón azul **"Imprimir Boleta en PDF"**: el navegador abrirá el diálogo nativo de impresión utilizando los estilos optimizados `@media print`.
4. Presiona el botón verde **"Enviar Boleta por Correo"** para simular la confirmación por email.

#### Función 5: Manejo de Pago Fallido (Error Bancario)
1. Si el banco rechaza la transacción (fondos insuficientes o fallo de pasarela), el sistema presenta la pantalla de error con advertencia en rojo.
2. Se presenta el botón verde destacado: **"VOLVER A REALIZAR EL PAGO"** para reintentar la compra sin perder los datos ingresados.

---

### 6.2 Guía del Rol VENDEDOR (Vista de Sucursal Restringida)

> **Regla de Negocio Evaluada:** El vendedor solo puede consultar la lista de productos y su detalle técnico, y la lista de órdenes con su boleta. Todos los demás accesos del sistema no deben aparecer en su vista.

#### Función 1: Acceso al Panel Vendedor
1. Inicia sesión con las credenciales de Vendedor (`vendedor@condorfood.cl` / `vendedor123`) o haz clic en el botón de acceso rápido correspondiente.
2. En el menú desplegable de usuario, haz clic en **"Panel Vendedor"**.
3. Observa la barra superior con el distintivo **`PANEL VENDEDOR`** (color celeste/info).
4. **Comprobación de Seguridad:** Nota que los botones de *Dashboard*, *Stock Crítico*, *Categorías*, *Usuarios* y *Reportes* están completamente **ocultos** y no existen en el menú.

#### Función 2: Visualización de Productos y Consulta de Detalle
1. Haz clic en el botón **"Productos"**.
2. Aparece la tabla de productos con foto, nombre, categoría, precio oficial y stock disponible en bodega.
3. Observa que los botones administrativos destructivos (*"Nuevo Producto"*, *"Editar"* y *"Eliminar"*) no están presentes.
4. Haz clic en el botón celeste **"Detalle"** en cualquier fila:
   * Se abrirá el modal de especificaciones con la fotografía ampliada, stock en almacén, tiempo estimado de preparación culinaria y descripción de ingredientes.

#### Función 3: Visualización de Órdenes y Consulta de Boletas
1. Haz clic en el botón **"Órdenes"**.
2. Aparece la lista completa de pedidos recepcionados en sucursal con número de orden, cliente, comuna de despacho, total pagado y badge de estado logístico.
3. Filtra pedidos por estado (*"En Preparación"*, *"En Reparto"*, *"Entregado"*).
4. Haz clic en el botón **"Mostrar Boleta"** de cualquier orden para auditar el documento tributario electrónico oficial.

---

### 6.3 Guía del Rol ADMINISTRADOR (Acceso Total al Sistema)

#### Función 1: Dashboard de Control y Métricas KPI
1. Inicia sesión con credenciales de Administrador (`admin@condorfood.cl` / `admin123`).
2. Haz clic en **"Panel Administrador"**.
3. Se despliega el **Dashboard con 4 tarjetas KPI**:
   * **Compras Totales:** `1,234` (+20% de crecimiento mensual).
   * **Productos en Menú:** Conteo dinámico de ítems activos en catálogo.
   * **Usuarios Registrados:** Total de clientes y colaboradores en base de datos.
   * **Ventas Acumuladas:** Total de ingresos en pesos chilenos ($ CLP).

#### Función 2: CRUD Completo de Productos e Inventario
1. En la sección **"Productos"**, haz clic en el botón amarillo **"Nuevo Producto"**.
2. Ingresa Nombre, Categoría, Precio en CLP, Stock actual, Umbral mínimo de stock y URL de imagen.
3. Presiona **"Crear Producto"**: el producto se almacena en Spring Boot / MySQL y se refleja de inmediato en la tienda pública.
4. Para editar, presiona el botón con el icono de lápiz amarillo en la fila del producto.
5. Para eliminar, presiona el botón rojo de papelera y confirma la acción en el diálogo.

#### Función 3: Alerta y Reabastecimiento Rápido de Stock Crítico (+10 unidades)
1. Haz clic en la pestaña **"Stock Crítico"** (o en el botón de alerta rojo si hay productos bajo el umbral).
2. El sistema lista exclusivamente los platillos cuyo `stock <= stockMinimo`.
3. Para cada producto crítico, presiona el botón verde **"Reabastecer (+10 un.)"**: el inventario se incrementa automáticamente en 10 unidades en la base de datos y la alerta se actualiza.

#### Función 4: CRUD de Categorías Gastronómicas
1. Dirígete a la pestaña **"Categorías"**.
2. Agrega nuevas especialidades al menú (ej. "Sandwiches", "Ensaladas", "Pizzas").
3. Modifica nombres o descripciones y elimina categorías que ya no estén vigentes.

#### Función 5: Administración de Usuarios y Auditoría de Compras
1. En la pestaña **"Usuarios"**, visualiza todas las cuentas registradas con su RUN, Nombre, Correo y Rol asignado.
2. Modifica el rol de cualquier usuario (**ADMIN**, **VENDEDOR** o **CLIENTE**) según las necesidades de la empresa.
3. Haz clic en **"Ver Historial de Compras"** de cualquier cliente para revisar el historial completo de pedidos efectuados por ese usuario.

#### Función 6: Reportes Comerciales y Analítica
1. En la pestaña **"Reportes"**, revisa los gráficos analíticos de ingresos desglosados por categoría culinaria y el ranking de los 3 platillos más vendidos de la cadena.

---

## 7. RESOLUCIÓN DE PROBLEMAS FRECUENTES (TROUBLESHOOTING)

* **¿Qué hacer si el navegador muestra "Error al conectar con la API"?**
  * Asegúrate de que el API Gateway (`apigateway`) esté corriendo en el puerto 8080.
  * Verifica que MySQL esté activo en el puerto 3306.
  * Recuerda que el frontend cuenta con un sistema de **fallback inteligente offline** que te permite seguir navegando y demostrando la plataforma aunque el backend esté apagado.
* **¿Qué hacer si un usuario no puede ingresar a una sección restringida?**
  * Comprueba en el menú superior qué rol tiene asignado el usuario logueado. Si tiene rol CLIENTE, el acceso al panel interno está bloqueado por diseño de seguridad. Cierra sesión e ingresa como Administrador o Vendedor.
* **¿Cómo reiniciar la base de datos a los valores de fábrica?**
  * Vuelve a ejecutar el script `database_init.sql` en tu cliente de MySQL.

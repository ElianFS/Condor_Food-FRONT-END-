# GUÍA DE DEFENSA Y PRESENTACIÓN ORAL - EVALUACIÓN PARCIAL 3 (60%)
**Asignatura:** DSY1104 Desarrollo Fullstack II — Duoc UC  
**Proyecto:** Cóndor Food - Integrando Backend y Frontend a la Tienda Online  
**Duración Estimada:** 15 minutos de presentación + 5 minutos de ronda de preguntas abiertas del docente  
**Ponderación:** 60% de la nota final de la Evaluación Parcial N° 3  

---

## ESTRUCTURA DE LA PRESENTACIÓN (GUION DE 15 MINUTOS)

```
┌────────────────────────────────────────────────────────────────────────┐
│ MINUTO 01 - 03: Introducción, Arquitectura y Conexión a Base de Datos │ (IE3.1.2)
│ MINUTO 04 - 07: Servicios API REST en Spring Boot y Swagger OpenAPI    │ (IE3.2.3)
│ MINUTO 08 - 10: Integración REST Frontend - Backend y Flujo de Datos   │ (IE3.2.4)
│ MINUTO 11 - 12: Autenticación JWT y Roles de Usuario                   │ (IE3.3.4)
│ MINUTO 13 - 14: Gestión de Sesión y Persistencia ante Recargas (F5)    │ (IE3.3.5)
│ MINUTO 14 - 15: Restricciones de Acceso en Frontend (Admin vs Vendedor)│ (IE3.3.6)
└────────────────────────────────────────────────────────────────────────┘
```

---

## PREPARACIÓN DE INDICADORES DE EVALUACIÓN (RÚBRICA AL 100%)

---

### INDICADOR 1 (12%) — IE3.1.2: Conexión a Base de Datos, Lógica de Negocio y Modelos de Datos

> **Pregunta típica del docente:** *"Explícame cómo conectaste el backend a la base de datos, qué modelos implementaste y cómo se estructuró la lógica de negocio."*

#### Respuesta Modelo (Nivel Muy Buen Desempeño - 100%):
1. **Configuración de Conexión:**
   * *"Utilizamos Spring Boot 3 con Spring Data JPA y Hibernate como motor ORM. En el archivo `application.properties`, definimos la URL de conexión JDBC hacia MySQL (`jdbc:mysql://localhost:3306/condorfood_...`), junto con el driver `com.mysql.cj.jdbc.Driver` y el dialecto de Hibernate `MySQLDialect`."*
   * *"Para automatizar el esquema, configuramos `spring.jpa.hibernate.ddl-auto=update`, lo que permite que las entidades generen y sincronicen sus tablas relacionales de forma transparente."*
2. **Modelos de Datos Relacionales Implementados (Figura 1 del Anexo 1):**
   * *"Conforme a la pauta oficial, el modelo de datos refleja el ciclo comercial completo:*
     * **`Usuario`:** Mapeado en la tabla `usuarios`, almacena RUN, nombres, correo único, contraseña protegida, teléfono, dirección y su rol (`ADMIN`, `VENDEDOR` o `CLIENTE`).
     * **`Inventario` (Producto):** Entidad que representa los platillos gastronómicos, precios en CLP, categorías culinarias, stock actual y umbral de stock mínimo para alertas.
     * **`Pedido` (Boleta):** Registra el cliente emisor, comuna de entrega, total facturado y estado logístico del despacho (`PENDIENTE`, `EN_PREPARACION`, `EN_REPARTO`, `ENTREGADO`).
     * **`Factura` (Detalle de Boleta):** Representa el documento tributario electrónico generado tras el pago, con desglose de IVA (19%) y subtotal neto."*
3. **Encapsulamiento de la Lógica de Negocio:**
   * *"Aplicamos una arquitectura en capas basada en principios de Clean Architecture y Single Responsibility: los Controladores (`@RestController`) solo gestionan peticiones HTTP; la Lógica de Negocio reside en los Servicios (`@Service`), donde se valida la disponibilidad de stock, el cálculo de impuestos y el control de transacciones; y el acceso a datos se delega en Repositorios que extienden de `JpaRepository`."*

---

### INDICADOR 2 (12%) — IE3.2.3: Servicios API REST en Spring Boot y Documentación Swagger

> **Pregunta típica del docente:** *"¿Cómo implementaste los servicios REST, qué operaciones CRUD realizas y cómo documentaste los endpoints en Swagger?"*

#### Respuesta Modelo (Nivel Muy Buen Desempeño - 100%):
1. **Controladores y Endpoints CRUD:**
   * *"Implementamos controladores REST utilizando las anotaciones estándar de Spring: `@RestController` y `@RequestMapping("/api/...")`. Aplicamos un versionado de rutas y buenas prácticas REST:*
     * **`GET /api/inventario`:** Lectura de todos los productos del menú.
     * **`GET /api/inventario/{id}`:** Consulta de detalle técnico por ID.
     * **`POST /api/inventario`:** Creación de nuevos productos recibiendo un DTO validado (`@RequestBody InventarioDTO`), retornando código HTTP `201 Created`.
     * **`PUT /api/inventario/{id}`:** Actualización de productos existentes, retornando HTTP `200 OK`.
     * **`DELETE /api/inventario/{id}`:** Eliminación lógica/física de registros en la base de datos."*
2. **Documentación Swagger / OpenAPI:**
   * *"Integramos la librería `springdoc-openapi-starter-webmvc-ui` (OpenAPI v3). Cada controlador está documentado con anotaciones semánticas:*
     * `@Tag(name = "InventarioController", description = "Controlador para gestionar el inventario...")`
     * `@Operation(summary = "...", description = "...")`
   * *La documentación interactiva se consulta directamente en `http://localhost:8080/swagger-ui.html` (o puerto individual), lo que permite a cualquier desarrollador probar las solicitudes, ver los esquemas JSON de entrada y validar las respuestas HTTP en vivo."*

---

### INDICADOR 3 (10%) — IE3.2.4: Integración REST Frontend - Backend y Flujo de Datos Eficiente

> **Pregunta típica del docente:** *"¿Cómo se comunican el frontend y el backend? Explícame el flujo de datos desde que el usuario hace una acción en la pantalla hasta que se guarda en la base de datos."*

#### Respuesta Modelo (Nivel Muy Buen Desempeño - 100%):
1. **Flujo de Datos Paso a Paso (Ejemplo de Compra en Checkout):**
   * *"1. **Acción de Usuario:** El cliente confirma su pedido en `CheckoutPage.jsx` presionando 'Pagar con Webpay'."*
   * *"2. **Cliente HTTP en Frontend:** `apiService.js` toma los datos del carrito y el cliente, construye el payload JSON y dispara una petición asíncrona `fetch('http://localhost:8080/api/pedidos', { method: 'POST', headers: { 'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json' }, body: JSON.stringify(orderData) })`."*
   * *"3. **Paso por API Gateway:** La petición ingresa al Spring Cloud Gateway en el puerto 8080. El Gateway valida CORS y ejecuta el filtro `JwtAuthFilter`. Si el token es válido, enruta la petición hacia el microservicio de pedidos en el puerto 8085."*
   * *"4. **Procesamiento Backend:** El `PedidoController` recibe el DTO, invoca a `PedidoService`, quien valida las reglas comerciales y persiste la orden en MySQL mediante `PedidoRepository.save()`."*
   * *"5. **Respuesta y Actualización UI:** El backend responde con HTTP 201 Created y el objeto orden con su ID correlativo (ej. `#20240705`). El frontend recibe la promesa resuelta, limpia el carrito de compras en su estado global y renderiza la pantalla de éxito con la boleta electrónica lista para imprimir en PDF."*
2. **Eficiencia de Comunicación:**
   * *"Garantizamos la eficiencia mediante:*
     * Peticiones asíncronas no bloqueantes con `async/await`.
     * Enrutamiento centralizado en API Gateway para evitar problemas de CORS y consolidar cabeceras.
     * Formato ligero JSON y transferencia mínima de campos mediante DTOs dedicados."*

---

### INDICADOR 4 (10%) — IE3.3.4: Autenticación de Usuarios con Roles y Tokens JWT

> **Pregunta típica del docente:** *"¿Cómo funciona el sistema de autenticación, cómo generas los tokens JWT y cómo se manejan los roles?"*

#### Respuesta Modelo (Nivel Muy Buen Desempeño - 100%):
1. **Proceso de Autenticación y Emisión de Tokens:**
   * *"El usuario envía su correo y contraseña al endpoint `POST /api/auth/login`. El servicio de autenticación valida las credenciales y, mediante la clase `TokenGenerator` (utilizando la biblioteca `jjwt`), genera un token JWT firmado mediante algoritmo HMAC-SHA256 con una clave secreta segura de 256 bits."*
2. **Estructura del Token (Claims):**
   * *"El token contiene tres partes separadas por puntos (Header.Payload.Signature):*
     * **`sub` (Subject):** Identificador del usuario (correo o username).
     * **`rol` (Custom Claim):** El rol asignado (**`ADMIN`**, **`VENDEDOR`** o **`CLIENTE`**).
     * **`iat` & `exp`:** Marcas de tiempo de emisión y expiración (24 horas de vigencia).*
   * *La firma asegura que el token no pueda ser alterado en el cliente sin invalidar la verificación criptográfica."*
3. **Verificación y Autorización:**
   * *"En peticiones subsecuentes, el cliente incluye el token en la cabecera `Authorization: Bearer <token>`. El filtro `JwtAuthFilter` en el Gateway extrae el token, verifica su firma con la clave secreta compartida y extrae el rol para determinar si el usuario cuenta con los privilegios para ejecutar la acción solicitada."*

---

### INDICADOR 5 (8%) — IE3.3.5: Gestión de Sesiones en Frontend y Persistencia ante Recargas (F5)

> **Pregunta típica del docente:** *"¿Cómo aseguraste que la sesión del usuario no se pierda al recargar la página (F5) o navegar entre vistas?"*

#### Respuesta Modelo (Nivel Muy Buen Desempeño - 100%):
1. **Estrategia de Persistencia:**
   * *"Al iniciar sesión exitosamente en `LoginPage.jsx`, `apiService.js` almacena de forma segura dos elementos clave en `localStorage`:*
     * `condor_food_jwt_token`: La cadena cruda del token JWT emitido por el backend.
     * `condor_food_current_user`: El objeto con los datos de perfil y rol (`ADMIN`, `VENDEDOR`, `CLIENTE`)."*
2. **Ciclo de Vida y Recuperación Automática (F5):**
   * *"En el componente raíz `App.jsx`, implementamos un hook `useEffect` con arreglo de dependencias vacío `[]`, el cual se dispara una única vez al montar la aplicación:*
     ```javascript
     useEffect(() => {
       const activeUser = apiService.getCurrentUser();
       if (activeUser) {
         setCurrentUser(activeUser); // Restaura sesión y rol de inmediato
       }
     }, []);
     ```
   * *Cuando el usuario recarga la página con F5, la memoria volátil de React se reinicia, pero `useEffect` lee inmediatamente `localStorage`, reconstituye el estado `currentUser` y preserva la vista y permisos del usuario sin solicitar credenciales nuevamente."*
3. **Cierre de Sesión Seguro:**
   * *"Al hacer clic en 'Cerrar Sesión', el método `apiService.logoutUser()` elimina selectivamente las claves de autenticación de `localStorage`, restablece `currentUser` a `null` y redirige a la vista pública de inicio."*

---

### INDICADOR 6 (8%) — IE3.3.6: Restricciones de Acceso y Vistas por Rol en Frontend

> **Pregunta típica del docente:** *"Muéstrame cómo se restringen las vistas para el Vendedor y para el Cliente, y cómo demuestras que el Vendedor no tiene acceso a lo que no le corresponde."*

#### Respuesta Modelo (Nivel Muy Buen Desempeño - 100%):
1. **Diferenciación Visual y de Menús por Rol:**
   * *"Implementamos un control de acceso basado en componentes condicionales según `currentUser.rol`:*
2. **Demostración de Rol VENDEDOR (Anexo 1):**
   * *"Cuando iniciamos sesión como Vendedor (`vendedor@condorfood.cl`):*
     * 1. **Encabezado Específico:** En el navbar aparece el badge **`Vendedor`** y en el panel interno aparece el título **`PANEL VENDEDOR`** (en color celeste/info).
     * 2. **Menú Estrictamente Filtrado:** Solo están disponibles dos botones: **`Productos`** y **`Órdenes`**.
     * 3. **Ocultamiento de Accesos Administrativos:** Los botones de *Dashboard KPI*, *Stock Crítico*, *Categorías*, *Usuarios* y *Reportes* **no se renderizan en el DOM** (están completamente omitidos).
     * 4. **Comportamiento en Productos:** El vendedor puede ver la lista y hacer clic en **'Ver Detalle'** para ver especificaciones y stock, pero los botones destructivos de *'Crear Producto'*, *'Editar'* y *'Eliminar'* no están presentes.
     * 5. **Comportamiento en Órdenes:** Puede consultar la lista de compras y presionar **'Mostrar Boleta'** para auditar el documento tributario."*
3. **Demostración de Rol CLIENTE:**
   * *"Un cliente común solo tiene acceso a la tienda. Si intenta navegar directamente a la URL o vista de administración, la aplicación intercepta la solicitud y renderiza un componente de advertencia con un escudo rojo de seguridad: **'Acceso Restringido: Tu perfil de Cliente solo tiene permisos para acceder a la tienda online'**, con un botón que lo devuelve a Home."*
4. **Demostración de Rol ADMINISTRADOR:**
   * *"El Administrador (`admin@condorfood.cl`) tiene acceso y visibilidad total sobre los 8 módulos del sistema (Dashboard, Órdenes, Productos con CRUD completo, Stock Crítico con botón +10, Categorías, Usuarios con cambio de roles, Reportes y Perfil)."*

---

## CONSEJOS CLAVE PARA EL DÍA DE LA EVALUACIÓN

1. **Ten abiertas previamente las pestañas necesarias en el navegador:**
   * Tienda Cóndor Food: `http://localhost:5173`
   * Swagger UI del API Gateway: `http://localhost:8080/swagger-ui.html`
   * MySQL Workbench mostrando las tablas de `condorfood_inventario` y `condorfood_pedidos`.
2. **Utiliza los botones de Acceso Rápido:**
   * En `/login`, haz clic frente al docente en *"Entrar como Administrador"*, muestra el Dashboard completo, luego sal y haz clic en *"Entrar como Vendedor"* para evidenciar cómo se ocultan automáticamente las opciones administrativas.
3. **Muestra el flujo de recarga:**
   * Con la sesión de Vendedor abierta, presiona **F5** frente al docente para evidenciar que la sesión y las restricciones persisten sin problemas.

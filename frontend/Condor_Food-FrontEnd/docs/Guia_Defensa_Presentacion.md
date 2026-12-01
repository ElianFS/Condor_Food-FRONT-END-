# GUÍA Y GUION DE DEFENSA PARA LA PRESENTACIÓN INDIVIDUAL
## EVALUACIÓN PARCIAL N° 2 (30% DE LA ASIGNATURA)
### Asignatura: DSY1104 - Desarrollo Fullstack II | Duoc UC
**Ponderación de la Presentación:** 60% de la nota final  
**Objetivo de esta guía:** Preparar a los integrantes del equipo para responder con fundamentación técnica avanzada a las preguntas abiertas del docente y obtener la **calificación máxima (Nota 7.0 / 100%)** en cada uno de los 4 indicadores de la rúbrica oficial.

---

## ESTRUCTURA DE LA EVALUACIÓN ORAL Y DISTRIBUCIÓN DE PUNTAJE

La defensa oral individual se evalúa según los siguientes 4 indicadores de logro:

| Indicador | Descripción en Rúbrica Oficial | Ponderación | Nivel a Demostrar (100%) |
|---|---|---|---|
| **IE2.1.3** | Expone cómo se diseñó el proyecto utilizando un framework de JavaScript para frontend. | **15%** | Muestra habilidades avanzadas en la construcción de aplicaciones frontend modernas con React. |
| **IE2.1.4** | Muestra el proceso de desarrollo de componentes React, gestionando propiedades y estados para un funcionamiento correcto y personalizado, e implementando diseño responsivo mediante Bootstrap. | **20%** | Demuestra proceso ejemplar, gestión perfecta de props/state y diseño responsivo completamente integrado. |
| **IE2.2.2** | Demuestra la creación de pruebas unitarias para componentes frontend, verificando lógica y comportamientos con Jasmine y Karma. | **15%** | Demuestra 10+ pruebas unitarias (tenemos 15), verificando lógica y comportamientos sin errores. |
| **IE2.3.2** | Explica cómo se implementó un proceso de testeo unitario aplicando conceptos clave: configuración de entorno, escritura de pruebas, uso de mocks y análisis de resultados. | **10%** | Explicación exhaustiva, clara, detallada y bien estructurada. |
| **TOTAL** | **SITUACIÓN EVALUATIVA 2: PRESENTACIÓN** | **60%** | **NOTA MÁXIMA (7.0)** |

---

## PREGUNTA 1 (IE2.1.3 - 15%): ARQUITECTURA Y DISEÑO DEL FRONTEND CON REACT

### Pregunta que te formulará el docente:
> *"Explica cómo se diseñó este proyecto frontend utilizando un framework moderno de JavaScript como React y de qué manera se estructuró la aplicación para soportar los nuevos flujos de navegación solicitados."*

### Respuesta Modelo Recomendada:
> *"Profesor, para esta segunda entrega migramos la arquitectura estática de HTML/JS tradicional hacia una **Single Page Application (SPA)** moderna construida con **React 18** y empaquetada mediante **Vite**. 
>
> Diseñamos el proyecto bajo una **arquitectura modular orientada a componentes** dividida en tres capas principales:
> 1. **Capa de Componentes de Presentación (`src/components/`):** Subdividida en componentes comunes reutilizables (`Navbar`, `Footer`, `Button`, `AlertMessage`, `OrderStatusBadge`), componentes de la tienda pública (`BannerCarousel`, `ProductList`, `ProductDetail`, `CartModal`, `CheckoutPage`, `OrderSuccessPage`, `OrderErrorPage`) y componentes del panel administrativo (`AdminDashboard`, `AdminProducts`, `AdminCriticalStock`, `AdminOrders`, `AdminCategories`, `AdminUsers`, `AdminReports`).
> 2. **Capa de Servicios y Persistencia (`src/services/dataService.js`):** Actúa como nuestra fuente de datos simulada del frontend. Implementa un motor CRUD completo sobre entidades de Productos, Categorías, Órdenes y Usuarios, persistiendo el estado en `localStorage` mediante serialización JSON para garantizar persistencia real entre recargas.
> 3. **Capa de Enrutamiento y Estado Global (`src/App.jsx`):** Gestiona de forma centralizada los flujos de navegación mediante renderizado condicional reactivo basado en el estado `currentView`. Esto nos permitió implementar los dos diagramas de flujo solicitados en la pauta:
>    - **Flujo de Tienda:** Catálogo -> Detalle -> Carrito -> Checkout -> Bifurcación hacia **Pago Correcto** (Figura 7) con emisión de boleta o **Pago con Error** (Figura 8) con reintento.
>    - **Flujo de Administrador:** Dashboard KPI -> Listado de Órdenes -> Visualización de Boleta -> CRUD Productos -> Listado de Productos Críticos -> Gestión de Categorías -> Usuarios e Historial de Compras.
>
> Esta estructura modular nos asegura alta cohesión, bajo acoplamiento y facilidad para realizar pruebas unitarias."*

---

## PREGUNTA 2 (IE2.1.4 - 20%): DESARROLLO DE COMPONENTES REACT, PROPS, STATE Y BOOTSTRAP

### Pregunta que te formulará el docente:
> *"Muestra y detalla el proceso de desarrollo de los componentes React en tu código. ¿Cómo gestionas las propiedades (props), el estado (useState/useEffect) y cómo integraste Bootstrap para lograr un diseño responsivo en móviles, tablets y escritorio?"*

### Respuesta Modelo Recomendada:
> *"En el desarrollo de componentes aplicamos estrictamente el principio de **Single Responsibility (Responsabilidad Única)**. Cada componente tiene un propósito claro:
>
> 1. **Gestión de Propiedades (`props`):**
>    - Diseñamos componentes desacoplados como `Button`, `AlertMessage` y `OrderStatusBadge`. Por ejemplo, `OrderStatusBadge` recibe la propiedad `status` (ej. `'Entregado'`, `'En Reparto'`, `'Cancelado'`) y mediante lógica interna calcula de forma determinística las clases de color de Bootstrap (`bg-success`, `bg-primary`, `bg-danger`) y el icono respectivo.
>    - En `ProductCard`, enviamos como `props` el objeto `product` y dos callbacks: `onAddToCart` y `onViewDetail`. Esto permite que la tarjeta sea 100% reutilizable tanto en el catálogo general, en la sección de ofertas como en los productos recomendados.
>
> 2. **Gestión del Estado (`useState` y `useEffect`):**
>    - En `App.jsx` mantenemos el estado global del carrito de compras (`cartItems`), el usuario autenticado (`currentUser`) y las colecciones de datos sincronizadas con el `dataService`.
>    - En `CheckoutPage`, utilizamos múltiples estados controlados para los inputs del formulario (`nombre`, `apellidos`, `correo`, `calle`, `comuna`, etc.). Para dar estricto cumplimiento a la nota de la Figura 6 (*'Si el usuario ha iniciado sesión toda esta información se añadirá de forma automática'*), implementamos un hook `useEffect` que detecta la presencia de `currentUser` y auto-rellena inmediatamente todos los campos de entrega.
>    - En `ProductDetail`, gestionamos el estado local `quantity` con validaciones de límite basadas en el stock disponible del producto.
>
> 3. **Diseño Responsivo con Bootstrap 5:**
>    - Integramos el sistema de grillas de 12 columnas de Bootstrap (`row`, `col-12 col-md-6 col-lg-4`) para que la interfaz se adapte perfectamente:
>      - **Móviles (< 576px):** 1 columna completa por tarjeta de producto, navbar colapsable mediante menú hamburguesa y botón de carrito condensado tipo píldora flotante.
>      - **Tablets (576px - 991px):** 2 columnas en catálogo y formulario de checkout dividido en bloques legibles.
>      - **Escritorio (> 992px):** 4 columnas en grid de productos (Figura 1 y Figura 4), panel administrativo con barra lateral y tabla ancha de órdenes con visualizador de boleta electrónica.
>    - Incorporamos además una hoja de estilos para impresión (`@media print`) en la vista de compra exitosa y boleta del administrador, permitiendo imprimir o descargar la boleta en formato PDF limpio sin encabezados web."*

---

## PREGUNTA 3 (IE2.2.2 - 15%): PRUEBAS UNITARIAS CON JASMINE Y KARMA

### Pregunta que te formulará el docente:
> *"Demuestra las pruebas unitarias que crearon para los componentes frontend. ¿Qué herramientas utilizaron, cuántas pruebas implementaron y cómo verifican la lógica y comportamiento de los componentes?"*

### Respuesta Modelo Recomendada:
> *"Para asegurar la calidad del software configuramos un entorno de pruebas unitarias automatizado utilizando **Jasmine** como framework de aserciones BDD y **Karma** como ejecutor de pruebas en **Google Chrome Headless**. Además, desarrollamos una interfaz interactiva en **`SpecRunner.html`** para ejecutar las pruebas directamente en cualquier navegador.
>
> La pauta requería un mínimo de 10 pruebas para obtener la nota máxima; nosotros implementamos **15 pruebas unitarias**, logrando un **100% de éxito (15 de 15 pruebas pasando)** divididas en las 4 categorías solicitadas:
>
> 1. **Pruebas de Renderizado (CP01 al CP05):**
>    - `CP01`: Verifica que `ProductList` renderice exactamente todos los elementos de un dataset mock (3 productos -> 3 nodos en el DOM).
>    - `CP02`: Verifica que `ProductList` renderice el mensaje de lista vacía cuando el arreglo no tiene datos.
>    - `CP03`: Renderizado condicional en `AlertMessage`, comprobando que la alerta con clase `alert-danger` y el texto de error sólo aparezcan cuando la prop `message` contiene un valor.
>    - `CP04`: Comprueba que `AlertMessage` retorne `null` (DOM vacío) cuando `message` es nulo.
>    - `CP05`: Verifica que el badge de descuento (`-13% OFF`) se renderice sólo si `enOferta === true`.
>
> 2. **Pruebas de Propiedades (CP06 al CP09):**
>    - `CP06`: Verifica que `Button` reciba la etiqueta `label`, variante CSS (`btn-condor-gold`) e icono (`bi-fire`).
>    - `CP07`: Comprueba que la prop `disabled={true}` desactive físicamente el botón en el DOM.
>    - `CP08`: Verifica que `OrderStatusBadge` aplique las clases de color correspondientes según el estado recibido ('Entregado' -> `bg-success`, 'Cancelado' -> `bg-danger`).
>    - `CP09`: Valida que `CategoryCard` proyecte los datos de la categoría.
>
> 3. **Pruebas de Estado (CP10 al CP12):**
>    - `CP10`: Simula eventos `input` en el formulario de contacto (`ContactPage`) y valida que el estado interno cambie y se refleje en los campos `nombre`, `email` y `mensaje`.
>    - `CP11`: Valida las operaciones CRUD en el servicio de datos, verificando que al invocar `addProduct` el tamaño de la lista se incremente y al invocar `deleteProduct` retorne a su valor previo.
>    - `CP12`: Valida la lógica de negocio del filtro de stock crítico (`stock <= stockMinimo`).
>
> 4. **Pruebas de Eventos y Spies (CP13 al CP15):**
>    - `CP13`: Crea una función espía con `jasmine.createSpy()`, dispara un evento `.click()` en el botón y comprueba que la función fue invocada exactamente una vez (`toHaveBeenCalled`).
>    - `CP14`: Simula el clic en 'Añadir al Carrito' de `ProductCard` y comprueba que la función espía se ejecutó recibiendo exactamente el objeto del producto como parámetro (`toHaveBeenCalledWith`).
>    - `CP15`: Simula interacciones en el carrito (`CartModal`), comprobando que los botones `+`, `-` y `Eliminar` despachen los callbacks con los argumentos correctos.
>
> *(Nota para el estudiante: Puedes mostrar en pantalla la ejecución de `npm test` en la consola mostrando 'TOTAL: 15 SUCCESS' o abrir el archivo `SpecRunner.html` mostrando todas las pruebas en verde en el navegador).* "*

---

## PREGUNTA 4 (IE2.3.2 - 10%): PROCESO DE TESTEO UNITARIO, MOCKS Y ANÁLISIS DE RESULTADOS

### Pregunta que te formulará el docente:
> *"Explica cómo se implementó el proceso de testeo en el proyecto. Detalla la configuración del entorno, el uso de mocks para aislar componentes y el análisis de resultados."*

### Respuesta Modelo Recomendada:
> *"El proceso de testeo unitario se diseñó siguiendo el ciclo estándar de pruebas en desarrollo frontend moderno:
>
> 1. **Configuración del Entorno de Pruebas:**
>    - Instalamos mediante npm los paquetes `jasmine-core`, `karma`, `karma-jasmine`, `karma-chrome-launcher` y `karma-esbuild`.
>    - Creamos el archivo de configuración `karma.conf.cjs` donde establecimos el framework `jasmine`, el navegador `ChromeHeadlessNoSandbox` con banderas `--no-sandbox` y `--disable-gpu` para ejecutarse en entornos locales sin dependencias de GUI, y configuramos `esbuild` como preprocesador para compilar dinámicamente la sintaxis JSX de React hacia JavaScript estándar en memoria.
>    - Configuramos en `package.json` el script `"test": "karma start karma.conf.cjs --single-run"` para que el proceso se ejecute de principio a fin de manera desatendida.
>
> 2. **Uso de Mocks y Fixtures:**
>    - Para asegurar que las pruebas sean **unitarias y aisladas** (sin efectos secundarios en el almacenamiento real ni en la red), creamos el módulo `tests/jasmine-karma/mocks.js`.
>    - Diseñamos colecciones mock estandarizadas: `MOCK_PRODUCTS` (con casos de borde: producto con oferta, producto sin oferta y producto con stock bajo), `MOCK_CATEGORIES` y `MOCK_USER`.
>    - En cada suite utilizamos los ciclos de vida `beforeEach` para crear un contenedor limpio en el DOM (`document.createElement('div')`) y montar el componente con `createRoot`, y `afterEach` para invocar `root.unmount()` y eliminar el contenedor, evitando fugas de memoria y colisiones entre pruebas.
>    - Utilizamos **Spies** de Jasmine (`jasmine.createSpy`) para espiar funciones callbacks y comprobar tanto el número de llamadas como los parámetros transmitidos, sin necesidad de ejecutar lógica externa.
>
> 3. **Análisis de Resultados y Cobertura:**
>    - La ejecución de las 15 pruebas arrojó un tiempo de ejecución total de **0.948 segundos** en Chrome Headless, con **0 errores y 0 fallos**.
>    - El análisis de cobertura abarcó el 100% de los componentes críticos de la arquitectura (componentes reutilizables, tarjetas de catálogo, listados, alertas condicionales, modales de carrito, formularios con estado controlado y capa de datos CRUD).
>    - Documentamos detalladamente cada prueba en el **Documento de Cobertura de Testing**, proporcionando la trazabilidad completa entre los requisitos de la maleta didáctica y los resultados obtenidos."*

---

## CONSEJOS CLAVE PARA OBTENER LA NOTA MÁXIMA (7.0)

1. **Seguridad y Terminología Técnica:** Usa conceptos como *"Single Page Application"*, *"desacoplamiento"*, *"props unidireccionales"*, *"estado inmutable"*, *"persistencia en LocalStorage"* y *"pruebas BDD con Jasmine y Karma"*.
2. **Demostración en Vivo:**
   - Para la tienda: muestra el catálogo, busca "hamburguesa", añade 2 combos al carrito, abre el checkout (destaca que los datos se autocompletan automáticamente si estás logueado), simula el pago exitoso (muestra la boleta #20240705 de la Figura 7) y luego simula el pago con error (Figura 8 con botón verde de reintento).
   - Para el admin: inicia sesión con `admin@condorfood.cl` / `admin`, muestra los KPIs (Figura 9), ve a Órdenes -> "Mostrar Boleta", ve a Productos -> "Stock Crítico" y reabastece un producto, y muestra el Historial de Compras de un usuario.
   - Para el testing: abre la terminal y ejecuta `npm test`, o abre en el navegador `SpecRunner.html` para mostrar los 15 tests en verde.
3. **Distribución del Equipo:** Todos los integrantes del grupo deben dominar estas 4 respuestas, ya que las preguntas del docente son individuales y determinan el 60% de la nota final.

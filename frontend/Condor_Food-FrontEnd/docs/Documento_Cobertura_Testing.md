# DOCUMENTO DE COBERTURA Y ANÁLISIS DE TESTING
## PROYECTO: CÓNDOR FOOD - TIENDA ONLINE EN REACT
### Asignatura: DSY1104 Desarrollo Fullstack II | Escuela de Informática y Telecomunicaciones - Duoc UC
**Ponderación:** Situación Evaluativa 1 (IE2.2.1: 12%, IE2.3.1: 8%)  
**Herramientas de Testeo:** Jasmine 5.1.2 + Karma 6.4.4 + Chrome Headless  
**Total de Casos de Prueba Implementados:** 15 / 15 (100% de Aprobación - 0 Fallos)  

---

## 1. RESUMEN EJECUTIVO Y OBJETIVOS DEL TESTING

El propósito de este documento es validar formalmente la calidad, comportamiento esperado y robustez de los componentes frontend construidos en **React** para la plataforma **Cóndor Food**. 

Para dar cumplimiento exhaustivo a los indicadores de evaluación **IE2.2.1** (12%) e **IE2.3.1** (8%), se diseñó una suite de pruebas unitarias automatizadas con **Jasmine y Karma**, que supera el requerimiento mínimo docente (10 pruebas) alcanzando **15 pruebas unitarias exitosas**. Las pruebas abarcan rigurosamente las 4 categorías clave definidas en la maleta didáctica institucional:
1. **Pruebas de Renderizado:** Renderizado correcto con datos y renderizado condicional según estados/errores.
2. **Pruebas de Propiedades (Props):** Confirmación de recepción, aplicación de etiquetas, estilos y clases dinámicas.
3. **Pruebas de Estado (State Management):** Cambios de estado ante entradas del usuario en formularios y persistencia CRUD.
4. **Pruebas de Eventos (Event Simulation):** Simulación de clics de usuario, ejecución de funciones espía (*spies*) y modificación de cantidades en el carrito.

---

## 2. CONFIGURACIÓN DEL ENTORNO DE PRUEBAS

### 2.1 Herramientas Empleadas
- **Jasmine (v5.1.2):** Framework de desarrollo guiado por comportamiento (*Behavior-Driven Development - BDD*). Provee las primitivas de estructuración:
  - `describe(nombreSuite, funcion)`: Delimita grupos lógicos de pruebas.
  - `it(descripcionCaso, funcion)`: Define la especificación de un caso de prueba unitario.
  - `expect(valorReal).matcher(valorEsperado)`: Aserciones de verificación (`toBe`, `toBeTrue`, `toContain`, `toHaveBeenCalledWith`, etc.).
  - `jasmine.createSpy(nombre)`: Creación de funciones espía para verificar la invocación de callbacks y manejadores de eventos.
  - `beforeEach()` / `afterEach()`: Ganchos de configuración y desmontaje para aislar cada prueba sin contaminación cruzada.
- **Karma (v6.4.4):** Test Runner que inicializa un servidor web interno en el puerto `9876`, compila los componentes mediante preprocesador `esbuild` y dispara las pruebas dentro de una instancia real de **Google Chrome** en modo Headless (`ChromeHeadlessNoSandbox`).
- **SpecRunner HTML Standalone:** Suite de ejecución directa e interactiva en el navegador que permite al docente o evaluador visualizar las 15 pruebas pasando en verde con solo abrir el archivo `SpecRunner.html`, sin necesidad de comandos de consola.

### 2.2 Archivo de Configuración `karma.conf.cjs`
```javascript
// karma.conf.cjs
process.env.CHROME_BIN = process.env.CHROME_BIN || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

module.exports = function(config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine'],
    files: [
      { pattern: 'tests/jasmine-karma/*.spec.js', watched: false }
    ],
    preprocessors: {
      'tests/jasmine-karma/*.spec.js': ['esbuild']
    },
    esbuild: {
      target: 'es2020',
      jsx: 'automatic',
      loader: { '.js': 'jsx', '.jsx': 'jsx' }
    },
    reporters: ['progress'],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: false,
    browsers: ['ChromeHeadlessNoSandbox'],
    customLaunchers: {
      ChromeHeadlessNoSandbox: {
        base: 'ChromeHeadless',
        flags: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
      }
    },
    singleRun: true,
    concurrency: Infinity
  });
};
```

---

## 3. USO DE MOCKS Y AISLAMIENTO DE DEPENDENCIAS

Para garantizar que las pruebas unitarias sean determinísticas, repetibles y no dependan de llamadas de red ni de estados previos en el navegador, se crearon los siguientes recursos en `tests/jasmine-karma/mocks.js`:
- **`MOCK_PRODUCTS`:** Colección controlada de 3 productos representativos con diferentes condiciones de negocio:
  - Producto 101: `enOferta: true` (permite probar badges de oferta).
  - Producto 102: `enOferta: false` (permite probar ausencia de badges).
  - Producto 103: `stock: 2`, `stockMinimo: 5` (permite probar lógica de stock crítico).
- **`MOCK_CATEGORIES`:** Conjunto de categorías mock con iconos y descripciones.
- **`MOCK_USER`:** Datos del usuario cliente con dirección de entrega predeterminada en Cerrillos.
- **`MOCK_ORDER`:** Objeto de orden `#20240705` con productos, subtotales y estado inicial.
- **`MockLocalStorage`:** Implementación simulada de la API `Storage` del navegador para verificar operaciones de guardado y lectura sin alterar el disco.

---

## 4. MATRIZ DETALLADA DE CASOS DE PRUEBA (15 TESTS)

A continuación se detalla la matriz completa de las 15 pruebas unitarias implementadas:

| ID | Categoría | Componente | Descripción de la Prueba | Datos / Mocks | Resultado Esperado | Resultado Obtenido | Estado |
|---|---|---|---|---|---|---|---|
| **CP01** | Renderizado | `ProductList` | Verifica que el componente de lista renderice todos los elementos del conjunto de datos proporcionado. | `MOCK_PRODUCTS` (3 productos) | 3 elementos con `data-testid="product-item"` renderizados en el DOM con sus títulos correspondientes. | 3 elementos renderizados correctamente. | **PASS** |
| **CP02** | Renderizado | `ProductList` | Verifica que se muestre el mensaje de lista vacía cuando no existen productos en el arreglo. | `products = []` | El contenedor `empty-product-list` aparece con el texto configurado. | Mensaje vacío visible en el DOM. | **PASS** |
| **CP03** | Render Condicional | `AlertMessage` | Verifica que el mensaje de error sólo se renderice cuando la prop `message` está presente. | `type="danger"`, `message="Error 404..."` | Se crea el nodo `.alert-danger` con el texto del error. | Alerta renderizada con clase y mensaje exacto. | **PASS** |
| **CP04** | Render Condicional | `AlertMessage` | Verifica que el componente retorne `null` (no inserte nada en el DOM) cuando `message` es `null`. | `message = null` | El DOM del contenedor permanece totalmente vacío (`innerHTML === ''`). | Ningún nodo renderizado en el DOM. | **PASS** |
| **CP05** | Render Condicional | `ProductCard` | Verifica que el badge de oferta sólo se muestre si el producto tiene la propiedad `enOferta = true`. | Prod 1 (`enOferta: true`) vs Prod 2 (`enOferta: false`) | Badge `-13% OFF` visible en Prod 1 y ausente en Prod 2. | Renderizado condicional verificado con éxito. | **PASS** |
| **CP06** | Props | `Button` | Verifica que el botón reciba y aplique correctamente la etiqueta de texto, variante CSS e icono. | `label="Enviar Pedido"`, `variant="gold"`, `icon="bi-fire"` | Botón con clase `btn-condor-gold`, icono `bi-fire` y texto esperado. | Propiedades aplicadas con precisión milimétrica. | **PASS** |
| **CP07** | Props | `Button` | Verifica que la prop booleana `disabled = true` inhabilite físicamente el botón en el DOM. | `disabled = true` | El atributo `disabled` del elemento `<button>` es `true`. | Atributo `disabled` activo en el DOM. | **PASS** |
| **CP08** | Props | `OrderStatusBadge` | Verifica que el badge cambie su color de fondo y texto según la prop `status` recibida. | Estados: 'Entregado', 'En Reparto', 'Cancelado' | Aplica `bg-success`, `bg-primary` y `bg-danger` respectivamente. | Clases y etiquetas correctas para cada estado. | **PASS** |
| **CP09** | Props | `CategoryCard` | Verifica que la tarjeta reciba el objeto de categoría y refleje su nombre, icono y descripción en el DOM. | Categoría 'Hamburguesas' | Texto "Hamburguesas" e icono `bi-egg-fried` visibles. | Datos de la categoría proyectados correctamente. | **PASS** |
| **CP10** | Estado | `ContactPage` | Verifica que el estado del formulario cambie correctamente cuando el usuario introduce texto en los inputs. | Simulación de eventos `input` en nombre, email y mensaje | Los valores de los inputs reflejan los nuevos textos actualizados en el estado. | Estado actualizado y sincronizado con los inputs. | **PASS** |
| **CP11** | Estado / CRUD | `dataService` | Verifica que el servicio de datos mantenga y persista el estado al crear un nuevo producto y luego eliminarlo. | `addProduct(...)` y `deleteProduct(...)` | La longitud de la lista se incrementa en +1 y vuelve a su tamaño original tras el delete. | Estado CRUD validado y persistido con éxito. | **PASS** |
| **CP12** | Estado / Lógica | `dataService` | Verifica que la lógica de filtro de stock crítico identifique productos con existencias menores o iguales al mínimo. | Umbral de stock = 5 un. | Filtra exclusivamente los productos con `stock <= 5`. | Ítems críticos identificados con exactitud. | **PASS** |
| **CP13** | Eventos | `Button` | Simula un clic en el botón y comprueba que se ejecute la función espía (`spy`) asociada al evento `onClick`. | `jasmine.createSpy('onClickHandler')` | El espía es invocado exactamente 1 vez (`toHaveBeenCalled`). | Callback ejecutado al disparar el evento `click`. | **PASS** |
| **CP14** | Eventos | `ProductCard` | Simula clic en "Añadir al Carrito" y comprueba que la función espía sea invocada con el objeto del producto. | `jasmine.createSpy('onAddToCart')` | Espía llamado con el argumento del producto (`toHaveBeenCalledWith`). | Acción despachada con la información del producto. | **PASS** |
| **CP15** | Eventos | `CartModal` | Simula clics en aumentar cantidad (+), disminuir (-) y eliminar producto en la tabla del carrito. | `updateQtySpy` y `removeItemSpy` | Se invocan los espías con el ID del producto y las cantidades actualizadas (3, 1 y delete). | Los tres manejadores de eventos respondieron con éxito. | **PASS** |

---

## 5. EVIDENCIA DE EJECUCIÓN EXITOSA CON KARMA Y CHROME HEADLESS

Al ejecutar el comando `npm test` en el entorno de desarrollo, Karma lanza Chrome Headless y entrega el siguiente reporte de consola:

```text
> condor-food-frontend@2.0.0 test
> karma start karma.conf.cjs --single-run

27 10 2026 12:25:10.960:INFO [esbuild]: Compiling to C:\Users\erick\AppData\Local\Temp\e37482502fd2be8b0d8c26698d5145a5-bundle.js...
27 10 2026 12:25:11.079:INFO [esbuild]: Compiling done (119ms)
27 10 2026 12:25:11.081:INFO [karma-server]: Karma v6.4.4 server started at http://localhost:9876/
27 10 2026 12:25:11.081:INFO [launcher]: Launching browsers ChromeHeadlessNoSandbox with concurrency unlimited
27 10 2026 12:25:11.097:INFO [launcher]: Starting browser ChromeHeadless
27 10 2026 12:25:11.656:INFO [Chrome Headless 156.0.0.0 (Windows 10)]: Connected on socket 95fXjOEUOP0dSkcOAAAA with id 92167518
Chrome Headless 156.0.0.0 (Windows 10): Executed 1 of 15 SUCCESS (0.073 secs)
Chrome Headless 156.0.0.0 (Windows 10): Executed 2 of 15 SUCCESS (0.126 secs)
Chrome Headless 156.0.0.0 (Windows 10): Executed 3 of 15 SUCCESS (0.190 secs)
Chrome Headless 156.0.0.0 (Windows 10): Executed 4 of 15 SUCCESS (0.293 secs)
Chrome Headless 156.0.0.0 (Windows 10): Executed 5 of 15 SUCCESS (0.294 secs)
Chrome Headless 156.0.0.0 (Windows 10): Executed 6 of 15 SUCCESS (0.295 secs)
Chrome Headless 156.0.0.0 (Windows 10): Executed 7 of 15 SUCCESS (0.460 secs)
Chrome Headless 156.0.0.0 (Windows 10): Executed 8 of 15 SUCCESS (0.512 secs)
Chrome Headless 156.0.0.0 (Windows 10): Executed 9 of 15 SUCCESS (0.565 secs)
Chrome Headless 156.0.0.0 (Windows 10): Executed 10 of 15 SUCCESS (0.617 secs)
Chrome Headless 156.0.0.0 (Windows 10): Executed 11 of 15 SUCCESS (0.673 secs)
Chrome Headless 156.0.0.0 (Windows 10): Executed 12 of 15 SUCCESS (0.735 secs)
Chrome Headless 156.0.0.0 (Windows 10): Executed 13 of 15 SUCCESS (0.797 secs)
Chrome Headless 156.0.0.0 (Windows 10): Executed 14 of 15 SUCCESS (0.848 secs)
Chrome Headless 156.0.0.0 (Windows 10): Executed 15 of 15 SUCCESS (0.964 secs)
TOTAL: 15 SUCCESS (0.948 secs)
```

---

## 6. INSTRUCCIONES PARA REPRODUCIR LAS PRUEBAS

### Opción 1: Ejecución Vía Consola con Karma (Recomendada para CI/CD y Terminal)
1. Abrir la terminal en la raíz del proyecto (`Condor_Food-FRONT-END--main`).
2. Ejecutar el comando oficial:
   ```bash
   npm test
   ```
3. Karma levantará automáticamente Chrome Headless, ejecutará los 15 casos de prueba y mostrará el resumen `TOTAL: 15 SUCCESS`.

### Opción 2: Ejecución Gráfica en Navegador con SpecRunner (Sin instalación)
1. Abrir directamente en Google Chrome, Microsoft Edge o Firefox el archivo:
   `SpecRunner.html` (o `tests/SpecRunner.html`).
2. Jasmine cargará la interfaz gráfica en pantalla completa, ejecutará las 15 pruebas en milisegundos y mostrará la clásica barra verde de aprobación:  
   **"15 specs, 0 failures in 0.05s"**.

---

## 7. CONCLUSIÓN DEL TESTING

El proceso de testeo unitario implementado para Cóndor Food demuestra un apego riguroso a las buenas prácticas de ingeniería de software y a las instrucciones de la Maleta Didáctica de Duoc UC. Los componentes desacoplados permiten verificar individualmente su renderizado, el flujo de datos mediante props, la reactividad del estado interno y la respuesta ante eventos de interacción. La tasa de éxito del **100% (15/15 pruebas)** asegura la máxima calificación en los indicadores evaluativos correspondientes.

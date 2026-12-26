# Bio Clean Green

Catálogo en español para armar una lista y solicitar una cotización por WhatsApp. La aplicación usa React, Vite, TypeScript y CSS Modules. No hay cuentas, precios, pagos ni servidor de pedidos.

## Desarrollo local

Usa Node.js 24 y npm. Desde la raíz del proyecto ejecuta `npm ci` y luego `npm run dev`. Las imágenes ya están preparadas. No necesitas Python ni volver a procesar el PDF para desarrollar o publicar.

| Comando | Resultado | 
| --- | --- |
| `npm run build` | Comprueba los tipos y genera el sitio estático en `dist/` |
| `npm run preview` | Sirve el último build local |
| `npm test` | Valida el catálogo, la búsqueda, el carrito y la solicitud |
| `npm run test:e2e` | Genera el build y prueba las vistas de escritorio y celular en Chrome. Las solicitudes a wa.me se interceptan localmente |
| `npm run catalog:export` | Regenera `catalogo-revision.csv` para revisión en una hoja de cálculo |

Las pruebas de navegador usan Chrome instalado. También puedes instalar Chromium con `npx playwright install chromium` y ejecutar `PW_CHANNEL=chromium npm run test:e2e`.

## Publicación

Compila con `npm run build` y publica solo `dist/`. Se incluyen reglas para Netlify y Vercel. En otros servidores configura una redirección interna a `/index.html` para las rutas que no correspondan a archivos. Verifica la recarga directa en `/producto/69-1` y `/catalogo?departamento=papel`.

Antes de publicar, confirma con Bio Clean el número de WhatsApp de la portada, el domicilio, las unidades de venta y el texto de `/privacidad`. Para cambiar el número, define `VITE_WHATSAPP_NUMBER=529871031919` con el código de país en el entorno de compilación o en `.env.local` y vuelve a compilar. El número es público.

El navegador guarda en localStorage únicamente identificadores de productos y variantes y sus cantidades. Al pulsar “Recibir cotización” se prepara el mensaje mediante un enlace de WhatsApp que contiene los datos de contacto. Si el enlace supera 1,900 caracteres o el navegador bloquea la ventana, se ofrece copiar el mensaje. El cliente debe pulsar Enviar. El personal prepara la cotización y contesta por correo y WhatsApp de forma manual. El sitio no puede comprobar la entrega ni vacía la lista al abrir el chat.

## Mantener el catálogo

Edita `src/data/catalog.ts` y los archivos WebP en `public/images/products/`. Usa las funciones de productos y presentaciones existentes. Cada ID empieza con la página física del PDF y debe permanecer estable para conservar enlaces y listas. La columna “Página del PDF” del CSV cuenta la portada como 1. El CSV es una exportación para revisión, los cambios se aplican en TypeScript. Tras editar, regenera el CSV, ejecuta las pruebas y vuelve a compilar.

Los productos provienen de 91 folios del PDF y se agrupan en 12 departamentos. Los tamaños de un mismo artículo pueden compartir ficha y foto. La portada, los anuncios de distribuciones, los logos y las fotos de dispensadores de referencia junto a consumibles no se cuentan como productos independientes.

### Unidades de venta

Las unidades confirmadas por Bio Clean están en `saleUnits`, en `src/data/catalog.ts`. Cada regla asigna una sola unidad (Pieza, Caja, Paca, Par o Kilogramo) por clave, por ID de producto o por departamento, en ese orden de prioridad. Para cambiar cómo se vende un producto, edita o agrega su regla.

Lo que no tiene regla ofrece Pieza y Caja. En ese caso, Pieza corresponde a la unidad individual del catálogo, que puede ser un paquete o rollo, y Caja incluye las pacas y los fardos. Solo se indica la cantidad por caja cuando se conoce.

### Marcas

Los logos de la sección de marcas y sus enlaces están en `src/data/brands.ts`. Cada uno abre el catálogo o sitio oficial del fabricante.

### Datos pendientes de confirmación comercial

- La bolsa doméstica en rollo de 50 × 60 cm no aparece en el PDF. Falta confirmar cuántas bolsas trae cada rollo.
- La página 21 repite SE24401 en dos productos y ambos se ofrecen solo por caja. La 61 usa KLERAT junto a otra presentación. Se conserva el nombre descriptivo en la solicitud para distinguirlos.
- Verifica las claves impresas en las imágenes de las páginas 24–26, 42 y 75, la clave repetida 55937 en la 79 y la clave de tres pulgadas 1449 de la 86. Se usaron las medidas visibles en la página 75 en lugar del texto de empaque superpuesto del PDF.
- Las presentaciones de 1, 5, 10 y 20 L se aplican a la línea propia según la página 93. Verifica excepciones, fotos compartidas y nombres abreviados de los productos de esa línea.

### Imágenes

Si se necesita repetir la extracción con el mismo PDF, instala PyMuPDF en un entorno virtual (`python3 -m pip install pymupdf==2.3`) y ejecuta `python3 scripts/photos.py` y `node scripts/assets.mjs` desde la raíz. Las coordenadas están ajustadas a la edición 2027. Una edición nueva requiere revisar las páginas y asociaciones. El logo procede del JPEG original. Las ilustraciones de departamentos y la portada web son imágenes promocionales generadas con ImageGen. Los prompts se conservan en [scripts/artwork.md](scripts/artwork.md).

# Faboo Store

Tienda de Faboo Store, basada en la tienda de Daily Essentials HN, con la marca, los colores y los precios de Faboo.

- **Verla en local:** `node serve.js` y abrir http://localhost:5577/
- **Saltar la intro (para revisar):** http://localhost:5577/?preview
- **Precios y productos:** `catalogo.js` (lista `BASE`)
- **Número de WhatsApp:** `app.js` (`WA_NUMBER`) y los enlaces `wa.me` en `index.html`
- **Costo de envío:** `app.js` (`SHIP`): Tegucigalpa L 90, resto del país L 150 (los mismos de Daily). Si cambian, actualizar también las tarjetas de la sección Envíos y el selector del carrito en `index.html`.
- **Colores e intro animada:** `faboo.css`

Panel de administración: `admin.html` (usuario `Faboo`). Guarda en el proyecto de Supabase `faboo-store` (url y clave pública en `SB` dentro de `catalogo.js`); la tienda lee de ahí al abrir o recargar.
- Productos: precios, fotos, agotado, ocultar, nuevos productos.
- Preventa y promo: la mitad izquierda de la portada (preventa con contador de envío gratis, por defecto 5 minutos por visita) y la derecha (promo de la semana / Black Friday, con fecha de fin opcional). El precio de preventa o promo se aplica en toda la tienda, el carrito y el mensaje de WhatsApp.

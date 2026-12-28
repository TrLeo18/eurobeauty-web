# EuroBeauty — Catálogo Web (Fase 1)

Página web catálogo minimalista para **EuroBeauty** (*"Productos Europeos para ti"*, Lima - Perú), construida con **React + Vite + Tailwind CSS + TypeScript**, conectada en vivo a **Google Sheets** y con pedidos directos por **WhatsApp (`+51 946 754 507`)**.

## Cómo administrar el catálogo desde Google Sheets (sin tocar código)

El catálogo está conectado a la hoja **EuroBeauty — Catálogo Web 2027**:
- **Cambiar un precio:** edita el número en la columna `Precio`.
- **Marcar disponible o agotado:** elige `SI` o `NO` en el menú desplegable de la columna `Disponible` (si pones `NO`, el producto pasa automáticamente a *"Solo sobre pedido"* y cambia el mensaje de WhatsApp).
- **Ocultar o eliminar un producto:** cambia `Activo` a `NO` (o elimina la fila).
- **Agregar un producto nuevo:** añade una fila nueva al final. Si subes la foto a Google Drive (compartida para lectura), puedes pegar el enlace de Drive en la columna `Imagen` y la web la mostrará automáticamente.

> **Importante (un solo paso en Google Sheets):** Para que la web pública pueda leer la hoja en vivo, abre el Google Sheet y haz clic en **Compartir → Acceso general → Cualquier persona con el enlace (Lector)** (o **Archivo → Compartir → Publicar en la web**). Mientras no esté habilitado, la web usa automáticamente el respaldo local de los 26 productos.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:5173/`.

## Despliegue gratuito (Cloudflare Pages o Vercel)

1. Conecta este repositorio de GitHub en **Cloudflare Pages** o **Vercel**.
2. Configuración de compilación:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
3. Cada `git push` actualizará la web automáticamente.

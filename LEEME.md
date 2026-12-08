# Bitácora Actividades — app para Android (PWA)

## Qué hay en esta carpeta
- `index.html` — la app (misma que en Claude, pero guarda los datos en tu teléfono)
- `manifest.webmanifest` — nombre, ícono y colores de la app
- `sw.js` — permite que abra sin internet
- `icon-*.png`, `apple-touch-icon.png` — íconos

Sube **todos** los archivos juntos, sin carpetas intermedias.

## 1. Publicarla gratis en GitHub Pages (una sola vez)
1. Entra a github.com y crea una cuenta, o inicia sesión.
2. Botón **New repository** → nombre: `bitacora` → **Public** → **Create repository**.
3. En el repositorio nuevo: **Add file → Upload files** → arrastra todos los archivos de esta carpeta → **Commit changes**.
4. Ve a **Settings → Pages**. En *Branch* elige `main` y carpeta `/ (root)` → **Save**.
5. Espera 1–2 minutos. Tu app queda en: `https://TU-USUARIO.github.io/bitacora/`

## 2. Instalarla en el Android
1. Abre ese enlace en **Chrome** en el teléfono.
2. Menú ⋮ → **Instalar app** (o **Agregar a pantalla principal**).
3. Listo: queda el ícono "Bitácora" y abre a pantalla completa, también sin internet.

## Tus datos
- Se guardan **solo en ese teléfono**. Ya trae tu registro del 13 de noviembre (Casa Cuatro).
- En **Resumen → Respaldo** puedes exportar un archivo `.json` de respaldo e importarlo después (en otro teléfono o si borras los datos de Chrome).
- Desinstalar la app o borrar los datos del sitio en Chrome **borra tus registros**. Exporta un respaldo antes.
- **Copiar tabla** y **Descargar CSV** funcionan igual que antes. En Android, el CSV abre el menú de compartir: puedes mandarlo a Drive, WhatsApp, correo, etc.

## Si cambias algo después
Edita `index.html`, súbelo de nuevo a GitHub y en `sw.js` cambia `bitacora-v1` por `bitacora-v2`. Así el teléfono toma la versión nueva (a veces hay que cerrar y abrir la app dos veces).

## Nota de privacidad
Un repositorio público en GitHub deja ver el código de la app, pero **no** tus registros: esos nunca salen del teléfono.

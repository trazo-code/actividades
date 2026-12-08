# Bitácora Actividades — app para Android (PWA)

App: **https://trazo-code.github.io/actividades/**

## Archivos
- `index.html` — la app completa
- `manifest.webmanifest` — nombre, ícono y colores de la app
- `sw.js` — permite que abra sin internet
- `icon-*.png`, `apple-touch-icon.png` — íconos
- `CAMBIOS.md` — qué cambió en cada versión
- `CLAUDE.md` — reglas para que Claude haga cambios sin perder tus datos

## Instalarla en el Android
1. Abre el enlace en **Chrome** en el teléfono.
2. Menú ⋮ → **Instalar app** (o **Agregar a pantalla principal**).
3. Queda el ícono "Bitácora" y abre a pantalla completa, también sin internet.

## Tus datos
- Se guardan **solo en ese teléfono**.
- En **Resumen → Respaldo** puedes exportar un archivo `.json` e importarlo después (en otro teléfono o si borras los datos de Chrome). El respaldo incluye tu perfil.
- Desinstalar la app o borrar los datos del sitio en Chrome **borra tus registros**. Exporta un respaldo antes.
- No cambies el nombre del repositorio ni del usuario de GitHub: los datos están ligados a la dirección de la app.

## Versiones
La versión instalada aparece al final de **Resumen** (ej. `v1.1.0`). Formato **MAYOR.MENOR.CORRECCIÓN**:
- **Corrección** (1.1.**1**): arreglos.
- **Menor** (1.**2**.0): funciones nuevas.
- **Mayor** (**2**.0.0): rediseño o cambio en cómo se guardan los datos.

El detalle de cada versión está en `CAMBIOS.md`.

## Actualizar
Las actualizaciones se suben a la rama `main` y GitHub Pages publica sola en 1–2 minutos. En el teléfono, cierra y vuelve a abrir la app (a veces dos veces) para que tome la versión nueva.

## Privacidad
El repositorio es público: se ve el código de la app, pero **no** tus registros; esos nunca salen del teléfono.

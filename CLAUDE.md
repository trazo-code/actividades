# Bitácora Actividades — reglas del repositorio

App personal (PWA) de Uriel para registrar jornadas y pasarlas a su tabla TM_ACTIVIDADES. Se publica en GitHub Pages desde `main` (raíz): https://trazo-code.github.io/actividades/

## Archivos
- `index.html` — toda la app (HTML, CSS y JS en un solo archivo).
- `sw.js` — service worker (funciona sin internet).
- `manifest.webmanifest`, íconos `.png`.
- `CAMBIOS.md` — registro de cambios por versión.

## Reglas al hacer cambios
1. **Nunca cambiar la clave de almacenamiento** `LS = 'bitacora-actividades:v1'` en `index.html`; ahí viven los registros del usuario en su teléfono. Si algún cambio requiere otro formato de datos, migrar los datos existentes dentro de la misma clave (eso es versión MAYOR).
2. **Versionado semántico** MAYOR.MENOR.CORRECCIÓN. En cada cambio actualizar en conjunto:
   - `APP_VERSION` en `index.html`
   - `VERSION = 'bitacora-X.Y.Z'` en `sw.js`
   - una entrada nueva arriba en `CAMBIOS.md` (fecha, Agregado / Cambiado / Corregido)
3. Mensaje de commit: `vX.Y.Z · descripción breve en español`.
4. Interfaz en español (México). Mantener el estilo oscuro tipo Factory, una columna para teléfono, pestañas Capturar / Calendario / Resumen (módulo "Registro de actividades").
5. Formato de la tabla TM_ACTIVIDADES: horas en 12 h (AM/PM), minutos solo 00 o 30, horas totales en decimal (6:30 = 6.5). Si `fin` ≤ `ini`, la jornada termina al día siguiente (+1): se guarda en el día de inicio y `dur()` suma 24 h.
6. No agregar dependencias externas ni servidores: todo debe seguir funcionando sin internet.
7. **Colores solo por tokens**: nunca escribir colores sueltos en componentes; usar `--canvas`, `--lift`, `--ash`, `--graphite`, `--granite`, `--stone`, `--bone` (texto), `--acc` (acento), `--warn` (avisos) y `--f-*` (ficha). Cada token tiene valor para modo oscuro y claro. Todo texto debe tener contraste ≥ 4.5:1 en ambos modos.
8. **Tema**: se guarda en `localStorage['bitacora-actividades:tema']` (aparte de los registros) y se aplica con `data-modo`, `data-acento` y `data-ficha` en `<html>` mediante el script del `<head>` (evita el parpadeo). El naranja (`--warn`) nunca es un acento elegible.
9. **Secciones**: cada bloque de una pantalla lleva encabezado `.sec` (número de 2 dígitos, título en mayúsculas mono y línea fina `.rule`), con 44px antes y 16px después. Dentro de una sección, los subgrupos se separan con `hr.subrule` (línea punteada). No usar tarjetas con sombra para agrupar.

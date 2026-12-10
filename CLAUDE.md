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
5. Horas: los registros guardan `ini`/`fin` como "HH:MM" con el minuto exacto (en memoria, `T.e`/`T.s` en minutos del día). Las preferencias de Ajustes › Horas viven en `localStorage['bitacora-actividades:horas']` (objeto `HS`): captura (reloj/ruedas), paso (30/15/10/5), hora (12/24), app y exp (decimal/h:mm) y semana (1 lunes, 0 domingo). Usar siempre `hora()` para mostrar horas y `durApp()`/`durExp()` para duraciones; nunca formatear a mano. Valores de inicio = formato de TM_ACTIVIDADES (12 h, cada 30 min, decimal: 6:30 = 6.5). Si `fin` ≤ `ini`, la jornada termina al día siguiente (+1): se guarda en el día de inicio y `dur()` suma 24 h.
6. No agregar dependencias externas ni servidores: todo debe seguir funcionando sin internet.
7. **Colores solo por tokens**: nunca escribir colores sueltos en componentes; usar `--canvas`, `--lift`, `--ash`, `--graphite`, `--granite`, `--stone`, `--bone` (texto), `--acc` (acento), `--warn` (avisos) y `--f-*` (ficha). Cada token tiene valor para modo oscuro y claro. Todo texto debe tener contraste ≥ 4.5:1 en ambos modos.
8. **Ajustes**: el círculo del perfil abre `#ajSheet` (Perfil, Tema, Horas, Información); cada hoja hija lleva el botón `data-back`. Al cambiar de versión, revisar `APP_FECHA` y `APP_IA` (versión de Claude con que se hizo). **Tema**: se guarda en `localStorage['bitacora-actividades:tema']` (aparte de los registros) y se aplica con `data-modo`, `data-acento` y `data-ficha` en `<html>` mediante el script del `<head>` (evita el parpadeo). El naranja (`--warn`) nunca es un acento elegible.
9. **Secciones**: cada bloque de una pantalla lleva encabezado `.sec` (número de 2 dígitos, título en mayúsculas mono y línea fina `.rule`), con 44px antes y 16px después. Dentro de una sección, los subgrupos se separan con `hr.subrule` (línea punteada). No usar tarjetas con sombra para agrupar.
10. **Módulo Bitácora de obra**: datos en `localStorage['bitacora-actividades:obra:v1']` (objeto `OB`: obras, partes por clave `obraId|AAAA-MM-DD`, plantillas, opciones del reporte) y fotos/logos comprimidos en IndexedDB `bitacora-fotos` (store `f`). El módulo activo vive en `bitacora-actividades:modulo` (`horas`/`obra`). Cada obra, parte, foto y plantilla lleva `id` y `mod` (fecha de cambio) para la futura sincronización en la nube; no quitarlos. El respaldo (`#bkOut`/`#bkIn`) debe incluir siempre `obra` con sus fotos. Desde 1.15.0: cada obra tiene `memb` (estilo tabla/franja, color bn|marino|grafito|terracota|grises|propio, `propio` con 5 colores, `el` con elementos) y `planos` [{id,nombre,img,w,h}]; cada parte tiene `hojas` [{id,titulo,partida,concepto,fotos:[ids],plano:{id,marcas:[{x,y,w,h,t,c}]}|null,lado}]. Una foto solo puede estar en una hoja. `planear()` arma la lista de hojas que usan la vista previa y el PDF. Los colores del membrete son datos del usuario (se pasan como variables `--mb --mbt --mf --mft --ml` a `#rep`). Los ejemplos y textos de muestra nunca deben mencionar obras o trabajos reales. Desde 1.17.0: cada persona del catálogo tiene `tipo` (`cuadrilla` pasa lista, `visita` no); `activos()` solo devuelve cuadrilla y `visitantes()` las visitas. Los puestos y sus abreviaciones están en `PUESTOS.obra`; usar `puestoTxt(o,oficio)` (respeta `o.abrev`).

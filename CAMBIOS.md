# Registro de cambios — Bitácora Actividades

Versiones con el formato **MAYOR.MENOR.CORRECCIÓN**:
- **CORRECCIÓN** (1.0.**1**): arreglos de errores, textos o colores.
- **MENOR** (1.**1**.0): funciones nuevas que no cambian cómo se guardan los datos.
- **MAYOR** (**2**.0.0): rediseño completo o cambio en cómo se guardan los datos.

## [1.1.0] — 2026-12-08
### Agregado
- Selector de módulo en el encabezado (por ahora solo **Horario**; ahí aparecerán los módulos nuevos).
- Perfil opcional desde el círculo del encabezado: nombre y título (Sin título, Arq., Ing. u otro personalizado).
- Número de versión visible al final de **Resumen**.
- El perfil se incluye en el respaldo y se recupera al importarlo.
- Este registro de cambios.

### Cambiado
- El encabezado ahora coincide con el diseño aprobado (navegación "A" y perfil, bocetos v10–v11).
- Quien ya tenía la app instalada recibe el perfil guardado en la versión de Claude ("Uriel").

## [1.0.0] — 2026-11-13
### Agregado
- Primera versión instalable en Android (PWA) publicada en GitHub Pages.
- Captura de jornada con regla horaria, lugar (Obra / Oficina / Casa), proyecto y actividades por renglón con conceptos comunes.
- Ficha "Así quedará en tu tabla", Registro mensual con edición y borrado, y Resumen con horas por día y por proyecto.
- Copiar tabla y Descargar CSV para TM_ACTIVIDADES.
- Respaldo: exportar e importar registros.
- Funciona sin internet; los datos se guardan solo en el teléfono.

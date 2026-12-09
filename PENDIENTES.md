# Pendientes — Bitácora Actividades

Ideas aprobadas o propuestas que quedaron en espera. Al retomar una, pasarla a una versión y a `CAMBIOS.md`.

## En espera (Uriel pidió dejarlo pendiente)
- **Nombre de marca o empresa** en el encabezado: el texto chico "BITÁCORA ACTIVIDADES" arriba del nombre del módulo solo es la etiqueta de la app (no hace nada). Ahí irá el nombre de la marca o empresa cuando se defina.

## En boceto: módulo "Bitácora de obra"
- **v22 (base que le gustó a Uriel):** en el selector de módulos; pestañas Parte · Material · Reporte. Parte del día por obra (pase de lista palomeando, actividades, material que llega, notas y visitas, fotos). Llegada de material (catálogo, cantidad y unidad, proveedor, remisión, foto, existencia antes → después). Material: existencias calculadas (llegadas − usos) con aviso naranja bajo el mínimo. Configurar obra: membrete (responsable, propietario, ubicación, inicio, logo), secciones activables y catálogos.
- **v23 (agrega, sobre v22):** pestañas Parte · Notas · Material · Reporte. Fotos del día con descripción general, ubicación (eje/tramo/nivel) y detalle técnico, como su bitácora en Excel. Notas de bitácora opcionales, numeradas y fechadas como la bitácora oficial (Reglamento LOPSRM art. 123): tipo, ubicación, "responde a", requiere respuesta, estado (por atender/cerrada/anulada); firmada ya no se edita, se anula y se hace otra. Reporte mensual PDF carta con membrete en cada hoja, número de bitácora consecutivo, encabezado por día (cuadrilla, visitas, notas) y fotos acomodadas (2/4/6 por hoja); opciones de periodo y qué incluir; exportar Excel o fotos.
- **v24 (ajustes pedidos por Uriel):** ubicación con campos separados **Tramo** y **Eje** (más nivel/zona y detalle técnico opcionales; recientes con un toque), también en notas. **Membrete configurable:** logo (subir, mostrar u ocultar), datos generales que pueden quedar vacíos y un "ojo" por dato para mostrar u ocultar; agregar datos propios. **Plantillas de reporte:** "Para el dueño" (días, fotos y actividades; sin personal, notas, visitas ni material), "Completa" y "Mía". **Hoja:** carta de base; oficio, doble carta y A4; vertical u horizontal. **Cuatro propuestas de membrete:** A Tabla clásica, B Franja, C Lateral, D Mínimo; se elige uno por obra.
- **v25 (plantillas con nombre):** sin plantillas con nombre fijo como "Para el dueño". La app trae **2 de base** ("Completa" y "Solo fotos y avance", no se borran) y cada quien **guarda las suyas con el nombre que quiera** (con ideas de nombre). Cada plantilla guarda hoja, orientación, membrete y qué incluye; se usa en una obra o en todas; una puede abrirse por defecto (estrella). Menú por plantilla: usar al abrir, cambiar nombre, duplicar, borrar (con confirmación). Si cambias algo, sale "con cambios" para actualizarla o guardarla como otra. Van en el respaldo.
- **v26 (estilos de hoja):** se usan todas las hojas ya propuestas como **6 estilos** a elegir en una galería (Opciones del reporte › Estilo de hoja; se guarda en la plantilla): A Tabla clásica, B Franja, C Lateral, D Mínimo (v24), E Informe (como el PDF de Registro de actividades, v15: mes grande y resumen en cifras) y F Compacto (encabezado del v23). Todos respetan el logo y los datos elegidos.
- **v27 (membretes pulidos):** los 6 estilos rediseñados en **carta horizontal, que queda como hoja de inicio** (vertical y otros tamaños siguen disponibles). Misma jerarquía en todos (etiqueta chica en mayúsculas arriba, dato abajo); encabezado del día con línea, sin bloques grises; fotos numeradas 01, 02… con tramo y eje, 3 por fila; pie igual (obra · bitácora · mes · hoja X de Y); un solo color de acento; datos vacíos u ocultos no dejan huecos. B · Franja con datos en 2 renglones de 2.
- **Pendiente:** Uriel compartirá los archivos de bitácora que ha usado (Excel) para ajustar el reporte a su formato real. Recordárselo.
- Primero local; preparar datos para la nube (id, fecha de cambio, autor, borrado lógico).

## Lista de ideas por hacer
- **Redondeo por intervalos** (Ajustes › Horas): al más cercano, hacia arriba o hacia abajo, solo en totales y exportación; los registros quedan exactos.
- **App para cualquier persona**: quitar lo propio de Uriel de la interfaz (etiqueta "Pestaña URIEL" en la ficha, nombre de la tabla TM_ACTIVIDADES en textos y PDF, conceptos comunes de obra) o volverlo configurable.
- **"Continuar desde [hora de salida]"**: botón para empezar un registro justo donde terminó la jornada nocturna del día anterior (los avisos de fecha y empalme ya quedaron en v1.9.1).
- **Exportar con formato de la pestaña URIEL**: una fila por día, de lunes a domingo, incluidos días vacíos.
- **Atajos al mantener presionado el ícono** (manifest shortcuts): Capturar hoy, Resumen.
- **Recordatorio de respaldo**: aviso discreto si pasan más de 7 días sin exportar.
- **Reloj**: si el cruce del 12 (AM/PM) llega a confundir, que solo cambie al arrastrar y no al tocar.
- **Estilo**: líneas de puntos tipo ticket en la ficha, esquinas rectas, números de sección en color de acento (por bocetear).

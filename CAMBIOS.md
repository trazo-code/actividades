# Registro de cambios — Bitácora Actividades

Versiones con el formato **MAYOR.MENOR.CORRECCIÓN**:
- **CORRECCIÓN** (1.0.**1**): arreglos de errores, textos o colores.
- **MENOR** (1.**1**.0): funciones nuevas que no cambian cómo se guardan los datos.
- **MAYOR** (**2**.0.0): rediseño completo o cambio en cómo se guardan los datos.

## [1.18.0] — 2026-12-10
### Agregado
- **Imprimir el reporte por partes**: con más de 20 hojas aparece "Imprimir por partes" (Todas, 1–20, 21–40…). Cada parte se guarda como su propio PDF y, al terminar, la app propone las hojas siguientes. La numeración "Hoja X de N" se respeta.
- **Respaldo "Solo cambios"**: lleva únicamente lo nuevo, lo editado y lo **borrado** desde el último respaldo, en un archivo chico. Sirve para pasar el trabajo entre el teléfono y la PC.
- En Resumen › Respaldo: fecha del último respaldo, cuántos cambios hay sin respaldar (en naranja si pasan más de 3 días), cuánto espacio usa la app y si el navegador la protege contra el borrado automático.

### Cambiado
- **Fotos a la medida del reporte**: con 3 o más fotos por hoja se imprime una copia de 1100 px, que se hace una sola vez y se guarda. Pesa cerca de la mitad y usa mucha menos memoria al armar el PDF; impresa se ve igual. Con 2 fotos por hoja se sigue usando la foto completa.
- **Miniaturas** en la lista de fotos del parte, al armar hojas y en los planos: la app ya no carga cada foto completa para mostrar un cuadrito.
- **Importar un respaldo** ahora se queda con lo más reciente según la fecha de cambio. Un respaldo viejo ya no deshace lo que editaste después, ni revive lo que borraste. Ya no vuelve a guardar fotos que ya existen. Avisa si alguna foto no se pudo leer.
- El respaldo completo lleva la hora en el nombre del archivo.

### Corregido
- Al reducir fotos, la memoria de la foto original se suelta enseguida. Antes, al agregar muchas fotos seguidas, se iba acumulando.
- Después de imprimir el reporte de obra se liberan las fotos que se cargaron para el PDF.

## [1.17.0] — 2026-12-09
### Agregado
- **Puestos con abreviación** al agregar una persona: se elige de la lista (Maestro de obra → Mtro., Oficial albañil → Of. alb., Ayudante → Ayte., Arquitecto → Arq., Ingeniero → Ing., Supervisor → Sup., Propietario → Prop., etc.) o se escribe uno propio. Debajo se ve cómo saldrá en el reporte. Es el perfil "Obra"; más adelante se pueden sumar perfiles de otras profesiones.
- **Tipo de persona**: **Cuadrilla** (pasa lista) o **Visita** (dueño, supervisor, Arq., Ing.: no pasa lista).
- **Visitas en un toque**: en Parte › Visitas aparecen las personas de tipo visita como botones; al tocarlas se agregan ("Sup. Nombre"). También hay "+ Nueva visita".
- Obra › Personal: opción **Usar abreviaciones en el reporte**. Si la apagas, sale el puesto completo.

## [1.16.0] — 2026-12-09
### Agregado
- **Más colores de acento** en Ajustes › Tema: Turquesa, Rosa y Grafito. Al final quedan juntos **Rojo neón** y su par, **Azul neón**, con el mismo brillo en modo oscuro. Todos tienen su versión para modo claro con buen contraste.
- **Foto de perfil** en Ajustes › Perfil: Subir foto o Quitar foto. Se recorta al centro en círculo y se guarda pequeña dentro del perfil, así también entra en el respaldo.
- **La descripción de cada foto se agrega a Actividades del día** sin repetirse. Si cambias la descripción, la actividad cambia; si la borras, se quita, salvo que otra foto tenga la misma.

### Cambiado
- Los textos de ejemplo de los campos ya no mencionan obras reales.

## [1.15.1] — 2026-12-09
### Corregido
- Al quitar una foto, ahora también sale de su hoja armada (antes la hoja la seguía contando).
- Una hoja armada con muchas fotos (más de 10) ya no puede trabar el teléfono al armar el PDF: con tantas fotos se prueban solo renglones parejos.

## [1.15.0] — 2026-12-09
### Agregado
- **Hojas armadas (opcionales)** en el Parte del día. En Fotos toca **Seleccionar**, elige fotos y luego:
  - **Misma hoja**: salen juntas en una hoja, sin llenar nada más.
  - **Hoja completa**: además puedes poner título, partida (Cimentación, Estructura… o la tuya), concepto o especificación y un plano.
  - Cada foto muestra en qué hoja va (H1, H2…) o "auto" si la acomoda la app. Las hojas se editan o deshacen en la sección 06.
- **Planos (opcionales)** por obra: se suben en Obra › Planos o desde la hoja. En cada hoja el plano va a la izquierda, a la derecha o como una foto más, y se **marca el área** con el dedo (contorno punteado o relleno; rojo, verde, azul o amarillo). El plano original no cambia.
- **Membrete Tabla** basado en las bitácoras reales: bloque "Bitácora de obra" con número y periodo, nombre de la obra con sus datos, logo y responsable, franja con partida y fecha, y leyenda arriba de cada foto. Franja sigue disponible.
- **Obra › Estilo, color y elementos**: blanco y negro de inicio; propuestas marino y verde, grafito, terracota y grises; **colores a mano** (bloque, su texto, franja, su texto y líneas) con aviso naranja si no se lee, y **tomar el color del logo**. Elementos que se prenden o apagan con un dibujo de lo que cambia: bloque de color, franja, líneas, logo (izquierda o derecha), logo en el pie y "Hoja X de N".
- **Reporte › Hojas**: lista de cómo saldrá el PDF antes de guardarlo, con aviso naranja si una hoja queda casi vacía. Opción **Seguidas** para juntar fotos sin hoja de varios días.

### Cambiado
- El pie de cada hoja (obra, bitácora, periodo y "Hoja X de N") ahora va dentro de la hoja y respeta lo que elijas en Elementos.
- El respaldo incluye los planos.

### Corregido
- La lista de hojas ya no choca con el estilo del círculo del perfil.

## [1.14.0] — 2026-12-09
### Agregado
- **Logo nuevo de la app (C1 · libreta de renglones)**: una hoja con margen y un renglón marcado. Sale en el encabezado, junto al nombre, y en Ajustes › Información.
- Dentro de la app, el margen y el renglón marcado **toman el color de acento** que elijas en Ajustes › Tema, y la hoja se adapta al modo oscuro o claro.

### Cambiado
- **Íconos de la PWA** (192, 512, maskable y Apple) con el logo nuevo, en rojo neón. El ícono de la pantalla de inicio es el mismo para todos y no sigue el acento: Android lo toma del manifiesto. Para verlo en un teléfono donde ya está instalada, puede tardar en actualizarse o hace falta reinstalar la app.

## [1.13.0] — 2026-12-09
### Cambiado
- **Reporte de obra · Fotos por hoja** (2, 3, 4 o 6) en lugar de chicas, medianas o grandes. Cada hoja lleva ese número de fotos y se llena: la app prueba todas las formas de acomodarlas en renglones (respetando el orden) y elige la que deja las fotos más grandes sin recortarlas, ya sean verticales u horizontales. Antes las fotos salían a una altura fija y dejaban media hoja en blanco.
- Cada hoja lleva su membrete; si las fotos de un día ocupan varias hojas, el encabezado dice "continúa". Los días sin fotos se juntan en la misma hoja.
- Las plantillas guardadas con chicas, medianas o grandes pasan a 6, 4 y 3 fotos por hoja.

### Corregido
- Un error al cerrar rápido la hoja de una foto justo después de escribir.

## [1.12.1] — 2026-12-09
### Agregado
- **Perfil › Empresa o marca** (opcional): si la escribes, sale en el texto chico del encabezado (en lugar de "Bitácora Actividades"), en el PDF de horas y como "Contratista / empresa" al crear una obra. Si la dejas vacía, no aparece en ningún lado.

### Corregido
- **Ya no se cargan datos de ejemplo en instalaciones nuevas**: antes cualquier persona nueva empezaba con el perfil "Uriel" y un registro de CASA CUATRO. Tus datos actuales no cambian.
- Se quitaron textos fijos de uso personal: "Pestaña URIEL · TM_ACTIVIDADES" en el PDF de horas (ahora dice tu empresa, si la pusiste, y "Registro de actividades") y "Pestaña URIEL" en la vista previa de Capturar (ahora usa el nombre de tu perfil).
- **Reporte de obra**: el ancho de las fotos ahora se calcula como porcentaje de la hoja, así el acomodo sale igual aunque el teléfono escale la impresión.

## [1.12.0] — 2026-12-09
### Agregado
- **Módulo nuevo: Bitácora de obra** (primera parte). Se elige en el selector de módulos del encabezado; la app recuerda el último módulo usado. Pestañas **Parte · Reporte · Obra**.
- **Parte del día** por obra y fecha: pase de lista (todos cuentan como presentes hasta que palomeas a quien faltó), actividades, material que llega (material, cantidad, unidad, proveedor, con sugerencias de lo ya usado), visitas y notas.
- **Fotos del día**: se guardan comprimidas en el teléfono (lado mayor 1600 px). Cada foto con descripción, tramo, eje, nivel o zona y detalle técnico (con recientes), **foto destacada** y orden con ↑ ↓. Sugerencia de tomarlas en 3:4 y aviso naranja si una es mucho más ancha o alta.
- **Obra**: nombre, logo (subir, quitar, mostrar u ocultar), datos del membrete (responsable, propietario, ubicación, inicio, contratista, licencia) que pueden quedar vacíos y con un ojo para mostrar u ocultar cada uno, número de bitácora y catálogo de personal (dar de baja o reactivar). Varias obras; borrar una pide confirmación.
- **Reporte PDF** estilo B · Franja: membrete que se repite en cada hoja, pie con obra, bitácora, periodo y "Hoja X de Y". Periodo día, semana o mes; hoja carta (inicio, horizontal), oficio, doble carta o A4, horizontal o vertical; fotos chicas, medianas o grandes; qué incluir. **Acomodo automático**: cada renglón de fotos con la misma altura y el ancho completo, sin recortes, verticales y horizontales juntas; la destacada va arriba del día, más grande y con su descripción al lado.
- **Plantillas de reporte**: 2 de base (Completa, Solo fotos y avance) y las que guardes con nombre, para esta obra o todas; aviso "Con cambios" para actualizarla.
- El **respaldo** (Resumen) ahora incluye obras, partes, plantillas y fotos; al importarlo se restauran.

### Corregido
- Al imprimir ya no sale una hoja en blanco al final por el espacio reservado de la barra de pestañas.

 — 2026-12-09
### Corregido
- **Hoja de hora (al tocar Entrada o Salida)**: la rueda de minutos ahora muestra todos los minutos, de 00 a 59, sin importar el paso. Antes seguía el paso de Ajustes › Horas (con 30 min solo salían 00 y 30). El paso sigue aplicando al arrastrar en el reloj y a la opción Ruedas de Capturar.
- El botón "Ahora" de esa hoja pone el minuto exacto.

## [1.11.1] — 2026-12-09
### Corregido
- **Abre al instante sin internet o con señal débil.** Antes la app intentaba descargar la página primero y solo usaba la copia guardada cuando la red fallaba; con wifi sin internet o poca señal se quedaba esperando varios segundos. Ahora abre con la copia guardada y se actualiza en segundo plano.
- **La tipografía ya no frena la apertura**: la app se dibuja de inmediato con la letra del sistema y cambia a Geist cuando carga. Las tipografías se guardan en una caja aparte que ya no se borra en cada versión.

### Agregado
- Aviso **"Hay una versión nueva de la app · Actualizar"** cuando se descarga una actualización, para recargar cuando convenga (sin interrumpir lo que estás capturando).

## [1.11.0] — 2026-12-09
### Agregado
- **Ajustes** (al tocar el círculo del perfil): tu nombre arriba y cuatro renglones que abren su propia hoja, cada una con "‹ Ajustes" para regresar (boceto v17).
  - **Perfil**: nombre y título, como antes.
  - **Tema**: apariencia, color de acento y estilo de ficha, como antes.
  - **Horas** (nuevo, boceto v21).
  - **Información**: versión y fecha de la app, créditos (idea, diseño y pruebas: Uriel; programación: Claude Opus 5.5 · Anthropic; bocetos) y dónde viven tus datos.
- **Ajustes › Horas**:
  - **Cómo marcar el horario**: Reloj de mano (como hasta ahora) o Ruedas (Hora : Minutos : Turno directo en Capturar, en lugar del reloj).
  - **Paso** del reloj y de las ruedas: 30, 15, 10 o 5 minutos.
  - **Formato de hora**: 12 h (9:20 PM) o 24 h (21:20). Con 24 h desaparece la rueda de Turno.
  - **Horas totales en la app**: decimal (6.33) o h:mm (6:20).
  - **Horas totales al exportar y en el PDF**: igual que la app, decimal o h:mm. La ficha "Así quedará en tu tabla" usa este formato.
  - **La semana empieza en** lunes o domingo (calendario, semanas y PDF).
  - Se guardan aparte de los registros y se incluyen en el respaldo.
- **Minuto exacto**: al tocar el recuadro de Entrada o Salida se abre una hoja con ruedas que trae la hora marcada; al tocar el número del centro se escribe el minuto exacto (ej. 9:17) con el teclado numérico. Al dar Listo, el círculo se mueve solo en el reloj.

### Cambiado
- Las horas se calculan con los minutos exactos y se redondean solo al mostrar (hasta 2 decimales: 20 min = 0.33).
- Los recuadros de Entrada y Salida llevan un lápiz para indicar que se pueden tocar.
- Las hojas largas se desplazan si no caben en la pantalla.
- El número de versión al final de Resumen tiene más contraste.

### Sin cambios
- Con los valores de inicio la app funciona igual que antes: reloj de mano, cada 30 min, 12 h y horas en decimal. Tus registros no cambian de formato.

## [1.10.1] — 2026-12-09
### Cambiado
- La pestaña **Registro** se llama ahora **Calendario**, con ícono de calendario; así no se confunde con el módulo "Registro de actividades". Su primera sección pasa a "01 Días del mes".

## [1.10.0] — 2026-12-09
### Cambiado
- El módulo **Horario** se llama ahora **Registro de actividades** (encabezado y hoja de Módulos).
- Se quita la sección **Lugar y proyecto** de Capturar: se resolvía igual con los botones Obra / Oficina / Casa y las sugerencias de proyecto. Las secciones quedan 01 Jornada, 02 Proyecto y actividades, 03 Vista previa.
- El botón "Sí, empezó ayer" y el mensaje "Fecha cambiada" usan el naranja de avisos.

### Corregido
- Al abrir **Perfil** ya no se abre solo el teclado (tapaba la opción Tema).

## [1.9.1] — 2026-12-09
### Corregido
- **Captura de madrugada**: si la jornada pasa de medianoche, la fecha es hoy y ya es de madrugada (antes de la entrada y hasta 3 h después de la salida), avisa al guardar y ofrece "Sí, empezó ayer · [fecha]" para cambiar la fecha. Tocar "Guardar en hoy" la deja como estaba. Evita que una jornada de 6 PM a 2 AM capturada a las 2:30 AM quede en el día siguiente.
- **Empalme entre días**: el aviso de empalme ahora revisa también la jornada nocturna del día anterior (y la del día siguiente). Una jornada que empieza justo a la hora en que terminó la anterior no se marca como empalme.

## [1.9.0] — 2026-12-09
### Agregado
- **Reporte PDF del mes** (Resumen → Pasar a tu tabla): hojas tamaño carta con fondo blanco, sin importar el tema de la app.
  - Hoja 1: indicadores, horas por lugar, calendario del mes (días hábiles sin registro punteados), horas por semana y por proyecto.
  - Hojas siguientes: detalle de jornadas, una fila por registro en orden de fecha y hora, con (+1) en las que pasan de medianoche, y total del mes.
  - Encabezado de la tabla repetido en cada hoja, filas que no se parten entre hojas y pie con "Hoja X de Y".
  - El PDF se sugiere con el nombre "Reporte actividades [mes] [año]". Si el mes no tiene registros, avisa y no imprime.

## [1.8.0] — 2026-12-09
### Cambiado
- **Reloj como reloj de mano** (12 horas): el 12 arriba, el 3 a la derecha, el 6 abajo y el 9 a la izquierda, con los números 3, 6, 9 y 12 más grandes. Cada hora mide el doble que en el reloj de 24 h, más fácil de atinarle con el dedo.
- Al arrastrar **E** o **S** y pasar por el 12, cambia solo de AM a PM (o al revés), como una manecilla. Al tocar un número, se mueve el círculo más cercano y conserva su AM/PM.
- Cada círculo muestra su **AM/PM** afuera del reloj; al centro, las horas totales y la franja en palabras ("mañana → tarde") y "+1 día" si termina al día siguiente.
- Jornadas de más de 12 h: el anillo se completa y un arco interior muestra la segunda vuelta.

### Agregado
- **Resalte de la hora marcada**: el número donde queda cada círculo se rellena con el color de acento; en media hora (ej. 9:30) se pinta el número y la marca de la media hora. En gris mientras el horario está sin confirmar.

## [1.7.0] — 2026-12-09
### Agregado
- **Reloj de 24 horas** en Jornada (reemplaza la barra): 12 a. arriba, franjas de Mañana, Tarde y Noche, y las horas totales al centro. Toca o arrastra **E** (entrada) y **S** (salida); avanza de media hora en media hora, con etiqueta de la hora, círculo activo más grande y vibración leve. También con flechas del teclado.
- **Jornadas que cruzan la medianoche**: si la salida es antes que la entrada, termina al día siguiente. Se marca "+1 día" en el recuadro de Salida, "(+1)" en la ficha y en Registro, y las horas se calculan bien (8:00 PM a 2:00 AM = 6 h). Todo queda en una sola fila, el día en que empezó.
- El aviso de empalme también detecta choques que cruzan la medianoche.

### Cambiado
- Horario sin confirmar: el arco se ve punteado en gris hasta que lo tocas.
- En el teléfono, arrastrar sobre el anillo no desplaza la pantalla; el centro y fuera del anillo sí.
- Solo se rechaza una jornada con entrada y salida a la misma hora.

## [1.6.0] — 2026-12-09
### Agregado
- **Indicador al arrastrar**: mientras mueves el dedo sobre la barra aparece la hora arriba del dedo (con las horas totales), una línea guía vertical, el círculo activo se agranda y el teléfono vibra levemente en cada media hora.
- **Recuadros de Entrada y Salida** debajo de la barra: muestran la hora y, al tocarlos, abren una hoja para ponerla a mano (horas 1–12, :00 o :30, AM/PM y botón "Ahora").

### Cambiado
- Se quitan los botones "Entrada: ahora" / "Salida: ahora" (ahora "Ahora" está dentro de la hoja) y el "Ajuste fino".

## [1.5.0] — 2026-12-09
### Agregado
- **01 · Lugar y proyecto**: tus combinaciones más usadas (por ejemplo "Obra · Casa Cuatro"). Un toque pone solo lugar y proyecto; no toca horario ni actividades.
- **Horario con barra arrastrable**: arrastra los círculos de entrada y salida, o toca la escala para mover el extremo más cercano. Avanza de media hora en media hora. También con flechas del teclado.
- **"Entrada: ahora" / "Salida: ahora"**: la hora actual redondeada a la media hora.
- **Horario "sin confirmar"**: el horario habitual aparece punteado hasta que lo ajustas. Si guardas sin tocarlo, te lo recuerda y se guarda con un segundo toque.
- **Actividades recientes** del proyecto elegido, cada una con "+" para agregarla sola.

### Cambiado
- Los menús de hora y minutos pasan a "Ajuste fino" (plegable).
- Se quitan "Igual que ayer" y "Jornadas frecuentes": copiaban horario y actividades, que casi siempre cambian.

## [1.4.0] — 2026-12-08
### Agregado
- **Captura rápida** (sección 01 de Capturar, aparece cuando ya tienes registros):
  - "Igual que ayer": copia lugar, horario, proyecto y actividades de tu registro anterior a la fecha elegida. Solo revisas y guardas.
  - "Jornadas frecuentes": tus combinaciones de lugar, horario y proyecto usadas 2 veces o más.
- **Valores inteligentes**: al abrir Capturar, el lugar y el horario arrancan con los más usados en tus últimos 10 registros.
- **Conceptos comunes aprendidos**: primero los que más escribes (2 veces o más), después los básicos. Máximo 6.
- **Aviso de empalme**: si el horario choca con otro registro del mismo día, avisa y pide tocar "Guardar de todos modos".
- Vibración leve al guardar (en teléfonos que la permiten).

### Cambiado
- **Secciones numeradas** con título y línea fina (01 ── Captura rápida, 02 ── Jornada…) en Capturar, Registro y Resumen, con más espacio entre secciones que dentro de ellas.
- Línea punteada para separar grupos dentro de una sección (Jornadas frecuentes, Conceptos comunes).
- Registro: "03 Registros del mes" cambia a "Día seleccionado" al tocar un día, con "Ver todo el mes" en el mismo encabezado.
- Los avisos largos se leen en texto normal (no en mayúsculas).

## [1.3.0] — 2026-12-08
### Agregado
- **Calendario del mes** en Registro (semana de lunes a domingo, como la tabla TM_ACTIVIDADES):
  - Cada día se colorea según sus horas, con niveles fijos: menos de 4 h, de 4 a 7.5 h y 8 h o más. Además del color, cada día muestra sus horas en número.
  - Días hábiles pasados sin registro se ven punteados ("faltó"); fines de semana vacíos y días futuros quedan neutros.
  - Hoy lleva un marco. Al tocar un día se ven solo sus registros, con botón para capturarlo o agregar otro; "Ver todo el mes" regresa a la lista completa.
  - Leyenda de colores y totales por semana debajo del calendario.
- Cada día del calendario tiene una etiqueta completa para lectores de pantalla (fecha, horas, registros y proyecto) y marca "hoy".

### Cambiado
- Texto de ayuda de Registro: "Tu mes de un vistazo. Toca un día para ver, editar o capturar."

## [1.2.0] — 2026-12-08
### Agregado
- **Tema** (Perfil → Tema), con vista previa al momento:
  - Apariencia: Sistema, Oscuro o Claro. "Sistema" sigue el modo del teléfono.
  - Color de acento: Verde, Azul, Ámbar, Lila y Rojo neón (con brillo solo en la barra de jornada, las horas totales y el día de hoy).
  - Estilo de ficha "Así quedará en tu tabla": Elevada, Tintada, Contorno o Papel.
- La barra de estado del teléfono cambia de color con el tema.
- El tema se incluye en el respaldo.

### Cambiado
- La ficha "Así quedará en tu tabla" ya no es un bloque blanco en modo oscuro: por defecto es "Elevada" (gris un poco más claro que el fondo), más cómoda de noche.
- Los colores ahora se definen por función (fondo, superficie, texto, acento, aviso), con contraste mínimo de 4.5:1 en todos los acentos.
- Los avisos y errores llevan ícono ⚠ y siempre son naranja, para no confundirse con el acento.
- El tema se aplica antes de dibujar la pantalla, así que no parpadea al abrir.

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

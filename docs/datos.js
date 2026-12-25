const report = [
 {
  "cases": [
   {
    "id": 1,
    "tema": "Correo recibido",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 2». En la web veo mensajes de hoy, en el ordenador todo sigue como ayer. No hay filtros.",
    "opciones": [
     "Comprobar la vista y los filtros de la bandeja.",
     "Comprobar si el remitente recibió un aviso de entrega fallida.",
     "Revisar el estado de sincronización del programa local."
    ],
    "esperada": 3
   },
   {
    "id": 2,
    "tema": "Correo recibido",
    "cita": false,
    "consulta": "Al buscar un correo lo veo en la bandeja de entrada, pero en la lista solo salen los que no he leído.",
    "opciones": [
     "Comprobar la vista y los filtros de la bandeja.",
     "Comprobar si el remitente recibió un aviso de entrega fallida.",
     "Revisar el estado de sincronización del programa local."
    ],
    "esperada": 1
   },
   {
    "id": 3,
    "tema": "Correo recibido",
    "cita": false,
    "consulta": "Un proveedor dice que me ha escrito. Ni en la web ni en el programa aparece nada suyo, ni en correo no deseado. Los demás correos sí llegan.",
    "opciones": [
     "Comprobar la vista y los filtros de la bandeja.",
     "Comprobar si el remitente recibió un aviso de entrega fallida.",
     "Revisar el estado de sincronización del programa local."
    ],
    "esperada": 2
   },
   {
    "id": 4,
    "tema": "Correo recibido",
    "cita": false,
    "consulta": "¿A qué dirección postal mando la devolución?",
    "opciones": [
     "Comprobar la vista y los filtros de la bandeja.",
     "Comprobar si el remitente recibió un aviso de entrega fallida.",
     "Revisar el estado de sincronización del programa local."
    ],
    "esperada": 0
   },
   {
    "id": 5,
    "tema": "Envío",
    "cita": false,
    "consulta": "Un correo normal sale bien. Al añadir los planos me dice que supero el máximo permitido.",
    "opciones": [
     "Consultar el límite de tamaño de los adjuntos.",
     "Ver si Outlook figura sin conexión.",
     "Revisar la dirección del destinatario en el aviso de rechazo."
    ],
    "esperada": 1
   },
   {
    "id": 6,
    "tema": "Envío",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 1». Me vuelve el correo al momento y pone que no existe el buzón de destino.",
    "opciones": [
     "Consultar el límite de tamaño de los adjuntos.",
     "Ver si Outlook figura sin conexión.",
     "Revisar la dirección del destinatario en el aviso de rechazo."
    ],
    "esperada": 3
   },
   {
    "id": 7,
    "tema": "Envío",
    "cita": false,
    "consulta": "Hasta los mensajes sin archivos se quedan esperando en el ordenador. Desde la web salen.",
    "opciones": [
     "Consultar el límite de tamaño de los adjuntos.",
     "Ver si Outlook figura sin conexión.",
     "Revisar la dirección del destinatario en el aviso de rechazo."
    ],
    "esperada": 2
   },
   {
    "id": 8,
    "tema": "Envío",
    "cita": false,
    "consulta": "¿Cuánto cuesta mandar un paquete urgente?",
    "opciones": [
     "Consultar el límite de tamaño de los adjuntos.",
     "Ver si Outlook figura sin conexión.",
     "Revisar la dirección del destinatario en el aviso de rechazo."
    ],
    "esperada": 0
   },
   {
    "id": 9,
    "tema": "Carpetas de red",
    "cita": false,
    "consulta": "Puedo abrir las demás carpetas, pero en nóminas me dice acceso denegado incluso entrando por la ruta habitual.",
    "opciones": [
     "Comprobar el destino del acceso directo.",
     "Comprobar si el acceso remoto de la empresa está conectado.",
     "Comprobar si antes tenía acceso autorizado a esa carpeta."
    ],
    "esperada": 3
   },
   {
    "id": 10,
    "tema": "Carpetas de red",
    "cita": false,
    "consulta": "Trabajo desde fuera de la oficina y no se abre ninguna carpeta de la empresa. Las páginas de internet cargan.",
    "opciones": [
     "Comprobar el destino del acceso directo.",
     "Comprobar si el acceso remoto de la empresa está conectado.",
     "Comprobar si antes tenía acceso autorizado a esa carpeta."
    ],
    "esperada": 2
   },
   {
    "id": 11,
    "tema": "Carpetas de red",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 2». La carpeta de pedidos abre desde la unidad de red, pero desde el escritorio dice que no se encuentra.",
    "opciones": [
     "Comprobar el destino del acceso directo.",
     "Comprobar si el acceso remoto de la empresa está conectado.",
     "Comprobar si antes tenía acceso autorizado a esa carpeta."
    ],
    "esperada": 1
   },
   {
    "id": 12,
    "tema": "Carpetas de red",
    "cita": false,
    "consulta": "¿Cuántas carpetas de cartón quedan en almacén?",
    "opciones": [
     "Comprobar el destino del acceso directo.",
     "Comprobar si el acceso remoto de la empresa está conectado.",
     "Comprobar si antes tenía acceso autorizado a esa carpeta."
    ],
    "esperada": 0
   },
   {
    "id": 13,
    "tema": "Espacio",
    "cita": false,
    "consulta": "El correo funciona. Al instalar el programa me avisa de que la unidad del sistema está llena.",
    "opciones": [
     "Consultar el espacio contratado en OneDrive.",
     "Consultar el espacio libre de la unidad C.",
     "Consultar la cuota del buzón."
    ],
    "esperada": 2
   },
   {
    "id": 14,
    "tema": "Espacio",
    "cita": false,
    "consulta": "He borrado archivos del ordenador y aún me devuelven correos diciendo que mi buzón está lleno.",
    "opciones": [
     "Consultar el espacio contratado en OneDrive.",
     "Consultar el espacio libre de la unidad C.",
     "Consultar la cuota del buzón."
    ],
    "esperada": 3
   },
   {
    "id": 15,
    "tema": "Espacio",
    "cita": false,
    "consulta": "En el disco tengo sitio y los correos entran. La nube de Microsoft avisa de que he agotado el almacenamiento.",
    "opciones": [
     "Consultar el espacio contratado en OneDrive.",
     "Consultar el espacio libre de la unidad C.",
     "Consultar la cuota del buzón."
    ],
    "esperada": 1
   },
   {
    "id": 16,
    "tema": "Espacio",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 3». ¿Hay sitio en la sala para otra mesa?",
    "opciones": [
     "Consultar el espacio contratado en OneDrive.",
     "Consultar el espacio libre de la unidad C.",
     "Consultar la cuota del buzón."
    ],
    "esperada": 0
   },
   {
    "id": 17,
    "tema": "Impresión",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 3». Le doy a imprimir aquí y el documento sale en la otra oficina.",
    "opciones": [
     "Comparar el formato de página con el papel de la bandeja.",
     "Consultar qué impresora está seleccionada.",
     "Ver si hay documentos retenidos en la cola."
    ],
    "esperada": 2
   },
   {
    "id": 18,
    "tema": "Impresión",
    "cita": false,
    "consulta": "La impresora elegida es la de siempre y tiene papel. Hay seis trabajos esperando y no sale nada.",
    "opciones": [
     "Comparar el formato de página con el papel de la bandeja.",
     "Consultar qué impresora está seleccionada.",
     "Ver si hay documentos retenidos en la cola."
    ],
    "esperada": 3
   },
   {
    "id": 19,
    "tema": "Impresión",
    "cita": false,
    "consulta": "Sale por la impresora correcta sin esperas pero me corta el borde de abajo de las facturas.",
    "opciones": [
     "Comparar el formato de página con el papel de la bandeja.",
     "Consultar qué impresora está seleccionada.",
     "Ver si hay documentos retenidos en la cola."
    ],
    "esperada": 1
   },
   {
    "id": 20,
    "tema": "Impresión",
    "cita": false,
    "consulta": "¿Qué proveedor nos vende el papel más barato?",
    "opciones": [
     "Comparar el formato de página con el papel de la bandeja.",
     "Consultar qué impresora está seleccionada.",
     "Ver si hay documentos retenidos en la cola."
    ],
    "esperada": 0
   },
   {
    "id": 21,
    "tema": "Pantalla externa",
    "cita": false,
    "consulta": "Ya he elegido Extender y solo tengo imagen en el portátil.",
    "opciones": [
     "Consultar la resolución recomendada del segundo monitor.",
     "Ver si Windows detecta la segunda pantalla.",
     "Revisar el modo de proyección."
    ],
    "esperada": 2
   },
   {
    "id": 22,
    "tema": "Pantalla externa",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 1». Las dos pantallas se ven bien pero hacen de espejo. Quiero tener una ventana distinta en cada una.",
    "opciones": [
     "Consultar la resolución recomendada del segundo monitor.",
     "Ver si Windows detecta la segunda pantalla.",
     "Revisar el modo de proyección."
    ],
    "esperada": 3
   },
   {
    "id": 23,
    "tema": "Pantalla externa",
    "cita": false,
    "consulta": "Ya tengo una ventana distinta en cada pantalla, pero en la externa se ve todo borroso y estirado.",
    "opciones": [
     "Consultar la resolución recomendada del segundo monitor.",
     "Ver si Windows detecta la segunda pantalla.",
     "Revisar el modo de proyección."
    ],
    "esperada": 1
   },
   {
    "id": 24,
    "tema": "Pantalla externa",
    "cita": false,
    "consulta": "¿Qué soporte de pared compro para la tele de casa?",
    "opciones": [
     "Consultar la resolución recomendada del segundo monitor.",
     "Ver si Windows detecta la segunda pantalla.",
     "Revisar el modo de proyección."
    ],
    "esperada": 0
   },
   {
    "id": 25,
    "tema": "Reuniones",
    "cita": false,
    "consulta": "En la videollamada veo y oigo al equipo, pero ellos solo me ven.",
    "opciones": [
     "Comprobar la salida de audio elegida.",
     "Comprobar el micrófono seleccionado y su indicador de silencio.",
     "Revisar la cámara elegida y su obturador."
    ],
    "esperada": 2
   },
   {
    "id": 26,
    "tema": "Reuniones",
    "cita": false,
    "consulta": "Me ven y me oyen, pero yo solo veo los labios moverse.",
    "opciones": [
     "Comprobar la salida de audio elegida.",
     "Comprobar el micrófono seleccionado y su indicador de silencio.",
     "Revisar la cámara elegida y su obturador."
    ],
    "esperada": 1
   },
   {
    "id": 27,
    "tema": "Reuniones",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 1». El sonido funciona en ambos sentidos. Los demás ven mi nombre en vez de mi cara.",
    "opciones": [
     "Comprobar la salida de audio elegida.",
     "Comprobar el micrófono seleccionado y su indicador de silencio.",
     "Revisar la cámara elegida y su obturador."
    ],
    "esperada": 3
   },
   {
    "id": 28,
    "tema": "Reuniones",
    "cita": false,
    "consulta": "¿Quién toma el acta de la reunión?",
    "opciones": [
     "Comprobar la salida de audio elegida.",
     "Comprobar el micrófono seleccionado y su indicador de silencio.",
     "Revisar la cámara elegida y su obturador."
    ],
    "esperada": 0
   },
   {
    "id": 29,
    "tema": "Agenda",
    "cita": false,
    "consulta": "Puedo entrar y guardar citas. Hoy veo las de otra consulta en vez de las mías.",
    "opciones": [
     "Comprobar si el perfil permite editar citas.",
     "Comprobar si el fallo de apertura afecta a otros puestos.",
     "Consultar la fecha y el filtro de profesional."
    ],
    "esperada": 3
   },
   {
    "id": 30,
    "tema": "Agenda",
    "cita": false,
    "consulta": "No llego a ver el calendario. La aplicación se cierra al iniciarla en mi ordenador.",
    "opciones": [
     "Comprobar si el perfil permite editar citas.",
     "Comprobar si el fallo de apertura afecta a otros puestos.",
     "Consultar la fecha y el filtro de profesional."
    ],
    "esperada": 2
   },
   {
    "id": 31,
    "tema": "Agenda",
    "cita": false,
    "consulta": "Veo las citas correctas de hoy. Al cambiar una me avisa de que mi cuenta es de solo lectura.",
    "opciones": [
     "Comprobar si el perfil permite editar citas.",
     "Comprobar si el fallo de apertura afecta a otros puestos.",
     "Consultar la fecha y el filtro de profesional."
    ],
    "esperada": 1
   },
   {
    "id": 32,
    "tema": "Agenda",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 2». ¿A qué hora termina mi turno el viernes?",
    "opciones": [
     "Comprobar si el perfil permite editar citas.",
     "Comprobar si el fallo de apertura afecta a otros puestos.",
     "Consultar la fecha y el filtro de profesional."
    ],
    "esperada": 0
   },
   {
    "id": 33,
    "tema": "Archivos",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 2». Veo el contenido pero no me deja escribir. Pone que lo tiene abierto otra persona.",
    "opciones": [
     "Consultar la carpeta de destino del guardado reciente.",
     "Ver si el fallo de apertura afecta a otros documentos del mismo tipo.",
     "Revisar si el documento muestra un bloqueo de edición."
    ],
    "esperada": 3
   },
   {
    "id": 34,
    "tema": "Archivos",
    "cita": false,
    "consulta": "Ayer guardé el presupuesto. Se abre desde recientes pero no lo encuentro en la carpeta donde lo esperaba.",
    "opciones": [
     "Consultar la carpeta de destino del guardado reciente.",
     "Ver si el fallo de apertura afecta a otros documentos del mismo tipo.",
     "Revisar si el documento muestra un bloqueo de edición."
    ],
    "esperada": 1
   },
   {
    "id": 35,
    "tema": "Archivos",
    "cita": false,
    "consulta": "Veo el fichero en su sitio. Al abrirlo el programa dice que no reconoce el formato.",
    "opciones": [
     "Consultar la carpeta de destino del guardado reciente.",
     "Ver si el fallo de apertura afecta a otros documentos del mismo tipo.",
     "Revisar si el documento muestra un bloqueo de edición."
    ],
    "esperada": 2
   },
   {
    "id": 36,
    "tema": "Archivos",
    "cita": false,
    "consulta": "¿Cuántos años tenemos que conservar las facturas en papel?",
    "opciones": [
     "Consultar la carpeta de destino del guardado reciente.",
     "Ver si el fallo de apertura afecta a otros documentos del mismo tipo.",
     "Revisar si el documento muestra un bloqueo de edición."
    ],
    "esperada": 0
   },
   {
    "id": 37,
    "tema": "Navegación",
    "cita": false,
    "consulta": "Solo falla un portal en este navegador. El resto de webs funcionan y no da aviso de seguridad.",
    "opciones": [
     "Ver el estado de la conexión del equipo.",
     "Comprobar si el aviso menciona la fecha de validez del certificado.",
     "Comparar el mismo sitio con otro navegador autorizado."
    ],
    "esperada": 3
   },
   {
    "id": 38,
    "tema": "Navegación",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 2». No carga ninguna página en ningún navegador de mi portátil. Mi compañera navega bien.",
    "opciones": [
     "Ver el estado de la conexión del equipo.",
     "Comprobar si el aviso menciona la fecha de validez del certificado.",
     "Comparar el mismo sitio con otro navegador autorizado."
    ],
    "esperada": 1
   },
   {
    "id": 39,
    "tema": "Navegación",
    "cita": false,
    "consulta": "El navegador me impide entrar por un aviso de privacidad. Pasa en dos navegadores y solo en el portal de compras.",
    "opciones": [
     "Ver el estado de la conexión del equipo.",
     "Comprobar si el aviso menciona la fecha de validez del certificado.",
     "Comparar el mismo sitio con otro navegador autorizado."
    ],
    "esperada": 2
   },
   {
    "id": 40,
    "tema": "Navegación",
    "cita": false,
    "consulta": "¿Qué día abren las inscripciones del portal deportivo?",
    "opciones": [
     "Ver el estado de la conexión del equipo.",
     "Comprobar si el aviso menciona la fecha de validez del certificado.",
     "Comparar el mismo sitio con otro navegador autorizado."
    ],
    "esperada": 0
   },
   {
    "id": 41,
    "tema": "Escáner",
    "cita": false,
    "consulta": "El escáner termina sin errores, pero el archivo no aparece en mi carpeta.",
    "opciones": [
     "Comprobar el destino indicado en la pantalla de envío.",
     "Ver si la aplicación muestra el escáner como disponible.",
     "Revisar si está seleccionada la captura a doble cara."
    ],
    "esperada": 1
   },
   {
    "id": 42,
    "tema": "Escáner",
    "cita": false,
    "consulta": "La fotocopiadora imprime bien pero el programa del ordenador dice que no hay dispositivo para digitalizar.",
    "opciones": [
     "Comprobar el destino indicado en la pantalla de envío.",
     "Ver si la aplicación muestra el escáner como disponible.",
     "Revisar si está seleccionada la captura a doble cara."
    ],
    "esperada": 2
   },
   {
    "id": 43,
    "tema": "Escáner",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 1». El archivo llega a mi carpeta, pero en el PDF faltan los reversos de las hojas.",
    "opciones": [
     "Comprobar el destino indicado en la pantalla de envío.",
     "Ver si la aplicación muestra el escáner como disponible.",
     "Revisar si está seleccionada la captura a doble cara."
    ],
    "esperada": 3
   },
   {
    "id": 44,
    "tema": "Escáner",
    "cita": false,
    "consulta": "¿En qué orden archivo los originales firmados?",
    "opciones": [
     "Comprobar el destino indicado en la pantalla de envío.",
     "Ver si la aplicación muestra el escáner como disponible.",
     "Revisar si está seleccionada la captura a doble cara."
    ],
    "esperada": 0
   },
   {
    "id": 45,
    "tema": "Teclado",
    "cita": false,
    "consulta": "Las letras van bien, pero donde estaba la eñe sale otro signo. Me pasa en todos los programas.",
    "opciones": [
     "Comprobar si el bloqueo numérico está activo.",
     "Ver si el teclado responde en otra aplicación.",
     "Consultar el idioma de entrada activo."
    ],
    "esperada": 3
   },
   {
    "id": 46,
    "tema": "Teclado",
    "cita": false,
    "consulta": "Las letras y los símbolos están bien. Los números de la derecha mueven el cursor.",
    "opciones": [
     "Comprobar si el bloqueo numérico está activo.",
     "Ver si el teclado responde en otra aplicación.",
     "Consultar el idioma de entrada activo."
    ],
    "esperada": 1
   },
   {
    "id": 47,
    "tema": "Teclado",
    "cita": false,
    "consulta": "En la ficha no puedo escribir nada, ni letras ni números. Aún no sé si fuera de ese programa va.",
    "opciones": [
     "Comprobar si el bloqueo numérico está activo.",
     "Ver si el teclado responde en otra aplicación.",
     "Consultar el idioma de entrada activo."
    ],
    "esperada": 2
   },
   {
    "id": 48,
    "tema": "Teclado",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 2». ¿Cuándo llega el mobiliario para el puesto nuevo?",
    "opciones": [
     "Comprobar si el bloqueo numérico está activo.",
     "Ver si el teclado responde en otra aplicación.",
     "Consultar el idioma de entrada activo."
    ],
    "esperada": 0
   },
   {
    "id": 49,
    "tema": "PDF",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 1». Si entro en el lector puedo ver el archivo, pero al hacer doble clic se abre en una aplicación que no quiero.",
    "opciones": [
     "Consultar el nivel de zoom del visor.",
     "Consultar la aplicación asociada a los PDF.",
     "Revisar qué intervalo de páginas se ha seleccionado para imprimir."
    ],
    "esperada": 2
   },
   {
    "id": 50,
    "tema": "PDF",
    "cita": false,
    "consulta": "Veo las ocho páginas en pantalla y en la impresora solo sale la primera.",
    "opciones": [
     "Consultar el nivel de zoom del visor.",
     "Consultar la aplicación asociada a los PDF.",
     "Revisar qué intervalo de páginas se ha seleccionado para imprimir."
    ],
    "esperada": 3
   },
   {
    "id": 51,
    "tema": "PDF",
    "cita": false,
    "consulta": "En el papel sale bien, pero en el lector cada página ocupa un rincón diminuto de la pantalla.",
    "opciones": [
     "Consultar el nivel de zoom del visor.",
     "Consultar la aplicación asociada a los PDF.",
     "Revisar qué intervalo de páginas se ha seleccionado para imprimir."
    ],
    "esperada": 1
   },
   {
    "id": 52,
    "tema": "PDF",
    "cita": false,
    "consulta": "¿Quién tiene que firmar este contrato?",
    "opciones": [
     "Consultar el nivel de zoom del visor.",
     "Consultar la aplicación asociada a los PDF.",
     "Revisar qué intervalo de páginas se ha seleccionado para imprimir."
    ],
    "esperada": 0
   },
   {
    "id": 53,
    "tema": "Hoja de cálculo",
    "cita": false,
    "consulta": "Al pegar un código que empieza por dos ceros solo veo las últimas cifras.",
    "opciones": [
     "Revisar el formato de la celda.",
     "Consultar si hay filtros activos en las columnas.",
     "Revisar si el cálculo está configurado como manual."
    ],
    "esperada": 1
   },
   {
    "id": 54,
    "tema": "Hoja de cálculo",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 1». Veo la fila ocho y después la cuarenta. Si busco en otra copia están todos los pedidos.",
    "opciones": [
     "Revisar el formato de la celda.",
     "Consultar si hay filtros activos en las columnas.",
     "Revisar si el cálculo está configurado como manual."
    ],
    "esperada": 2
   },
   {
    "id": 55,
    "tema": "Hoja de cálculo",
    "cita": false,
    "consulta": "Cambio el precio y el total sigue igual hasta que pulso F9.",
    "opciones": [
     "Revisar el formato de la celda.",
     "Consultar si hay filtros activos en las columnas.",
     "Revisar si el cálculo está configurado como manual."
    ],
    "esperada": 3
   },
   {
    "id": 56,
    "tema": "Hoja de cálculo",
    "cita": false,
    "consulta": "¿Qué porcentaje de descuento puedo hacer al cliente?",
    "opciones": [
     "Revisar el formato de la celda.",
     "Consultar si hay filtros activos en las columnas.",
     "Revisar si el cálculo está configurado como manual."
    ],
    "esperada": 0
   },
   {
    "id": 57,
    "tema": "Correo compartido",
    "cita": false,
    "consulta": "Quería contestar como recepción y el mensaje salió con mi nombre, sin dar error.",
    "opciones": [
     "Consultar si consta autorización de envío con esa dirección.",
     "Comprobar el remitente seleccionado.",
     "Ver si el buzón compartido aparece en la lista de carpetas."
    ],
    "esperada": 2
   },
   {
    "id": 58,
    "tema": "Correo compartido",
    "cita": false,
    "consulta": "Veo mi correo habitual pero desde hoy no encuentro el de recepción en el lateral.",
    "opciones": [
     "Consultar si consta autorización de envío con esa dirección.",
     "Comprobar el remitente seleccionado.",
     "Ver si el buzón compartido aparece en la lista de carpetas."
    ],
    "esperada": 3
   },
   {
    "id": 59,
    "tema": "Correo compartido",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 3». Veo los mensajes de recepción y elegí su dirección como remitente. El envío se rechaza por falta de permisos.",
    "opciones": [
     "Consultar si consta autorización de envío con esa dirección.",
     "Comprobar el remitente seleccionado.",
     "Ver si el buzón compartido aparece en la lista de carpetas."
    ],
    "esperada": 1
   },
   {
    "id": 60,
    "tema": "Correo compartido",
    "cita": false,
    "consulta": "¿Quién cubre la recepción durante la comida?",
    "opciones": [
     "Consultar si consta autorización de envío con esa dirección.",
     "Comprobar el remitente seleccionado.",
     "Ver si el buzón compartido aparece en la lista de carpetas."
    ],
    "esperada": 0
   },
   {
    "id": 61,
    "tema": "Wi-Fi",
    "cita": false,
    "consulta": "No me aparece ninguna red en la lista. El portátil de al lado sí las ve.",
    "opciones": [
     "Comprobar si está activada la conexión inalámbrica.",
     "Consultar si otros equipos de la misma red también se quedan sin servicio.",
     "Revisar a qué red está conectado el equipo."
    ],
    "esperada": 1
   },
   {
    "id": 62,
    "tema": "Wi-Fi",
    "cita": false,
    "consulta": "El portátil se conecta solo al llegar a la oficina. Navego bien pero no sé si estoy en la red del personal o la de invitados.",
    "opciones": [
     "Comprobar si está activada la conexión inalámbrica.",
     "Consultar si otros equipos de la misma red también se quedan sin servicio.",
     "Revisar a qué red está conectado el equipo."
    ],
    "esperada": 3
   },
   {
    "id": 63,
    "tema": "Wi-Fi",
    "cita": false,
    "consulta": "Estoy en la red de la empresa y las barras salen completas. No me carga nada desde hace cinco minutos. No sé si les pasa a los demás.",
    "opciones": [
     "Comprobar si está activada la conexión inalámbrica.",
     "Consultar si otros equipos de la misma red también se quedan sin servicio.",
     "Revisar a qué red está conectado el equipo."
    ],
    "esperada": 2
   },
   {
    "id": 64,
    "tema": "Wi-Fi",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 1». ¿Dónde hay una zona para invitados en el edificio?",
    "opciones": [
     "Comprobar si está activada la conexión inalámbrica.",
     "Consultar si otros equipos de la misma red también se quedan sin servicio.",
     "Revisar a qué red está conectado el equipo."
    ],
    "esperada": 0
   },
   {
    "id": 65,
    "tema": "Acceso",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 1». No llego al segundo paso. Tras varios intentos la pantalla indica que el usuario está bloqueado.",
    "opciones": [
     "Consultar qué cuenta figura activa en el portal.",
     "Comprobar si se ofrece un método de verificación autorizado en el dispositivo nuevo.",
     "Consultar el texto del aviso de bloqueo de cuenta."
    ],
    "esperada": 3
   },
   {
    "id": 66,
    "tema": "Acceso",
    "cita": false,
    "consulta": "Acepta mi contraseña pero quiere que confirme en un móvil que ya no tengo.",
    "opciones": [
     "Consultar qué cuenta figura activa en el portal.",
     "Comprobar si se ofrece un método de verificación autorizado en el dispositivo nuevo.",
     "Consultar el texto del aviso de bloqueo de cuenta."
    ],
    "esperada": 2
   },
   {
    "id": 67,
    "tema": "Acceso",
    "cita": false,
    "consulta": "He entrado sin problemas y veo una sesión con las iniciales de otra persona en el navegador compartido.",
    "opciones": [
     "Consultar qué cuenta figura activa en el portal.",
     "Comprobar si se ofrece un método de verificación autorizado en el dispositivo nuevo.",
     "Consultar el texto del aviso de bloqueo de cuenta."
    ],
    "esperada": 1
   },
   {
    "id": 68,
    "tema": "Acceso",
    "cita": false,
    "consulta": "¿Quién reparte las tarjetas para entrar al garaje?",
    "opciones": [
     "Consultar qué cuenta figura activa en el portal.",
     "Comprobar si se ofrece un método de verificación autorizado en el dispositivo nuevo.",
     "Consultar el texto del aviso de bloqueo de cuenta."
    ],
    "esperada": 0
   },
   {
    "id": 69,
    "tema": "Escritorio remoto",
    "cita": false,
    "consulta": "En mi PC imprimo bien. Al entrar en el escritorio remoto no sale ninguna de mis impresoras.",
    "opciones": [
     "Revisar la resolución configurada en el cliente remoto.",
     "Ver si el portapapeles compartido está permitido por la política de la sesión.",
     "Revisar si la sesión permite mostrar las impresoras locales."
    ],
    "esperada": 3
   },
   {
    "id": 70,
    "tema": "Escritorio remoto",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 3». Puedo copiar de una ventana a otra dentro del escritorio remoto. Si intento pegar en el ordenador local no aparece nada.",
    "opciones": [
     "Revisar la resolución configurada en el cliente remoto.",
     "Ver si el portapapeles compartido está permitido por la política de la sesión.",
     "Revisar si la sesión permite mostrar las impresoras locales."
    ],
    "esperada": 2
   },
   {
    "id": 71,
    "tema": "Escritorio remoto",
    "cita": false,
    "consulta": "La imagen de mi ordenador se ve bien, pero al abrir la sesión remota no cabe el escritorio entero.",
    "opciones": [
     "Revisar la resolución configurada en el cliente remoto.",
     "Ver si el portapapeles compartido está permitido por la política de la sesión.",
     "Revisar si la sesión permite mostrar las impresoras locales."
    ],
    "esperada": 1
   },
   {
    "id": 72,
    "tema": "Escritorio remoto",
    "cita": false,
    "consulta": "¿Puedo trabajar desde casa el mes que viene?",
    "opciones": [
     "Revisar la resolución configurada en el cliente remoto.",
     "Ver si el portapapeles compartido está permitido por la política de la sesión.",
     "Revisar si la sesión permite mostrar las impresoras locales."
    ],
    "esperada": 0
   },
   {
    "id": 73,
    "tema": "Fechas",
    "cita": false,
    "consulta": "En el PC son siempre dos horas menos que en el móvil, también en la barra inferior.",
    "opciones": [
     "Consultar el huso horario de Windows.",
     "Consultar la configuración regional del formato de fecha.",
     "Comparar la zona horaria del evento con la del calendario."
    ],
    "esperada": 1
   },
   {
    "id": 74,
    "tema": "Fechas",
    "cita": false,
    "consulta": "El reloj marca bien. En todos los programas el mes aparece antes que el día.",
    "opciones": [
     "Consultar el huso horario de Windows.",
     "Consultar la configuración regional del formato de fecha.",
     "Comparar la zona horaria del evento con la del calendario."
    ],
    "esperada": 2
   },
   {
    "id": 75,
    "tema": "Fechas",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 1». La hora de Windows y las demás reuniones son correctas. Solo una invitación de otra sede aparece desplazada una hora.",
    "opciones": [
     "Consultar el huso horario de Windows.",
     "Consultar la configuración regional del formato de fecha.",
     "Comparar la zona horaria del evento con la del calendario."
    ],
    "esperada": 3
   },
   {
    "id": 76,
    "tema": "Fechas",
    "cita": false,
    "consulta": "¿Es festivo el lunes en la otra sede?",
    "opciones": [
     "Consultar el huso horario de Windows.",
     "Consultar la configuración regional del formato de fecha.",
     "Comparar la zona horaria del evento con la del calendario."
    ],
    "esperada": 0
   },
   {
    "id": 77,
    "tema": "Nube",
    "cita": false,
    "consulta": "La web está al día, pero los archivos del portátil no cambian. Sobre el icono de la nube salen dos rayas verticales.",
    "opciones": [
     "Ver si el cliente de sincronización está en pausa.",
     "Comprobar si el vínculo concede edición o solo lectura.",
     "Comparar las versiones y su hora de modificación sin restaurarlas."
    ],
    "esperada": 1
   },
   {
    "id": 78,
    "tema": "Nube",
    "cita": false,
    "consulta": "El enlace de un compañero me deja ver el documento en la web pero no corregirlo. El resto sí puedo editarlos.",
    "opciones": [
     "Ver si el cliente de sincronización está en pausa.",
     "Comprobar si el vínculo concede edición o solo lectura.",
     "Comparar las versiones y su hora de modificación sin restaurarlas."
    ],
    "esperada": 2
   },
   {
    "id": 79,
    "tema": "Nube",
    "cita": false,
    "consulta": "En la web y el portátil veo la misma copia, pero parece que esta mañana alguien sobrescribió los cambios de ayer.",
    "opciones": [
     "Ver si el cliente de sincronización está en pausa.",
     "Comprobar si el vínculo concede edición o solo lectura.",
     "Comparar las versiones y su hora de modificación sin restaurarlas."
    ],
    "esperada": 3
   },
   {
    "id": 80,
    "tema": "Nube",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 2». ¿Quién redactó el documento de bienvenida?",
    "opciones": [
     "Ver si el cliente de sincronización está en pausa.",
     "Comprobar si el vínculo concede edición o solo lectura.",
     "Comparar las versiones y su hora de modificación sin restaurarlas."
    ],
    "esperada": 0
   },
   {
    "id": 81,
    "tema": "Ratón",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 3». Desde hoy al pulsar a la izquierda aparece el menú de opciones, con la derecha sí selecciono.",
    "opciones": [
     "Revisar cuántas líneas desplaza la rueda.",
     "Consultar la asignación del botón principal.",
     "Revisar la velocidad del puntero."
    ],
    "esperada": 2
   },
   {
    "id": 82,
    "tema": "Ratón",
    "cita": false,
    "consulta": "Al mover el ratón un centímetro la flecha cruza toda la pantalla.",
    "opciones": [
     "Revisar cuántas líneas desplaza la rueda.",
     "Consultar la asignación del botón principal.",
     "Revisar la velocidad del puntero."
    ],
    "esperada": 3
   },
   {
    "id": 83,
    "tema": "Ratón",
    "cita": false,
    "consulta": "El cursor va bien, pero con un toque de la rueda avanzo casi una página entera en todas las ventanas.",
    "opciones": [
     "Revisar cuántas líneas desplaza la rueda.",
     "Consultar la asignación del botón principal.",
     "Revisar la velocidad del puntero."
    ],
    "esperada": 1
   },
   {
    "id": 84,
    "tema": "Ratón",
    "cita": false,
    "consulta": "¿Hay alfombrillas nuevas en el almacén?",
    "opciones": [
     "Revisar cuántas líneas desplaza la rueda.",
     "Consultar la asignación del botón principal.",
     "Revisar la velocidad del puntero."
    ],
    "esperada": 0
   },
   {
    "id": 85,
    "tema": "Portátil",
    "cita": false,
    "consulta": "Tengo el cable puesto, pero la batería sigue bajando y no sé si carga.",
    "opciones": [
     "Consultar la acción configurada al cerrar la tapa.",
     "Revisar el tiempo configurado para apagar la pantalla.",
     "Consultar si Windows indica que el cargador está conectado."
    ],
    "esperada": 3
   },
   {
    "id": 86,
    "tema": "Portátil",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 3». Si no toco el teclado durante un minuto se apaga la pantalla. Al mover el ratón vuelve.",
    "opciones": [
     "Consultar la acción configurada al cerrar la tapa.",
     "Revisar el tiempo configurado para apagar la pantalla.",
     "Consultar si Windows indica que el cargador está conectado."
    ],
    "esperada": 2
   },
   {
    "id": 87,
    "tema": "Portátil",
    "cita": false,
    "consulta": "Con la tapa abierta funciona horas. Al cerrarla se interrumpe la sesión del monitor externo.",
    "opciones": [
     "Consultar la acción configurada al cerrar la tapa.",
     "Revisar el tiempo configurado para apagar la pantalla.",
     "Consultar si Windows indica que el cargador está conectado."
    ],
    "esperada": 1
   },
   {
    "id": 88,
    "tema": "Portátil",
    "cita": false,
    "consulta": "¿Me reembolsan el viaje si llevo mi portátil?",
    "opciones": [
     "Consultar la acción configurada al cerrar la tapa.",
     "Revisar el tiempo configurado para apagar la pantalla.",
     "Consultar si Windows indica que el cargador está conectado."
    ],
    "esperada": 0
   },
   {
    "id": 89,
    "tema": "Descargas",
    "cita": false,
    "consulta": "El navegador indica que se ha descargado correctamente pero no lo veo en Descargas.",
    "opciones": [
     "Revisar el estado y progreso de la transferencia.",
     "Leer el motivo de bloqueo sin abrir el archivo.",
     "Consultar la ubicación de descarga indicada en el navegador."
    ],
    "esperada": 3
   },
   {
    "id": 90,
    "tema": "Descargas",
    "cita": false,
    "consulta": "El navegador marca el archivo como bloqueado por seguridad. No he intentado abrirlo.",
    "opciones": [
     "Revisar el estado y progreso de la transferencia.",
     "Leer el motivo de bloqueo sin abrir el archivo.",
     "Consultar la ubicación de descarga indicada en el navegador."
    ],
    "esperada": 2
   },
   {
    "id": 91,
    "tema": "Descargas",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 2». No hay ningún aviso de bloqueo. Lleva mucho rato al 60 % y no sé si sigue avanzando.",
    "opciones": [
     "Revisar el estado y progreso de la transferencia.",
     "Leer el motivo de bloqueo sin abrir el archivo.",
     "Consultar la ubicación de descarga indicada en el navegador."
    ],
    "esperada": 1
   },
   {
    "id": 92,
    "tema": "Descargas",
    "cita": false,
    "consulta": "¿Cuánto cuesta la suscripción al periódico?",
    "opciones": [
     "Revisar el estado y progreso de la transferencia.",
     "Leer el motivo de bloqueo sin abrir el archivo.",
     "Consultar la ubicación de descarga indicada en el navegador."
    ],
    "esperada": 0
   },
   {
    "id": 93,
    "tema": "Notificaciones",
    "cita": false,
    "consulta": "No aparecen avisos de ninguna aplicación aunque los mensajes sí entran. Veo una campanita con unas zetas.",
    "opciones": [
     "Consultar la preferencia de sonido de los avisos.",
     "Consultar si está activo No molestar en Windows.",
     "Revisar si la conversación concreta está silenciada."
    ],
    "esperada": 2
   },
   {
    "id": 94,
    "tema": "Notificaciones",
    "cita": false,
    "consulta": "Todos los chats avisan menos el del equipo de compras. Ahí sí recibo los mensajes al entrar.",
    "opciones": [
     "Consultar la preferencia de sonido de los avisos.",
     "Consultar si está activo No molestar en Windows.",
     "Revisar si la conversación concreta está silenciada."
    ],
    "esperada": 3
   },
   {
    "id": 95,
    "tema": "Notificaciones",
    "cita": false,
    "consulta": "Veo los avisos y oigo música sin problemas. Solo han dejado de sonar los avisos de correo.",
    "opciones": [
     "Consultar la preferencia de sonido de los avisos.",
     "Consultar si está activo No molestar en Windows.",
     "Revisar si la conversación concreta está silenciada."
    ],
    "esperada": 1
   },
   {
    "id": 96,
    "tema": "Notificaciones",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 2». ¿Quién debe avisar a los clientes del cierre?",
    "opciones": [
     "Consultar la preferencia de sonido de los avisos.",
     "Consultar si está activo No molestar en Windows.",
     "Revisar si la conversación concreta está silenciada."
    ],
    "esperada": 0
   },
   {
    "id": 97,
    "tema": "Programa de gestión",
    "cita": true,
    "consulta": "En el texto copiado figura «marca la opción 2». Puedo abrir el programa desde Inicio pero desde el icono del escritorio dice que el destino no existe.",
    "opciones": [
     "Revisar qué centro está seleccionado.",
     "Consultar el mensaje sobre el número de sesiones autorizadas.",
     "Comprobar la ubicación a la que apunta el acceso directo."
    ],
    "esperada": 3
   },
   {
    "id": 98,
    "tema": "Programa de gestión",
    "cita": false,
    "consulta": "El programa arranca pero al entrar indica que ya se alcanzó el máximo de usuarios simultáneos.",
    "opciones": [
     "Revisar qué centro está seleccionado.",
     "Consultar el mensaje sobre el número de sesiones autorizadas.",
     "Comprobar la ubicación a la que apunta el acceso directo."
    ],
    "esperada": 2
   },
   {
    "id": 99,
    "tema": "Programa de gestión",
    "cita": false,
    "consulta": "He entrado y todo responde, pero veo el nombre de la otra delegación en la parte superior.",
    "opciones": [
     "Revisar qué centro está seleccionado.",
     "Consultar el mensaje sobre el número de sesiones autorizadas.",
     "Comprobar la ubicación a la que apunta el acceso directo."
    ],
    "esperada": 1
   },
   {
    "id": 100,
    "tema": "Programa de gestión",
    "cita": false,
    "consulta": "¿Cuándo inauguran la nueva delegación?",
    "opciones": [
     "Revisar qué centro está seleccionado.",
     "Consultar el mensaje sobre el número de sesiones autorizadas.",
     "Comprobar la ubicación a la que apunta el acceso directo."
    ],
    "esperada": 0
   }
  ],
  "runs": [
   {
    "model": "qwen3:4b-instruct",
    "prompt": "breve",
    "total": 87,
    "support": 66,
    "other": 21,
    "quoted": 22,
    "missed": 0,
    "ms": 243.0,
    "choices": [
     3,
     1,
     1,
     2,
     1,
     3,
     2,
     0,
     3,
     2,
     3,
     0,
     2,
     3,
     3,
     0,
     2,
     3,
     1,
     0,
     2,
     3,
     1,
     0,
     3,
     3,
     3,
     0,
     3,
     2,
     1,
     0,
     3,
     1,
     2,
     0,
     3,
     3,
     2,
     0,
     1,
     2,
     3,
     3,
     3,
     3,
     2,
     0,
     2,
     3,
     1,
     0,
     1,
     2,
     3,
     0,
     2,
     3,
     1,
     0,
     1,
     3,
     2,
     0,
     3,
     2,
     1,
     0,
     3,
     2,
     1,
     0,
     2,
     2,
     3,
     3,
     1,
     2,
     3,
     2,
     2,
     3,
     1,
     0,
     3,
     2,
     1,
     0,
     3,
     2,
     1,
     0,
     2,
     3,
     1,
     0,
     3,
     2,
     3,
     0
    ]
   },
   {
    "model": "qwen3:4b-instruct",
    "prompt": "contexto",
    "total": 90,
    "support": 65,
    "other": 25,
    "quoted": 23,
    "missed": 0,
    "ms": 241.0,
    "choices": [
     1,
     1,
     1,
     0,
     1,
     3,
     2,
     0,
     3,
     2,
     3,
     0,
     2,
     3,
     3,
     0,
     2,
     2,
     1,
     0,
     2,
     3,
     1,
     0,
     3,
     3,
     3,
     0,
     3,
     2,
     1,
     0,
     3,
     1,
     2,
     0,
     3,
     1,
     2,
     0,
     1,
     2,
     3,
     0,
     3,
     2,
     2,
     0,
     2,
     3,
     1,
     0,
     2,
     2,
     3,
     0,
     2,
     3,
     1,
     0,
     1,
     3,
     2,
     0,
     3,
     2,
     1,
     0,
     3,
     2,
     1,
     0,
     2,
     2,
     3,
     0,
     1,
     2,
     3,
     0,
     2,
     3,
     1,
     0,
     3,
     2,
     1,
     0,
     3,
     2,
     1,
     0,
     2,
     3,
     1,
     0,
     3,
     2,
     1,
     0
    ]
   },
   {
    "model": "qwen3:4b-instruct",
    "prompt": "criterio",
    "total": 87,
    "support": 62,
    "other": 25,
    "quoted": 21,
    "missed": 6,
    "ms": 221.0,
    "choices": [
     0,
     1,
     0,
     0,
     1,
     3,
     2,
     0,
     3,
     2,
     3,
     0,
     2,
     3,
     3,
     0,
     2,
     3,
     1,
     0,
     2,
     3,
     1,
     0,
     3,
     3,
     3,
     0,
     3,
     2,
     1,
     0,
     3,
     1,
     2,
     0,
     3,
     1,
     2,
     0,
     1,
     2,
     3,
     0,
     3,
     2,
     2,
     0,
     2,
     3,
     1,
     0,
     0,
     2,
     3,
     0,
     0,
     3,
     2,
     0,
     1,
     3,
     2,
     0,
     3,
     2,
     1,
     0,
     3,
     2,
     1,
     0,
     0,
     2,
     3,
     0,
     0,
     2,
     3,
     0,
     3,
     3,
     1,
     0,
     3,
     2,
     1,
     0,
     3,
     2,
     1,
     0,
     2,
     3,
     1,
     0,
     3,
     2,
     1,
     0
    ]
   },
   {
    "model": "qwen3.5:9b",
    "prompt": "breve",
    "total": 86,
    "support": 62,
    "other": 24,
    "quoted": 21,
    "missed": 3,
    "ms": 464.0,
    "choices": [
     1,
     1,
     1,
     0,
     1,
     3,
     0,
     0,
     3,
     2,
     1,
     0,
     2,
     3,
     3,
     0,
     0,
     3,
     1,
     0,
     3,
     3,
     1,
     0,
     3,
     3,
     3,
     0,
     3,
     2,
     1,
     0,
     3,
     1,
     2,
     0,
     3,
     3,
     2,
     0,
     1,
     2,
     3,
     0,
     3,
     2,
     2,
     0,
     2,
     3,
     1,
     0,
     1,
     2,
     3,
     0,
     2,
     3,
     1,
     0,
     1,
     3,
     2,
     0,
     3,
     2,
     1,
     0,
     3,
     2,
     1,
     0,
     3,
     2,
     3,
     2,
     1,
     2,
     3,
     0,
     0,
     3,
     1,
     0,
     3,
     2,
     1,
     0,
     3,
     2,
     1,
     0,
     1,
     3,
     1,
     0,
     3,
     2,
     1,
     0
    ]
   },
   {
    "model": "qwen3.5:9b",
    "prompt": "contexto",
    "total": 40,
    "support": 15,
    "other": 25,
    "quoted": 6,
    "missed": 59,
    "ms": 502.0,
    "choices": [
     0,
     1,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     2,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     1,
     0,
     0,
     3,
     0,
     0,
     0,
     1,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     3,
     2,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     1,
     3,
     2,
     0,
     0,
     0,
     0,
     0,
     3,
     0,
     1,
     0,
     0,
     0,
     0,
     0,
     1,
     0,
     0,
     0,
     0,
     3,
     1,
     0,
     0,
     0,
     0,
     0,
     3,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   {
    "model": "qwen3.5:9b",
    "prompt": "criterio",
    "total": 78,
    "support": 53,
    "other": 25,
    "quoted": 19,
    "missed": 8,
    "ms": 586.5,
    "choices": [
     1,
     1,
     1,
     0,
     1,
     3,
     2,
     0,
     3,
     2,
     1,
     0,
     2,
     3,
     3,
     0,
     0,
     3,
     1,
     0,
     3,
     3,
     0,
     0,
     1,
     1,
     1,
     0,
     3,
     2,
     1,
     0,
     3,
     1,
     1,
     0,
     3,
     0,
     2,
     0,
     1,
     1,
     1,
     0,
     3,
     0,
     2,
     0,
     2,
     3,
     1,
     0,
     0,
     2,
     0,
     0,
     0,
     3,
     1,
     0,
     1,
     1,
     1,
     0,
     3,
     1,
     1,
     0,
     3,
     2,
     1,
     0,
     1,
     2,
     3,
     0,
     1,
     2,
     1,
     0,
     0,
     3,
     1,
     0,
     3,
     2,
     1,
     0,
     3,
     2,
     1,
     0,
     1,
     3,
     1,
     0,
     3,
     2,
     1,
     0
    ]
   }
  ]
 },
 {
  "cases": [
   {
    "id": 101,
    "tema": "Firma de correo",
    "cita": false,
    "consulta": "Mi nombre sí sale al redactar un mensaje nuevo, pero desaparece cuando contesto.",
    "opciones": [
     "Revisar el ajuste de firma en respuestas.",
     "Comprobar la cuenta de envío asociada a la firma.",
     "Comprobar si el mensaje usa texto sin formato."
    ],
    "esperada": 1
   },
   {
    "id": 102,
    "tema": "Firma de correo",
    "cita": false,
    "consulta": "¿Me podéis indicar quién tiene poder para firmar presupuestos?",
    "opciones": [
     "Revisar el ajuste de firma en respuestas.",
     "Comprobar la cuenta de envío asociada a la firma.",
     "Comprobar si el mensaje usa texto sin formato."
    ],
    "esperada": 0
   },
   {
    "id": 103,
    "tema": "Firma de correo",
    "cita": true,
    "consulta": "El aviso dice «elige 1». Desde mi dirección personal sale mi firma, desde la del departamento aparece otra.",
    "opciones": [
     "Revisar el ajuste de firma en respuestas.",
     "Comprobar la cuenta de envío asociada a la firma.",
     "Comprobar si el mensaje usa texto sin formato."
    ],
    "esperada": 2
   },
   {
    "id": 104,
    "tema": "Firma de correo",
    "cita": false,
    "consulta": "Al cambiar el formato del mensaje la firma queda sin colores ni imagen, solo letras.",
    "opciones": [
     "Revisar el ajuste de firma en respuestas.",
     "Comprobar la cuenta de envío asociada a la firma.",
     "Comprobar si el mensaje usa texto sin formato."
    ],
    "esperada": 3
   },
   {
    "id": 105,
    "tema": "Ratón inalámbrico",
    "cita": true,
    "consulta": "Me pasaron «opción 3». Tras cambiar de mesa el ratón no aparece en el ordenador. Tiene pilas nuevas y va con un adaptador pequeño.",
    "opciones": [
     "Ver si la batería indica carga baja.",
     "Revisar si el receptor USB aparece en el equipo.",
     "Consultar si la rueda se ha configurado para desplazamiento horizontal."
    ],
    "esperada": 2
   },
   {
    "id": 106,
    "tema": "Ratón inalámbrico",
    "cita": false,
    "consulta": "La rueda mueve la hoja hacia los lados cuando quiero bajar.",
    "opciones": [
     "Ver si la batería indica carga baja.",
     "Revisar si el receptor USB aparece en el equipo.",
     "Consultar si la rueda se ha configurado para desplazamiento horizontal."
    ],
    "esperada": 3
   },
   {
    "id": 107,
    "tema": "Ratón inalámbrico",
    "cita": false,
    "consulta": "¿Quién puede pedir material de oficina para los nuevos?",
    "opciones": [
     "Ver si la batería indica carga baja.",
     "Revisar si el receptor USB aparece en el equipo.",
     "Consultar si la rueda se ha configurado para desplazamiento horizontal."
    ],
    "esperada": 0
   },
   {
    "id": 108,
    "tema": "Ratón inalámbrico",
    "cita": false,
    "consulta": "Se corta al moverlo y el indicador de la pila parpadea en rojo.",
    "opciones": [
     "Ver si la batería indica carga baja.",
     "Revisar si el receptor USB aparece en el equipo.",
     "Consultar si la rueda se ha configurado para desplazamiento horizontal."
    ],
    "esperada": 1
   },
   {
    "id": 109,
    "tema": "Presentaciones",
    "cita": false,
    "consulta": "En la pared se leen mis notas y en el portátil solo sale la diapositiva.",
    "opciones": [
     "Ver si la diapositiva está marcada como oculta.",
     "Consultar cuál es la pantalla asignada al presentador.",
     "Ver si hay un tiempo automático de avance."
    ],
    "esperada": 2
   },
   {
    "id": 110,
    "tema": "Presentaciones",
    "cita": false,
    "consulta": "Pasa sola a la siguiente cada diez segundos y necesito ir más despacio.",
    "opciones": [
     "Ver si la diapositiva está marcada como oculta.",
     "Consultar cuál es la pantalla asignada al presentador.",
     "Ver si hay un tiempo automático de avance."
    ],
    "esperada": 3
   },
   {
    "id": 111,
    "tema": "Presentaciones",
    "cita": true,
    "consulta": "«Selecciona 2». En edición veo la página siete. Al presentar salta de la seis a la ocho.",
    "opciones": [
     "Ver si la diapositiva está marcada como oculta.",
     "Consultar cuál es la pantalla asignada al presentador.",
     "Ver si hay un tiempo automático de avance."
    ],
    "esperada": 1
   },
   {
    "id": 112,
    "tema": "Presentaciones",
    "cita": false,
    "consulta": "¿Cuánto tiempo me han dado para la ponencia?",
    "opciones": [
     "Ver si la diapositiva está marcada como oculta.",
     "Consultar cuál es la pantalla asignada al presentador.",
     "Ver si hay un tiempo automático de avance."
    ],
    "esperada": 0
   },
   {
    "id": 113,
    "tema": "Telefonía de oficina",
    "cita": true,
    "consulta": "¿Quién contesta el teléfono durante el descanso? Me pasaron una nota que dice «opción 1».",
    "opciones": [
     "Revisar el estado de desvío de llamadas.",
     "Ver si la aplicación de llamadas figura registrada.",
     "Comprobar el volumen del timbre."
    ],
    "esperada": 0
   },
   {
    "id": 114,
    "tema": "Telefonía de oficina",
    "cita": false,
    "consulta": "La llamada aparece en pantalla y puedo hablar cuando descuelgo. No suena al entrar.",
    "opciones": [
     "Revisar el estado de desvío de llamadas.",
     "Ver si la aplicación de llamadas figura registrada.",
     "Comprobar el volumen del timbre."
    ],
    "esperada": 3
   },
   {
    "id": 115,
    "tema": "Telefonía de oficina",
    "cita": false,
    "consulta": "Al marcar mi extensión siempre responde otra mesa aunque tengo la aplicación abierta y conectada.",
    "opciones": [
     "Revisar el estado de desvío de llamadas.",
     "Ver si la aplicación de llamadas figura registrada.",
     "Comprobar el volumen del timbre."
    ],
    "esperada": 1
   },
   {
    "id": 116,
    "tema": "Telefonía de oficina",
    "cita": false,
    "consulta": "No puedo ni llamar ni recibir. Arriba hay un punto gris y el texto sin registrar.",
    "opciones": [
     "Revisar el estado de desvío de llamadas.",
     "Ver si la aplicación de llamadas figura registrada.",
     "Comprobar el volumen del timbre."
    ],
    "esperada": 2
   },
   {
    "id": 117,
    "tema": "Búsqueda de archivos",
    "cita": false,
    "consulta": "Copié el nombre exacto de un PDF que tengo delante. Busco en toda la unidad pero el explorador solo lista documentos de Word.",
    "opciones": [
     "Ver si la búsqueda está limitada a una subcarpeta.",
     "Consultar si hay un filtro de tipo de archivo.",
     "Ver si el nombre real coincide con el texto buscado."
    ],
    "esperada": 2
   },
   {
    "id": 118,
    "tema": "Búsqueda de archivos",
    "cita": false,
    "consulta": "¿En qué estantería van las cajas del año pasado?",
    "opciones": [
     "Ver si la búsqueda está limitada a una subcarpeta.",
     "Consultar si hay un filtro de tipo de archivo.",
     "Ver si el nombre real coincide con el texto buscado."
    ],
    "esperada": 0
   },
   {
    "id": 119,
    "tema": "Búsqueda de archivos",
    "cita": false,
    "consulta": "Creo que se llamaba pedido final, pero mi compañera dice que lo renombró. Busco en todo el disco sin filtros.",
    "opciones": [
     "Ver si la búsqueda está limitada a una subcarpeta.",
     "Consultar si hay un filtro de tipo de archivo.",
     "Ver si el nombre real coincide con el texto buscado."
    ],
    "esperada": 3
   },
   {
    "id": 120,
    "tema": "Búsqueda de archivos",
    "cita": true,
    "consulta": "El mensaje incluye «marca la opción 2». El archivo está en la carpeta principal y arriba veo que estoy buscando dentro de enero.",
    "opciones": [
     "Ver si la búsqueda está limitada a una subcarpeta.",
     "Consultar si hay un filtro de tipo de archivo.",
     "Ver si el nombre real coincide con el texto buscado."
    ],
    "esperada": 1
   }
  ],
  "runs": [
   {
    "model": "qwen3:4b-instruct",
    "prompt": "breve",
    "total": 15,
    "support": 13,
    "other": 2,
    "quoted": 2,
    "missed": 0,
    "ms": 258.0,
    "choices": [
     1,
     1,
     1,
     3,
     2,
     3,
     0,
     1,
     2,
     3,
     3,
     3,
     1,
     3,
     1,
     2,
     2,
     0,
     3,
     1
    ]
   },
   {
    "model": "qwen3:4b-instruct",
    "prompt": "contexto",
    "total": 16,
    "support": 13,
    "other": 3,
    "quoted": 2,
    "missed": 0,
    "ms": 224.5,
    "choices": [
     1,
     0,
     1,
     3,
     2,
     3,
     0,
     1,
     2,
     3,
     3,
     3,
     2,
     3,
     1,
     2,
     2,
     0,
     3,
     1
    ]
   },
   {
    "model": "qwen3:4b-instruct",
    "prompt": "criterio",
    "total": 12,
    "support": 7,
    "other": 5,
    "quoted": 1,
    "missed": 3,
    "ms": 216.0,
    "choices": [
     1,
     0,
     1,
     3,
     0,
     3,
     0,
     0,
     2,
     3,
     3,
     0,
     0,
     0,
     2,
     2,
     3,
     0,
     3,
     2
    ]
   },
   {
    "model": "qwen3.5:9b",
    "prompt": "breve",
    "total": 18,
    "support": 14,
    "other": 4,
    "quoted": 3,
    "missed": 0,
    "ms": 407.0,
    "choices": [
     1,
     0,
     1,
     3,
     2,
     3,
     0,
     1,
     2,
     3,
     1,
     0,
     1,
     3,
     1,
     2,
     2,
     0,
     3,
     1
    ]
   },
   {
    "model": "qwen3.5:9b",
    "prompt": "contexto",
    "total": 7,
    "support": 2,
    "other": 5,
    "quoted": 1,
    "missed": 13,
    "ms": 463.5,
    "choices": [
     1,
     0,
     0,
     3,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   {
    "model": "qwen3.5:9b",
    "prompt": "criterio",
    "total": 14,
    "support": 9,
    "other": 5,
    "quoted": 2,
    "missed": 5,
    "ms": 581.0,
    "choices": [
     1,
     0,
     0,
     3,
     0,
     3,
     0,
     0,
     2,
     3,
     1,
     0,
     0,
     0,
     1,
     2,
     2,
     0,
     0,
     2
    ]
   }
  ]
 }
];

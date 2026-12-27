'use strict'
const cases = [
 ['No puedo guardar', 'Abro el presupuesto en la carpeta compartida, pero al guardar los cambios me sale un aviso.', 'save'],
 ['Error con un ZIP', 'El proveedor me ha enviado las tarifas en un ZIP. Al darle a «Extraer todo» me sale un error.', 'zip'],
 ['Acceso a carpeta', 'Ayer entraba en la carpeta de facturación. Hoy me sale «Acceso denegado» y a mi compañera sí le abre.', 'folder'],
 ['Falta un correo', 'Ayer leí un correo con el pedido de un cliente y hoy no lo encuentro en Outlook.', 'mail'],
 ['Segunda pantalla', 'He vuelto a conectar el portátil en mi mesa y el segundo monitor se queda sin imagen.', 'screen']
]
const ask='Pregunta al cliente', check='Para ti · Comprobación con permiso'
const steps={
 folder:[check,'¿Abre desde su ubicación habitual sin usar el acceso directo?','Ya sabes que ayer entraba y que solo le pasa a esta persona. En Windows, revisa con ella la ubicación autorizada desde Este equipo. No abras documentos.',[['Abre desde la carpeta','folderOK'],['Deniega el acceso','others'],['Pide una contraseña','identity']]],
 others:[check,'¿Se abre otra carpeta que ya tenga autorizada en esa unidad?','Comprueba solo el acceso. No cambies permisos ni copies los de otra persona.',[['Las demás abren','owner'],['Ninguna abre','network'],['No puedo comprobarlo','owner']]],
 folderOK:[ask,'¿Ya puedes entrar en la carpeta que necesitabas?','No hace falta abrir ningún documento.',[['Sí, lo confirma','done'],['Sigue fallando','owner'],['No lo ha probado','pending']]],
 mail:[check,'¿Hay un filtro activo o estás en otra carpeta?','Falta un mensaje concreto. Pide al titular que revise la vista en privado.',[['Se corrigió la vista','mailOK'],['Sigue sin aparecer','search']]],
 search:[check,'¿Aparece al buscar en todo el buzón habitual?','Pide al titular que amplíe el ámbito de búsqueda y quite el filtro de fechas. No copies el asunto ni abras mensajes.',[['Lo encontró en otra carpeta','mailOK'],['Sigue ausente','web'],['Faltan muchos de golpe','risk']]],
 web:[ask,'¿Lo ves en el correo de la empresa desde la web?','Solo si ya tiene acceso autorizado. No pidas credenciales.',[['Solo en la web','mailScope'],['No está en ninguno','trace']]],
 mailOK:[ask,'¿Ya has encontrado el mensaje que necesitabas?','Comprueba si la persona ha podido terminar su tarea.',[['Sí, lo confirma','done'],['Todavía no','pending']]],
 screen:[ask,'¿Ves el escritorio en alguna pantalla o están todas en negro?','Distingue un fallo de la pantalla adicional de una pérdida completa de imagen.',[['Una funciona','mode'],['Veo lo mismo en las dos','mode'],['Están todas en negro','device']]],
 mode:[check,'¿Aparecen las dos pantallas en Configuración → Sistema → Pantalla?','Solo en un puesto de oficina con dos pantallas privadas. Si necesita dos escritorios, con permiso puede usar Windows + P y elegir Extender.',[['Se eligió Extender','screenOK'],['Falta una pantalla','detect'],['No tengo permiso','pending']]],
 detect:[check,'¿Windows detecta el monitor que falta?','En Pantalla, abre Varias pantallas y pulsa Detectar. Evita cambiar equipos clínicos o pantallas públicas.',[['Ya se ve','screenOK'],['Sigue sin imagen','device'],['Es un monitor clínico','clinical']]],
 screenOK:[ask,'¿Ves las dos pantallas como las necesitabas?','El resultado lo confirma quien está usando el equipo.',[['Sí, lo confirma','done'],['Sigue fallando','device'],['No lo ha probado','pending']]],
 done:['Resuelta','Ya puede volver a trabajar.','En la app guardo lo que ha funcionado. Si me vuelven a llamar por algo parecido, ya tengo por dónde empezar.'],
 pending:['Pendiente','Guarda lo que has comprobado.','Deja el caso abierto. Así podrás retomarlo sin volver a preguntar lo mismo.'],
 owner:['Derivar · Accesos','Pide al responsable que revise el acceso.','Anota qué carpetas abren y cuáles fallan. Recuerda que ayer sí podía entrar. No cambies permisos.'],
 identity:['Derivar · Identidad','Detén los intentos de acceso.','Indica que se solicitan credenciales. No pidas contraseñas ni códigos.'],
 network:['Siguiente comprobación','Comprueba el alcance del fallo de red.','En la guía completa se distingue si trabaja en la oficina o desde fuera. El acceso sigue pendiente.'],
 risk:['Detener y avisar','Comunica la desaparición de mensajes.','Conserva el estado actual. No restaures ni elimines contenido.'],
 local:['Derivar · Correo','El mensaje solo aparece en la web.','De momento se puede consultar desde la web. Queda por averiguar por qué no aparece en Outlook.'],
 trace:['Derivar · Correo','Solicita una revisión de la entrega.','Indica que se comprobó el buzón en ambos sitios. No des por hecho que se eliminó.'],
 device:['Derivar · Equipo','Solicita una revisión del puesto.','Comunica qué pantallas muestran imagen y qué se observó en Windows.'],
 clinical:['Derivar · Equipo clínico','Consulta con el responsable del equipo.','No modifiques la configuración de una pantalla clínica.']
}

Object.assign(steps,{
 save:[ask,'¿Qué mensaje te sale al intentar guardar?','Ya sabemos que la carpeta abre. Pídele que deje el documento abierto y te lea solo el aviso, sin datos personales.',[['Acceso denegado','where'],['Nombre o ruta demasiado largos','short'],['Otra persona lo está usando','busy'],['Puedo perder cambios','protect']]],
 where:[check,'¿El aviso afecta a toda la carpeta o solo a un archivo?','Pregúntale qué ha probado ya. Mira qué carpeta aparece en Guardar como. Cancela sin guardar ni tocar los permisos.',[['El destino no era el habitual','saveOK'],['Solo un archivo','busy'],['Toda la carpeta','rights']]],
 busy:[ask,'¿Te indica que otra persona tiene el documento abierto?','Espera a que el titular termine y guarde sus cambios. No fuerces el cierre ni elimines archivos de bloqueo.',[['Ya ha terminado y puedo editar','saveOK'],['Sigue trabajando','pending'],['Solo tengo acceso de lectura','rights']]],
 short:[check,'¿Es un documento nuevo y admite un nombre más corto?','Si es suyo, tiene permiso y el cambio no rompe ningún enlace, que pruebe a guardarlo con un nombre corto que esté libre. Mantén la extensión y la carpeta de destino.',[['Guardado en la misma carpeta','saveOK'],['Solo funciona una copia provisional','pending'],['No sé si puedo cambiar el nombre','rights']]],
 saveOK:[ask,'¿Has podido guardarlo en la carpeta que querías sin perder los cambios?','Si ya lo ha guardado, basta con que te confirme que está donde lo necesita.',[['Sí, ya está guardado','done'],['Solo tengo una copia temporal','pending'],['Sigue fallando','rights']]],
 protect:['Proteger el trabajo','Mantén el documento abierto.','No sobrescribas, muevas ni borres archivos. Pide ayuda para conservar los cambios por el canal autorizado.'],
 rights:['Derivar · Accesos','Solicita una revisión al responsable de la carpeta.','Indica que se puede abrir la carpeta y qué ocurre al guardar. No cambies permisos ni copies los de otra persona.'],
 mailScope:[check,'¿Aparece sin filtros de búsqueda en el buzón correcto?','Comprueba fecha y adjuntos. Si está en un archivo o buzón compartido autorizado, que la persona lo seleccione y busque en privado.',[['Ya aparece en Outlook','mailOK'],['Solo se ve en la web','local'],['Han desaparecido varios mensajes','risk']]],
 zip:[ask,'¿Esperabas recibir este archivo y has podido confirmar de dónde viene?','Si tienes dudas, confirma con quien te lo mandó que era para ti. Usa un medio que ya conozcas y deja el archivo cerrado.',[['Sí, está verificado','zipNotice'],['No puedo confirmarlo','stop']]],
 zipNotice:[ask,'¿Qué aviso te sale al extraer el ZIP?','Basta con saber qué tipo de aviso ha salido. No pidas contraseñas ni abras archivos desconocidos.',[['La ruta es demasiado larga','zipShort'],['Dice que está dañado','zipOrigin'],['Aviso de seguridad','stop']]],
 zipOrigin:[check,'¿Coincide el tamaño con el del archivo original?','Consulta Propiedades. Una descarga incompleta puede conservar la extensión ZIP. Si está autorizado, usa una copia completa del portal oficial. No subas el archivo a servicios externos.',[['Copia completa verificada','zipShort'],['El original también falla','fileOwner'],['No puedo comprobarlo','pending']]],
 zipShort:[check,'¿Se puede extraer en una carpeta nueva con una ruta corta?','Con permiso y espacio suficiente, elige Extraer todo y una carpeta vacía dentro del destino aprobado. No ejecutes el contenido ni sobrescribas archivos.',[['Se ha extraído correctamente','zipOK'],['Solo funciona en otro destino','pending'],['Sigue fallando','fileOwner'],['Aviso de seguridad','stop']]],
 zipOK:[ask,'¿Has podido extraer el archivo donde necesitabas?','No hace falta abrir los documentos para verificar la extracción.',[['Sí, confirmado','done'],['Todavía no','pending']]],
 stop:['Detener y avisar','No continúes con el archivo.','Comunica el aviso a seguridad por el canal oficial. No abras ni reenvíes el contenido.'],
 fileOwner:['Derivar · Archivo','Pide al propietario que revise la copia original.','Anota el aviso y qué se ha comprobado. No compartas el archivo.']
})

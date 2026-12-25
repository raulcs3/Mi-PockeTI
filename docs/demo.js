'use strict'
const cases = [
 ['Carpeta', 'Solo me pasa a mí. Me sale acceso denegado en la carpeta compartida. Ayer entraba.', 'folder'],
 ['Correo', 'No encuentro un correo concreto de ayer.', 'mail'],
 ['Monitor', 'No se ve el segundo monitor.', 'screen']
]
const ask='Pregunta al cliente', check='Para ti · Comprobación con permiso'
const steps={
 folder:[check,'¿Abre desde su ubicación habitual sin usar el acceso directo?','Ya sabes que ayer entraba y que solo le pasa a esta persona. En Windows, revisa con ella la ubicación autorizada desde Este equipo. No abras documentos.',[['Abre desde la carpeta','folderOK'],['Deniega el acceso','others'],['Pide una contraseña','identity']]],
 others:[check,'¿Se abre otra carpeta que ya tenga autorizada en esa unidad?','Comprueba solo el acceso. No cambies permisos ni copies los de otra persona.',[['Las demás abren','owner'],['Ninguna abre','network'],['No puedo comprobarlo','owner']]],
 folderOK:[ask,'¿Ya puedes entrar en la carpeta que necesitabas?','No hace falta abrir ningún documento.',[['Sí, lo confirma','done'],['Sigue fallando','owner'],['No lo ha probado','pending']]],
 mail:[check,'¿Hay un filtro activo o estás en otra carpeta?','Falta un mensaje concreto. Pide al titular que revise la vista en privado.',[['Se corrigió la vista','mailOK'],['Sigue sin aparecer','search']]],
 search:[check,'¿Aparece al buscar en todo el buzón habitual?','Pide al titular que amplíe el ámbito de búsqueda y quite el filtro de fechas. No copies el asunto ni abras mensajes.',[['Lo encontró en otra carpeta','mailOK'],['Sigue ausente','web'],['Faltan muchos de golpe','risk']]],
 web:[ask,'¿Lo ves en el correo de la empresa desde la web?','Solo si ya tiene acceso autorizado. No pidas credenciales.',[['Solo en la web','local'],['No está en ninguno','trace']]],
 mailOK:[ask,'¿Ya has encontrado el mensaje que necesitabas?','Comprueba si la persona ha podido terminar su tarea.',[['Sí, lo confirma','done'],['Todavía no','pending']]],
 screen:[ask,'¿Ves el escritorio en alguna pantalla o están todas en negro?','Distingue un fallo de la pantalla adicional de una pérdida completa de imagen.',[['Una funciona','mode'],['Veo lo mismo en las dos','mode'],['Están todas en negro','device']]],
 mode:[check,'¿Aparecen las dos pantallas en Configuración → Sistema → Pantalla?','Solo en un puesto de oficina con dos pantallas privadas. Si necesita dos escritorios, con permiso puede usar Windows + P y elegir Extender.',[['Se eligió Extender','screenOK'],['Falta una pantalla','detect'],['No tengo permiso','pending']]],
 detect:[check,'¿Windows detecta el monitor que falta?','En Pantalla, abre Varias pantallas y pulsa Detectar. Evita cambiar equipos clínicos o pantallas públicas.',[['Ya se ve','screenOK'],['Sigue sin imagen','device'],['Es un monitor clínico','clinical']]],
 screenOK:[ask,'¿Ves las dos pantallas como las necesitabas?','El resultado lo confirma quien está usando el equipo.',[['Sí, lo confirma','done'],['Sigue fallando','device'],['No lo ha probado','pending']]],
 done:['Resuelta','El usuario ha confirmado la recuperación.','En la aplicación completa, esta solución queda disponible como referencia para una llamada similar.'],
 pending:['Pendiente','Guarda lo que has comprobado.','Falta autorización o confirmación. Deja el caso abierto para retomarlo sin repetir las comprobaciones.'],
 owner:['Derivar · Accesos','Pide al responsable que revise el acceso.','Anota si las demás carpetas abren y que ayer funcionaba. No modifiques permisos.'],
 identity:['Derivar · Identidad','Detén los intentos de acceso.','Indica que se solicitan credenciales. No pidas contraseñas ni códigos.'],
 network:['Siguiente comprobación','Comprueba el alcance del fallo de red.','En la guía completa se distingue si trabaja en la oficina o desde fuera. El acceso sigue pendiente.'],
 risk:['Detener y avisar','Comunica la desaparición de mensajes.','Conserva el estado actual. No restaures ni elimines contenido.'],
 local:['Derivar · Correo','El mensaje solo aparece en la web.','La consulta puede continuar por esa vía. El fallo en el programa de escritorio queda abierto.'],
 trace:['Derivar · Correo','Solicita una revisión de la entrega.','Indica que se comprobó el buzón en ambos sitios. No des por hecho que se eliminó.'],
 device:['Derivar · Equipo','Solicita una revisión del puesto.','Comunica qué pantallas muestran imagen y qué se observó en Windows.'],
 clinical:['Derivar · Equipo clínico','Consulta con el responsable del equipo.','No modifiques la configuración de una pantalla clínica.']
}
const el=id=>document.getElementById(id)
let index=0,log=[]
function button(label,fn){
 const b=document.createElement('button')
 b.textContent=label;b.onclick=fn;return b
}
function start(i){index=i;log=[];render()}
function render(){
 const [,quote,first]=cases[index]
 const [role,title,tip,options]=steps[log.at(-1)?.[1]||first]
 Array.from(el('cases').children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))
 el('quote').textContent='«'+quote+'»'
 el('role').textContent=role;el('question').textContent=title;el('tip').textContent=tip
 el('history').textContent=log.map(a=>a[0]).join(' → ')
 el('undo').hidden=el('reset').hidden=!log.length
 el('answers').replaceChildren(...(options?options.map(a=>button(a[0],()=>{log.push(a);render();el('question').focus({preventScroll:true})})):
 [button('Probar otra llamada',()=>start((index+1)%cases.length))]))
}
cases.forEach(([label],i)=>{
 const b=button(label,()=>start(i)),num=document.createElement('i')
 num.textContent='0'+(i+1);b.prepend(num);el('cases').append(b)
})
el('undo').onclick=()=>{log.pop();render()}
el('reset').onclick=()=>start(index)
start(0)

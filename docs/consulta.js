'use strict'
const notices = {
 stop:t('Deja el ejemplo aquí. Si afecta a un equipo clínico o sospechas un incidente de seguridad, sigue el protocolo de tu empresa.', 'Stop here. For clinical equipment or suspected security incidents, follow your organisation’s procedure.'),
 multiple:t('Veo más de un problema. Cuéntame primero qué tarea no puedes terminar.', 'I see more than one issue. Which task is blocked first?'),
 clarify:t('¿Qué intentabas hacer y qué pasó? Por ejemplo, «Entro en la carpeta pero no puedo guardar la factura».', 'What were you trying to do? Try “The folder opens but I can’t save the invoice”.'),
 other:t('Ese caso queda fuera de esta demo. Prueba uno de los cinco ejemplos de abajo.', 'That issue is outside this demo. Try one of the five examples below.')
}
const customTips = {
 save:t('Deja abierto el documento y pide solo el texto del aviso, sin datos personales.','Keep the document open and ask for the warning without personal details.'),
 folder:t('Comprueba con la persona la ubicación autorizada en Este equipo. No abras documentos.','Check the approved location together in This PC. Leave documents closed.'),
 owner:t('Anota qué ubicaciones abren y cuáles fallan. No cambies permisos.','Record which locations open and which fail. Leave permissions unchanged.')
}
const form=el('queryForm')
form.onsubmit=event=>{
 event.preventDefault()
 const text=el('query').value.trim()
 const key=matchCall(text)
 if (notices[key] || !text) {
   start(0)
   el('guide').hidden=true
   el('cases').firstChild.setAttribute('aria-pressed','false')
   el('feedback').textContent=text?notices[key]:notices.clarify
   return
 }
 const topic=({where:'save',short:'save',mode:'screen'})[key]||key
 const label=cases.find(c=>c[2]===topic)[0]
 custom=[label,text,key]
 logs[customIndex]=[]
 start(customIndex)
 el('question').focus({preventScroll:true})
 if(el('answers').getBoundingClientRect().top>innerHeight-60)el('guide').scrollIntoView({block:'start'})
}
el('clear').onclick=()=>{
 el('query').value=''
 logs[customIndex]=[]
 custom=null
 start(0)
 el('query').focus()
}
el('resume').onclick=()=>start(customIndex)

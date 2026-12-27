'use strict'
// A deliberately small matcher for the five public examples. No model or network calls.
function matchCall(input) {
  const q = input.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
    .replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim()
  const has = re => re.test(q)
  if (has(/\b(phishing|sospechos\w*|virus|fraude|ransomware|malware|cifrados|suspicious|hack\w*|robo|unknown sender|remitente desconocido|no reconozco|inicio de sesion|approve a sign in|clinical|clinic[oa]s?|paciente\w*|patient\w*)\b/)) return 'stop'
  const zip = has(/\b(zip|descompr\w+|extraer todo|unzip\w*|compressed folder|archivo comprimido)\b/)
  const save = has(/\b(guardar\w*|guardo|guarda|guardando|grabar|save|saving|salvar|escritura|modificar|write access)\b/)
  const dir = has(/\b(carpeta\w*|unidad compartida|unidad de red|directorio|folder\w*|shared drive|network drive|recurso compartido)\b/)
  const denied = has(/denegad\w*|sin permisos?|no (?:tengo|tiene) permisos?|access denied|permission denied|not allowed|dont have permission/)
  const display = has(/\b(monitor(?:es)?|pantalla\w*|screen\w*|display\w*|hdmi)\b/)
  const dual = has(/\b(otra|otro|dos|segunda|segundo|adicional|extern\w+|auxiliar|2|second|extra|other|both|external|dual|two|hdmi)\b/)
  const mail = has(/\b(correos?|e ?mails?|outlook|mensaje\w*|messages?|inbox|bandeja|mail)\b/)
  const missing = has(/no (?:lo |me |la |me lo )?(?:encuentro|localizo|aparece|veo|esta|sale|doy con)|perdi|desaparec|buscar|no doy|falta un|me falta|echo en falta|missing|disappear|cant (?:find|see|locate)|cannot (?:find|see)|not (?:there|showing)|lost|gone/)
  if (has(/\b(no se enciende|no arranca|no (?:puedo )?enviar|no se envia|no recibo|no llegan|no me llegan|no sincroniza|buzon lleno|disco lleno|espacio en disco|no queda espacio|sin espacio|sin conexion|outbox|send|sending|not receiving|offline|disk full|out of space|mailbox full|password|contrasena|impresora|printer|pantalla azul|blue screen)\b/)) return 'other'
  if (dir && mail && has(/outlook|bandeja/) && !missing && !zip) return 'clarify'
  if (mail && has(/todos los correos|ningun correo|ningun mensaje|all (emails|messages)/)) return 'other'
  const candidates = []
  if (zip && has(/extra|descompr|error|fall|no (puedo|abre|se abre|me deja)|abrir|invalid|unzip|wont open|cant open|cannot open|damaged|corrupt/)) candidates.push('zip')
  if (save && !zip && has(/\bno\b|al guardar|denegad|permiso|aviso|warning|error|fall|imposible|problema|demasiado|en uso|cant|cannot|wont|fail|denied|unable|permission|too long/)) candidates.push('save')
  if (!save && !zip && dir && (denied || has(/no (?:me deja|abre|puedo|se abre|consigo|tengo acceso)|error al (?:entrar|acceder)|cant (access|open)|cannot (access|open)|wont open|locked out/))) candidates.push('folder')
  if (display && dual && has(/\bno\b|sin |negr|apag|duplic|solo |falla|imagen|blank|black|dark|only |same|mirror|not |isnt|doesnt|wont|cant|cannot/)) candidates.push('screen')
  if (mail && missing && !zip && !save && (!dir || has(/bandeja|outlook/)) && !display) candidates.push('mail')
  if (candidates.length!==1) return candidates.length>1?'multiple':(dir||mail||zip||display||save?'clarify':'other')
  const key=candidates[0]
  if (key==='save' && denied) return 'where'
  if (key==='save' && /ruta demasiado larga|nombre demasiado largo|path too long/.test(q)) return 'short'
  if (key==='screen' && /principal (?:se ve|funciona|va bien)|solo (?:funciona|se ve) (?:una|la)|primary (?:works|is fine)|only one works/.test(q)) return 'mode'
  return key
}

if (typeof module !== "undefined") module.exports = matchCall

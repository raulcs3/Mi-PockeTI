'use strict'
const en = new URLSearchParams(location.search).get('lang') === 'en'
const t = (es, english) => en ? english : es
const byId = id => document.getElementById(id)
const set = (id, value) => { byId(id).textContent = value }
const cell = (parent, tag, value) => {
  const item = document.createElement(tag)
  item.textContent = value
  parent.append(item)
  return item
}
document.documentElement.lang = t('es','en')
byId('language').href = t('?lang=en','pruebas.html')
set('language',t('English','Español'))
byId('demo').href = t('index.html','en.html')
byId('method').href = 'https://github.com/raulcs3/Mi-PockeTI/' + t('tree/main/evaluacion/contrastes','blob/main/evaluacion/contrastes/README.en.md')
set('method',t('Método, prompts y datos','Method, prompts and data'))
set('heading',t('¿Qué comprobarías a continuación?', 'What would you check next?'))
set('intro',t('Dos modelos locales recibieron las mismas llamadas ficticias. Podían elegir una de tres comprobaciones o abstenerse. Aquí puedes revisar cada decisión.', 'Two local models received the same fictional calls in Spanish. They could choose one of three checks or abstain. Explore each recorded decision below.'))
set('first',t('100 casos iniciales','100 initial cases'))
set('fresh',t('20 casos nuevos','20 new cases'))
set('explore',t('Revisa una llamada','Inspect a call'))
set('label',t('Caso','Case'))
set('hint',t('El 0 indica que el modelo se abstuvo. La respuesta esperada se fijó antes de ejecutar la prueba.', '0 means the model abstained. Expected answers were set in advance. The original inputs and options are in Spanish.'))
const names = [t('Breve','Short'),t('Contexto','Context'),t('Criterio','Criterion')]
function table(id, labels){
  const table=byId(id)
  table.replaceChildren()
  const row=table.createTHead().insertRow()
  labels.forEach(label=>cell(row,'th',label).scope='col')
  return table.createTBody()
}
function renderCase(data){
  const i=byId('case').selectedIndex
  const c=data.cases[i]
  set('quote','«'+c.consulta+'»')
  byId('options').replaceChildren()
  c.opciones.forEach((s,j)=>cell(byId('options'),'li',s))
  set('expected',t('Respuesta esperada · ','Expected answer · ')+c.esperada)
  const body=table('outcomes',['Prompt','4B','9B'])
  names.forEach((name,j)=>{
    const row=body.insertRow()
    cell(row,'th',name).scope='row'
    for(const run of [data.runs[j],data.runs[j+3]]){
      const choice=run.choices[i]
      cell(row,'td',choice+' '+(choice===c.esperada?'✓':'×'))
    }
  })
}
function show(index){
  const data=report[index], n=data.cases.length
  byId('first').setAttribute('aria-pressed',String(!index))
  byId('fresh').setAttribute('aria-pressed',String(!!index))
  set('caption',index?t('Cinco temas nuevos. Las tres instrucciones se fijaron antes de ejecutar estos 20 casos.', 'Five new topics. All three prompts were fixed before this run.') : t('Tras ver los fallos de Breve y Contexto, se redactó Criterio y se repitieron los mismos casos.', 'Criterion was written after inspecting Short and Context errors and tested on the same cases.'))
  const body=table('scores',['Prompt',t('Aciertos','Correct'),t('Soporte','IT')+' / '+(3*n/4),t('Otros','Other')+' / '+(n/4),t('Mediana','Median')+' (ms)'])
  data.runs.forEach((r,j)=>{
    const row=body.insertRow()
    cell(row,'th',(j<3?'4B':'9B')+' · '+names[j%3]).scope='row'
    const score=cell(row,'td','')
    const bar=cell(score,'i','')
    bar.className='bar'
    bar.style.setProperty('--v',(r.total/n*100)+'%')
    cell(score,'span',r.total+'/'+n)
    for(const value of [r.support,r.other,r.ms])cell(row,'td',value)
  })
  set('note',t('Soporte mide si eligió el paso previsto. Otros mide si se abstuvo en consultas ajenas. Una ejecución local por combinación. No mide averías resueltas.', 'IT counts expected checks. Other counts correct abstentions. One local run per combination. This does not measure issue resolution.'))
  const select=byId('case')
  select.replaceChildren()
  data.cases.forEach(c=>select.add(new Option(c.id+' · '+c.tema,c.id)))
  select.selectedIndex=index?0:4
  select.onchange=()=>renderCase(data)
  renderCase(data)
}
byId('first').onclick=()=>show(0)
byId('fresh').onclick=()=>show(1)
show(0)

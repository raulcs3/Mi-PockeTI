'use strict'
const english=document.documentElement.lang==='en'
const t=(es,en)=>english?en:es
const el=id=>document.getElementById(id)
const logs=cases.map(()=>[])
const customIndex=cases.length
let custom=null
const callAt=i=>i===customIndex?custom:cases[i]
let index=0
const hashIndex=()=>Math.max(0,cases.findIndex(c=>c[2]===location.hash.slice(1)))
const currentKey=i=>logs[i].at(-1)?.[1]||callAt(i)[2]
function button(label,fn){
 const b=document.createElement('button')
 b.textContent=label;b.onclick=fn;return b
}
function start(i){
 if(index!==i&&location.protocol!=='file:')history.replaceState(null,'',i===customIndex?location.pathname+location.search:'#'+cases[i][2])
 el('guide').hidden=false
 el('feedback').textContent=''
 el('resume').hidden=!custom||i===customIndex
 index=i
 el('lang').hash=cases[i]?.[2]||''
 el('trail').open=false
 render()
}
function answer(a){
 logs[index].push(a)
 render()
 el('question').focus({preventScroll:true})
 if(el('question').getBoundingClientRect().top<0)el('step').scrollIntoView({block:'start'})
}
function render(){
 const [label,quote]=callAt(index),log=logs[index],key=currentKey(index)
 const [role,title,baseTip,options]=steps[key]
 const tip=index===customIndex?customTips[key]||baseTip:baseTip
 if(index===customIndex)el('feedback').textContent=t('Guía sugerida · ','Suggested guide · ')+label
 Array.from(el('cases').children).forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(i===index))
   b.querySelector('span').textContent=logs[i].length?(steps[currentKey(i)][3]?t('En curso','In progress'):steps[currentKey(i)][0]):''
 })
 el('quote').textContent=english?'“'+quote+'”':'«'+quote+'»'
 el('role').textContent=role;el('question').textContent=title;el('tip').textContent=tip
 el('step').dataset.mode=options?role===ask?'ask':'check':key==='done'?'done':'end'
 el('count').textContent=options?t('Paso ','Step ')+(log.length+1):t('Resultado','Outcome')
 el('undo').hidden=el('reset').hidden=el('trail').hidden=!log.length
 el('trailLabel').textContent=t('Resumen de la llamada','Call summary')+' ('+log.length+')'
 const entries=log.map(([label],i)=>steps[i?log[i-1][1]:callAt(index)[2]][1]+' '+label)
 el('history').replaceChildren(...entries.map(text=>{const li=document.createElement('li');li.textContent=text;return li}))
 el('copy').textContent=t('Copiar resumen','Copy summary')
 el('copy').onclick=async()=>{
  try{
   await navigator.clipboard.writeText([quote,...entries,role+' · '+title,tip].join('\n'))
   el('copy').textContent=t('Resumen copiado','Summary copied')
  }catch{
   const range=document.createRange();range.selectNodeContents(el('history'))
   const selection=getSelection();selection.removeAllRanges();selection.addRange(range)
   el('copy').textContent=t('Copia los pasos seleccionados','Copy the selected steps')
  }
 }
 if(!options)el('trail').open=true
 const choices=options?options.slice():[]
 if(options&&role===check&&!choices.some(([l,to])=>to==='pending'&&/permiso|permission/i.test(l)))choices.push([t('No tengo permiso','I don’t have permission'),'pending'])
 el('answers').replaceChildren(...(options?choices.map(a=>button(a[0],()=>answer(a))):
 [button(t('Probar otra llamada','Try another call'),()=>start(index===customIndex?0:(index+1)%cases.length))]))
}
cases.forEach(([label],i)=>{
 const b=button(label,()=>start(i)),num=document.createElement('i')
 num.textContent='0'+(i+1);b.prepend(num);b.append(document.createElement('span'));el('cases').append(b)
})
el('undo').onclick=()=>{logs[index].pop();el('trail').open=false;render()}
el('reset').onclick=()=>{logs[index]=[];start(index)}
window.addEventListener('hashchange',()=>start(hashIndex()))
start(hashIndex())

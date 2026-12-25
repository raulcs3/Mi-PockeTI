'use strict'
const english=document.documentElement.lang==='en'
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
 el('quote').textContent=english?'“'+quote+'”':'«'+quote+'»'
 el('role').textContent=role;el('question').textContent=title;el('tip').textContent=tip
 el('history').textContent=log.map(a=>a[0]).join(' → ')
 el('undo').hidden=el('reset').hidden=!log.length
 el('answers').replaceChildren(...(options?options.map(a=>button(a[0],()=>{log.push(a);render();el('question').focus({preventScroll:true})})):
 [button(english?'Try another call':'Probar otra llamada',()=>start((index+1)%cases.length))]))
}
cases.forEach(([label],i)=>{
 const b=button(label,()=>start(i)),num=document.createElement('i')
 num.textContent='0'+(i+1);b.prepend(num);el('cases').append(b)
})
el('undo').onclick=()=>{log.pop();render()}
el('reset').onclick=()=>start(index)
start(0)

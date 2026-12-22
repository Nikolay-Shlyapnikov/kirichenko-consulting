const pagesPath=document.currentScript.dataset.pages||''
const get=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
const id=location.pathname.split('/').pop().replace('.html','')||'index'
const nav=get('#nav')
function closeMenu(){
  nav.classList.remove('open')
  get('#toggle').setAttribute('aria-expanded','false')
  all('nav details').forEach(el=>el.open=false)
}
get('#toggle').onclick=()=>{
  if(nav.classList.contains('open'))closeMenu()
  else{
    nav.classList.add('open')
    get('#toggle').setAttribute('aria-expanded','true')
  }
}
all('nav details').forEach(el=>{
  el.addEventListener('toggle',()=>{
    if(el.open)all('nav details').filter(d=>d!==el).forEach(d=>d.open=false)
  })
})
document.addEventListener('click',e=>{
  if(!e.target.closest('nav,#toggle')||e.target.closest('nav a'))closeMenu()
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
all('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close()
  d.onclick=e=>{if(e.target===d)d.close()}
})
const request=get('#request')
const form=request.querySelector('form')
const fields=form.elements
function ask(subject,message=''){
  fields.subject.value=subject||pages[id][0]
  fields.message.value=message
  get('.copy').textContent='Скопировать запрос'
  request.showModal()
  fields.message.focus()
}
all('[data-open]').forEach(btn=>btn.onclick=()=>ask(btn.dataset.open))
form.onsubmit=e=>{
  e.preventDefault()
  location.href='mailto:info@kirichenko-consulting.ru?subject='+encodeURIComponent(fields.subject.value)+'&body='+encodeURIComponent(fields.message.value)
}
get('.copy').onclick=async e=>{
  try{
    await navigator.clipboard.writeText(fields.subject.value+'\n'+fields.message.value)
    e.target.textContent='Скопировано'
  }catch{
    fields.message.select()
    e.target.textContent='Скопируйте выделенный текст'
  }
}
const calc=get('.calc')
if(calc){
  const select=calc.elements.service
  const checkbox=calc.querySelector('input')
  const output=calc.querySelector('output')
  const detail=calc.querySelector('.detail')
  function refresh(){
    const n=Number(select.selectedOptions[0].dataset.rate)
    const sro=n>=0&&n<=2
    const [sum,label]=rates[n]||['По запросу','Рассчитаем по документам компании']
    const standard=n===0?100000:50000
    const additional=n===0?200000:150000
    const amt=v=>v.toLocaleString('ru-RU')+' ₽'
    const extra=sro&&checkbox.checked
    get('.comp').hidden=!sro
    output.innerHTML='<strong>'+(extra?'от '+amt(standard+additional):sum)+'</strong>'+(extra?'КФ ВВ '+amt(standard)+' + КФ ОДО '+amt(additional):label)
    get('.fine').textContent=sro?'Первый уровень. Без членских взносов, страховки и сопровождения.':'Срок и состав работ согласуем до заключения договора.'
    detail.href=pagesPath+select.value+'.html'
    detail.hidden=select.value===id
  }
  select.onchange=()=>{checkbox.checked=false;refresh()}
  checkbox.onchange=refresh
  refresh()
  calc.onsubmit=e=>{
    e.preventDefault()
    ask(pages[select.value][0],'Прошу уточнить стоимость и сроки.\nОриентир на сайте: '+output.innerText+'\nРегион: \nВиды работ и срок: ')
  }
}
const normalize=v=>v.toLowerCase().replaceAll('ё','е').trim()
const matches=(text,query)=>normalize(query).split(/\s+/).every(w=>normalize(text).includes(w))
const search=get('#find input')
function find(){
  const target=get('#find .list')
  target.replaceChildren()
  const rank=([k,[title,desc,body]])=>matches(title,search.value)?3:matches(desc,search.value)?2:matches(body,search.value)?1:0
  Object.entries(pages).filter(rank).sort((a,b)=>rank(b)-rank(a)).forEach(([key,[title]])=>{
    const a=document.createElement('a')
    a.href=pagesPath+key+'.html'
    a.textContent=title
    target.append(a)
  })
  if(!target.children.length)target.textContent='Ничего не найдено. Попробуйте другое слово.'
}
get('[data-search]').onclick=()=>{
  closeMenu()
  get('#find').showModal()
  search.focus()
  find()
}
search.oninput=find
if(get('.filter')){
  const select=get('.filter select')
  const input=get('.filter input')
  function filter(){
    const cards=all('.filtered .grid > *')
    cards.forEach((card,i)=>{
      const key=card.getAttribute('href')?.replace('.html','')
      const topic=card.dataset.topic||select.options[i+1].text
      card.hidden=!!((select.value&&topic!==select.value)||!matches(card.textContent+' '+(pages[key]?.[2]||''),input.value))
    })
    get('#empty').hidden=cards.some(c=>!c.hidden)
  }
  input.oninput=filter
  select.onchange=filter
  window.addEventListener('pageshow',filter)
}
const comparison=get('.compare')
if(comparison){
  const money=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽'
  const calculate=()=>{
    const fields=all('.pair input')
    const result=comparison.querySelector('output')
    if(fields.some(input=>!input.validity.valid)){
      result.textContent='Заполните все поля суммами от 0 до 999 999 999 рублей.'
      return
    }
    const values=fields.map(input=>Math.round(input.valueAsNumber*100))
    const [a,b]=[0,1].map(i=>(values[i]+12*values[i+2]+values[i+4])/100)
    result.textContent='За год в СРО А '+money(a)+', в СРО Б '+money(b)+'. '+(a===b?'Затраты одинаковы.':'Вариант '+(a<b?'А':'Б')+' дешевле на '+money(Math.abs(a-b))+'.')
  }
  comparison.oninput=calculate
  comparison.onreset=()=>requestAnimationFrame(calculate)
  comparison.onsubmit=e=>e.preventDefault()
  calculate()
}
if(matchMedia('(hover: hover) and (min-width:821px)').matches){
  all('nav details').forEach(menu=>{
    let timer
    menu.onmouseenter=()=>{clearTimeout(timer);timer=setTimeout(()=>menu.open=true,180)}
    menu.onmouseleave=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(!menu.matches(':focus-within'))menu.open=false},240)}
  })
}
if(matchMedia('(max-width:820px)').matches){
  all('.mega > div').forEach(group=>{
    const title=group.querySelector('h3,.menu-title')
    const more=document.createElement('button')
    more.type='button'
    more.setAttribute('aria-expanded','false')
    more.setAttribute('aria-label','Раздел '+title.textContent)
    more.textContent='+'
    title.append(more)
    group.classList.add('fold')
    more.onclick=()=>{
      const open=group.classList.toggle('expanded')
      more.setAttribute('aria-expanded',open)
      more.textContent=open?'−':'+'
    }
  })
}
const consult=get('.consult')
if(consult)consult.onsubmit=e=>{
  e.preventDefault()
  ask(get('#topic').value,'Прошу проконсультировать по выбранному направлению.\nРегион: \nСрок: ')
}

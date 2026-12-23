(() => {
  const box=document.querySelector('#prepare')
  const id=box.dataset.kind
  const get=s=>box.querySelector(s)
  const all=s=>[...box.querySelectorAll(s)]
  const fields=Object.fromEntries(all('.tool-fields [name]').map(f=>[f.name,f]))
  const num=k=>fields[k].valueAsNumber
  const money=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽'
  const report=get('[role=status]')
  const button=get('button')
  const selected=()=>all('[name=operation]:checked').map(f=>f.value)
  const choices=all('[name=operation]')
  const profile=fields.profile
  const subject=document.querySelector('h1').textContent
  let notice=''

  function contribution(){
    const build=id==='builders'||profile?.selectedIndex===0
    const rows=all('[data-fund="'+(build?0:1)+'"] tbody tr')
    function fee(value,col){
      const i=rows.findIndex(row=>row.dataset.max===''||value<=Number(row.dataset.max)*1e6)
      const sum=Number(rows[i].cells[col].textContent)*1000
      return {sum,line:'уровень '+(i+1)+', '+money(sum)}
    }
    const a=fee(num('amount'),2),b=num('total')?fee(num('total'),3):null
    const role=fields.role.selectedIndex
    const note=role===1?'Для субподряда проверьте фактическую роль сторон и условия гендоговора.':
      role===2?'Уточните статус заказчика и исключения из требований к членству.':
      build&&num('amount')<=1e7?'При строительстве, реконструкции или капремонте по такому договору возможно исключение по ч. 2.1 ст. 52 ГрК РФ.':
      'Проверьте членство по профилю договора и применимые исключения.'
    return note+'\nЕсли вступаете в СРО\nВВ: '+a.line+'\nОДО: '+(b?b.line:'не учтён')+'\nМинимум в фонды: '+money(a.sum+(b?.sum||0))
  }
  function dates(){
    if(!fields.end.value||['end','reserve','prep'].some(k=>!fields[k].validity.valid))return 'Укажите дату и длительность этапов для календаря.'
    const day=n=>new Date(num('end')-n*86400000).toLocaleDateString('ru-RU',{timeZone:'UTC'})
    return 'Начать сбор: '+day(num('reserve')+num('prep'))+'\nПроверить комплект: '+day(num('reserve'))+'\nКрайняя дата: '+day(0)
  }
  function evaluate(){
    const n=selected().length
    if(id==='fkr'){
      const pending=all('.tool-check input:not(:checked)').map(x=>x.parentElement.textContent)
      const progress=get('progress')
      progress.value=progress.max-pending.length
      return (notice?notice+'\n':'')+'Готовность по чек-листу: '+Math.round(progress.position*100)+'%\n'+
        (pending.length?'Остались пункты\n• '+pending.join('\n• '):'Все пункты отмечены. Проверьте комплект по извещению.')+'\n\n'+dates()
    }
    if(id==='audit')return dates()
    if(!n)return 'Отметьте работы в перечне выше.'
    if(id==='licenses')return choices[2].checked||n>1?'Проверьте оба направления и распределение работ между подрядчиками.':choices[0].checked?'Сверьте системы с перечнем лицензии МЧС.':'Проверьте задание на сохранение и перечень лицензии Минкультуры.'
    if(id==='mchs')return 'Видов работ: '+n+'\nМинимум работников для выполнения работ: '+(n<=2?2:n<=4?3:5)+'. Проверьте обучение каждого по выбранным системам.'
    if(id==='heritage'){
      const special=choices[1].checked||choices[10].checked
      return 'Проверьте не менее трёх руководящих работников со стажем по профилю от трёх лет за последние десять лет. '+(special?'Для пунктов 4 и 14 подтвердите образование и квалификацию. ':'')+
       (choices.some((el,i)=>el.checked&&i!==1&&i!==10)?'Для выбранных работ по пунктам 2, 5-12 проверьте аттестацию по специальности.':'')
    }
    if(id==='sro'&&choices[5].checked)return 'Для самостоятельного сноса проверьте отдельные основания членства. Взнос ВВ при выполнении только сноса составляет 100 000 ₽.'
    if(all('input[type=number]').some(f=>!f.validity.valid))return 'Заполните числовые поля. Если расходов нет, укажите 0.'
    if(fields.amount)return num('amount')?contribution():'Введите положительную сумму договора.'
    if(fields.eng){
      if(num('eng')>num('years'))return 'Инженерный стаж не может превышать общий.'
      const gaps=[!fields.edu.checked&&'профиль диплома',num('eng')<3&&'три года на инженерных должностях',num('years')<(fields.exam.checked?5:10)&&'общий стаж',!fields.exam.checked&&'прохождение НОК'].filter(Boolean)
      return (gaps.length?'Нужно проверить: '+gaps.join(', '):'Базовые условия по анкете выполнены.')+'\nСверьте периоды работы, специальность диплома и дату экзамена с требованиями реестра.'
    }
    if(id==='guarantee')return 'Ориентир комиссии: '+money(Math.max(num('min'),num('sum')*num('rate')*num('days')/36500))
    if(id==='dispute'){
      const amount=num('acts')-num('paid')-num('held')
      return amount<0?'Платежи и удержания превышают сумму актов. Проверьте распределение аванса.':'Остаток без пеней: '+money(amount)+'\nСверьте срок оплаты каждого акта.'
    }
    if(id==='tender'){
      const a=num('once')*num('count'),b=num('pack')+Math.max(0,num('count')-num('limit'))*num('over')
      return 'Разово: '+money(a)+'\nПо пакету: '+money(b)+'\nРазница: '+money(Math.abs(a-b))
    }
    const exam=id==='nok'
    const cost=i=>num('v'+i+'0')+num('v'+i+'1')
    const lines=exam?['Сверьте квалификацию по организации '+['строительства','проектирования','инженерных изысканий'][profile.selectedIndex]+' с реестром НОК.']:[]
    for(const i of [0,1])lines.push((i?'Б: ':'А: ')+(exam?money(cost(i)):cost(i)+' AED за первый год, '+(cost(i)+num('v'+i+'2'))+' AED за два года'))
    return lines.join('\n')
  }

  function update(){
    report.textContent=evaluate()
    button.disabled=false
  }
  function request(){
    const values=Object.values(fields).filter(f=>!f.name.startsWith('task')&&f.value).map(f=>
      (f.closest('fieldset')?.querySelector('legend').textContent||'')+' '+f.parentElement.firstChild.textContent+': '+(f.type==='checkbox'?(f.checked?'да':'не отмечено'):f.value))
    ask(subject,[selected().join(', '),...values,report.textContent].filter(Boolean).join('\n'))
  }
  button.onclick=request
  box.oninput=e=>{
    if(e.target.name==='operation'){
      if(id==='sro')profile.selectedIndex=[0,0,0,1,2,0][choices.indexOf(e.target)]
      if(id==='fkr'){
        notice=''
        fields.end.value=''
        fields.task11.checked=false
        fields.task11.parentElement.lastChild.textContent=get('[name=operation]:checked').nextElementSibling.lastChild.textContent
        document.dispatchEvent(new CustomEvent('work-filter',{detail:e.target.value}))
      }
    }
    update()
  }
  if(id==='sro')profile.onchange=()=>{choices[[0,3,4][profile.selectedIndex]].checked=true;update()}
  if(id==='fkr'){
    fields.task11.parentElement.lastChild.textContent=choices[0].nextElementSibling.lastChild.textContent
    document.addEventListener('notice-request',e=>{
      const row=e.detail
      const choice=choices.find(f=>f.value===row.type)
      if(!choice)return ask('Отбор № '+row.number,row.area+'\n'+row.title)
      if(!choice.checked||notice!=='№ '+row.number+' · '+row.area)all('.tool-check input').forEach(f=>f.checked=false)
      choice.checked=true
      notice='№ '+row.number+' · '+row.area
      fields.task11.parentElement.lastChild.textContent=choice.nextElementSibling.lastChild.textContent
      fields.end.value=row.date
      update()
      request()
    })
  }
  update()
})()

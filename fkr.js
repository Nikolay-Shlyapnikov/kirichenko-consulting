(() => {
  const root = document.querySelector('#otbory')
  const filters = root.querySelector('.selection')
  const [region, work, order] = filters.querySelectorAll('select')
  const search = filters.querySelector('input')
  let chosen=''
  const tabs = root.querySelector('.periods')
  let period = -1
  const list = root.querySelector('.notices')
  const status = root.querySelector('small')
  const more = root.querySelector('.more')
  const areas = {
    1:'Адыгея',2:'Башкортостан',3:'Бурятия',4:'Республика Алтай',6:'Ингушетия',7:'Кабардино-Балкария',8:'Калмыкия',
    10:'Карелия',11:'Коми',12:'Марий Эл',13:'Мордовия',14:'Якутия',15:'Северная Осетия',17:'Тыва',18:'Удмуртия',19:'Хакасия',20:'Чечня',21:'Чувашия',
    22:'Алтайский край',23:'Краснодарский край',24:'Красноярский край',25:'Приморский край',26:'Ставропольский край',27:'Хабаровский край',
    28:'Амурская область',29:'Архангельская область',31:'Белгородская область',32:'Брянская область',33:'Владимирская область',
    35:'Вологодская область',36:'Воронежская область',37:'Ивановская область',38:'Иркутская область',39:'Калининградская область',40:'Калужская область',
    42:'Кемеровская область',43:'Кировская область',44:'Костромская область',45:'Курганская область',46:'Курская область',47:'Ленинградская область',
    48:'Липецкая область',49:'Магаданская область',50:'Московская область',51:'Мурманская область',52:'Нижегородская область',53:'Новгородская область',
    54:'Новосибирская область',55:'Омская область',56:'Оренбургская область',57:'Орловская область',58:'Пензенская область',59:'Пермский край',
    60:'Псковская область',61:'Ростовская область',62:'Рязанская область',63:'Самарская область',64:'Саратовская область',65:'Сахалинская область',
    66:'Свердловская область',67:'Смоленская область',68:'Тамбовская область',69:'Тверская область',70:'Томская область',71:'Тульская область',
    72:'Тюменская область',73:'Ульяновская область',74:'Челябинская область',75:'Забайкальский край',76:'Ярославская область',
    78:'Санкт-Петербург',79:'Еврейская АО',83:'Ненецкий АО',86:'Ханты-Мансийский АО',87:'Чукотский АО',89:'Ямало-Ненецкий АО',91:'Крым',92:'Севастополь',
    5:'Дагестан',9:'Карачаево-Черкесия',16:'Татарстан',30:'Астраханская область',
    34:'Волгоградская область',41:'Камчатский край',77:'Москва'
  }
  const types = {
    1:'Капремонт',2:'Капремонт объектов наследия',3:'Ремонт и замена лифтов',
    4:'Обследование и проектирование',5:'Проектирование на объектах наследия',
    6:'Оценка соответствия лифтов',7:'Строительный контроль',10:'Капремонт объектов наследия (а¹)'
  }
  const periods = ['Срок не истёк','Уточнить статус','Архив']
  const buttons = ['Все отборы',...periods].map((text,index)=>{
    const btn = add(tabs,'button',text)
    btn.onclick = () => { period = index-1; limit = 5; render() }
    return {btn,count:add(btn,'span')}
  })
  const moscow = {timeZone:'Europe/Moscow'}
  let data, limit = 5, stale = false, loading = false

  function options(select, values) {
    const previous = select.value
    select.length = 1
    for (const name of new Set(values)) select.add(new Option(name,name))
    select.value = previous
    if (select.selectedIndex < 0) select.selectedIndex = 0
  }

  function add(parent, tag, text) {
    const el = document.createElement(tag)
    if (text) el.textContent = text
    parent.append(el)
    return el
  }

  function render() {
    const today = new Date().toLocaleDateString('sv-SE',moscow)
    const rows = data.items.map(item => ({
      ...item,
      area: areas[Number(item.region)] || 'Регион ' + item.region,
      type: types[item.work] || 'Другие работы',
      group: item.date < today ? 2 : item.date > today && item.stage === 1 ? 0 : 1
    }))
    options(region,rows.map(r=>r.area).sort())
    options(work,[...Object.values(types),...rows.map(r=>r.type)].sort())
    work.value=chosen
    const matches = rows.filter(r=>(!region.value || region.value===r.area)
      && (!work.value || work.value===r.type) && String(r.number).includes(search.value.replace(/[№\s]/g,'')))
    tabs.hidden = false
    buttons.forEach(({btn,count},i)=>{
      btn.setAttribute('aria-pressed',String(period===i-1))
      count.textContent = i===0 ? matches.length : matches.filter(r=>r.group===i-1).length
    })
    const visible = matches.filter(r=>period===-1 || period===r.group)
      .sort((a,b)=>a.group-b.group || a.date.localeCompare(b.date)*(order.selectedIndex?-1:1))
    const updated = new Date(data.updated).toLocaleString('ru-RU',{...moscow,dateStyle:'short',timeStyle:'short'})
    status.textContent = (stale?'Обновление задерживается. ':'') +
      'ГосПлан · '+updated+' МСК · Найдено отборов: '+visible.length
    const expanded = new Set([...list.querySelectorAll('details[open]')].map(el=>el.dataset.id))
    list.replaceChildren()
    if (!visible.length) add(list,'p',rows.length?'Измените фильтры или сбросьте их.':'Извещений за этот период нет.')
    for (const row of visible.slice(0,limit)) {
      const card = add(list,'article')
      const info = add(card,'div')
      const meta = add(info,'div')
      meta.className = 'notice-meta'
      add(meta,'span',periods[row.group]).className = 'phase-'+row.group
      add(meta,'strong',row.area)
      add(info,'h3',row.type)
      const details = add(info,'details')
      details.dataset.id = row.number
      details.open = expanded.has(String(row.number))
      add(details,'summary','Предмет отбора')
      add(details,'p',row.title)
      const end = add(card,'div')
      end.className = 'notice-end'
      add(end,'small','Окончание подачи')
      add(end,'time',row.date.split('-').reverse().join('.')).dateTime = row.date
      const days=(Date.parse(row.date)-Date.parse(today))/86400000
      if(row.group===0)add(end,'small','До даты подачи: '+days+' дн.').className=days<=3?'urgent':'remaining'
      add(end,'a','№ '+row.number+' в ЕИС ↗').href =
        'https://zakupki.gov.ru/epz/order/notice/po615/view/common-info.html?regNumber='+encodeURIComponent(row.number)
      add(end,'button','Обсудить отбор →').onclick=()=>document.dispatchEvent(new CustomEvent('notice-request',{detail:row}))
    }
    more.hidden = limit >= visible.length
    more.textContent = 'Показать ещё '+Math.min(10,Math.max(0,visible.length-limit))
    filters.hidden = false
  }

  filters.onchange = () => { chosen=work.value; limit = 5; render() }
  search.oninput=filters.onchange
  document.addEventListener('work-filter',e=>{
    chosen=e.detail
    limit=5
    if(data)render()
  })
  filters.querySelector('button').onclick = () => {
    period = -1
    search.value=''
    for (const field of [region,work,order]) field.selectedIndex = 0
    filters.onchange()
  }
  more.onclick = () => { limit += 10; render() }

  async function refresh() {
    if (document.hidden || loading) return
    loading = true
    try {
      const response = await fetch('https://fkr-api.shlyapnikov-nik.workers.dev/',{signal:AbortSignal.timeout(15000)})
      if (!response.ok) throw Error()
      const next = await response.json()
      if (!Array.isArray(next.items) || !Number.isFinite(next.updated)) throw Error()
      if (next.updated === data?.updated && !stale) return
      data = next
      stale = false
      render()
    } catch {
      stale = true
      if (data) render()
      else status.textContent = 'График временно недоступен. Проверьте отборы в ЕИС.'
    } finally { loading = false }
  }
  refresh()
  setInterval(refresh,300000)
  document.addEventListener('visibilitychange',refresh)
})()

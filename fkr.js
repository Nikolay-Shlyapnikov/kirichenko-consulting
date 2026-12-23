(() => {
  const root = document.querySelector('#otbory')
  const filters = root.querySelector('.selection')
  const [region, work, period] = filters.querySelectorAll('select')
  const list = root.querySelector('.notices')
  const status = root.querySelector('small')
  const more = root.querySelector('.more')
  const areas = {
    5:'Дагестан',9:'Карачаево-Черкесия',16:'Татарстан',30:'Астраханская область',
    34:'Волгоградская область',41:'Камчатский край',77:'Москва'
  }
  const types = {
    1:'Капремонт',2:'Капремонт объектов наследия',3:'Ремонт и замена лифтов',
    4:'Обследование и проектирование',5:'Проектирование на объектах наследия',
    6:'Оценка соответствия лифтов',7:'Строительный контроль',10:'Капремонт объектов наследия (а¹)'
  }
  const periods = ['Срок не истёк','Уточнить статус','Архив']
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
      area: areas[item.region] || 'Регион ' + item.region,
      type: types[item.work] || 'Другие работы',
      group: item.date < today ? 2 : item.date > today && item.stage === 1 ? 0 : 1
    }))
    options(region,rows.map(r=>r.area).sort())
    options(work,rows.map(r=>r.type).sort())
    const matches = rows.filter(r=>(!region.value || region.value===r.area)
      && (!work.value || work.value===r.type))
    options(period,periods)
    periods.forEach((name,i)=>{
      period.options[i+1].textContent = name+' ('+matches.filter(r=>r.group===i).length+')'
    })
    const visible = matches.filter(r=>!period.value || period.selectedIndex===r.group+1)
      .sort((a,b)=>a.group-b.group || a.date.localeCompare(b.date)*(a.group===2?-1:1))
    const updated = new Date(data.updated).toLocaleString('ru-RU',{...moscow,dateStyle:'short',timeStyle:'short'})
    status.textContent = (stale?'Обновление задерживается. ':'') +
      'ГосПлан · '+updated+' МСК · Найдено отборов: '+visible.length
    list.replaceChildren()
    if (!visible.length) add(list,'p',rows.length?'Измените фильтры или сбросьте их.':'Извещений за этот период нет.')
    for (const row of visible.slice(0,limit)) {
      const card = add(list,'article')
      const info = add(card,'div')
      add(info,'small',row.area+' · '+periods[row.group])
      add(info,'h3',row.type)
      const details = add(info,'details')
      add(details,'summary','Предмет отбора')
      add(details,'p',row.title)
      const end = add(card,'div')
      add(end,'strong','Окончание подачи '+row.date.split('-').reverse().join('.'))
      add(end,'a','№ '+row.number+' в ЕИС ↗').href =
        'https://zakupki.gov.ru/epz/order/extendedsearch/results.html?searchString='+encodeURIComponent(row.number)
    }
    more.hidden = limit >= visible.length
    filters.hidden = false
  }

  filters.onchange = () => { limit = 5; render() }
  filters.querySelector('button').onclick = () => {
    for (const field of [region,work,period]) field.selectedIndex = 0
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

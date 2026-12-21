const get = selector => document.querySelector(selector)
const menu = get('#nav')
const dropdown = get('nav details')
const toggle = get('#toggle')
function hideMenu() {
  dropdown.open = false
  menu.classList.remove('open')
  toggle.setAttribute('aria-expanded', 'false')
}
toggle.onclick = () => {
  if (menu.classList.contains('open')) hideMenu()
  else {
    menu.classList.add('open')
    toggle.setAttribute('aria-expanded', 'true')
  }
}
document.addEventListener('click', event => {
  if (!event.target.closest('nav,#toggle') || event.target.closest('nav a')) hideMenu()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') hideMenu()
})
const dialog = get('dialog')
document.querySelectorAll('[data-open]').forEach(button => {
  button.onclick = () => dialog.showModal()
})
get('#close').onclick = () => dialog.close()
dialog.onclick = event => {
  if (event.target === dialog) dialog.close()
}

const service = get('#service')
if (service) {
  function estimate() {
    const row = get('.table').children[service.selectedIndex]
    get('output').replaceChildren(row.lastElementChild.cloneNode(true), row.children[1].textContent)
  }
  service.onchange = estimate
  estimate()
  service.form.onsubmit = event => {
    event.preventDefault()
    const region = service.form.elements.region.value.trim()
    const body = 'Здравствуйте! Прошу рассчитать стоимость и сроки.\nУслуга: ' + service.value + (region ? '\nРегион: ' + region : '')
    location.href = 'mailto:info@kirichenko-consulting.ru?subject=' + encodeURIComponent(service.value) + '&body=' + encodeURIComponent(body)
  }
}
const search = get('[type=search]')
if (search) {
  const links = Array.from(document.querySelectorAll('article a, #articles .grid a'))
  const results = get('#results')
  search.oninput = () => {
    const query = search.value.toLowerCase().trim()
    results.replaceChildren()
    if (!query) return
    const seen = new Set()
    for (const link of links) {
      const title = link.querySelector('h3')?.textContent || link.textContent
      if (title === 'Специалисты и НОК' && query.includes('нок')) continue
      if (seen.has(link.href) || !(title + (link.href.endsWith('/nok/') ? ' НОК' : '')).toLowerCase().includes(query)) continue
      seen.add(link.href)
      const result = document.createElement('a')
      result.href = link.href
      result.textContent = title
      results.append(result)
    }
    if (!seen.size) results.textContent = 'Совпадений нет. Попробуйте «лицензия» или «СРО».'
  }
  document.querySelectorAll('.quick button').forEach(button => {
    button.onclick = () => {
      search.value = button.textContent
      search.oninput()
      search.focus()
    }
  })
}
let y = 0
window.addEventListener('scroll', () => {
  get('aside').classList.toggle('away', scrollY > 60 && scrollY > y)
  y = scrollY
}, {passive:true})


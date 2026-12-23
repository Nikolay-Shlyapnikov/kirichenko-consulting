{
  const viewer = document.querySelector('#viewer')
  const links = [...document.querySelectorAll('.cert-grid a')]
  const [prev, next, zoom, closeButton] = viewer.querySelectorAll('button')
  const frame = viewer.querySelector('.scan-body')
  const image = frame.querySelector('img')
  let current = 0

  function resize(large) {
    frame.classList.toggle('large', large)
    zoom.setAttribute('aria-pressed', String(large))
    zoom.textContent = large ? 'Уменьшить' : 'Увеличить'
    frame.scrollTo(0, 0)
  }
  function show(index) {
    current = (index + links.length) % links.length
    const link = links[current]
    image.src = link.href
    viewer.querySelector('#scan-title').textContent = link.textContent
    viewer.querySelector('.scan-tools span').textContent = (current + 1) + ' / ' + links.length
    resize(false)
  }
  links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    show(index)
    viewer.showModal()
    closeButton.focus()
  }))
  prev.onclick = () => show(current - 1)
  next.onclick = () => show(current + 1)
  zoom.onclick = image.onclick = () => resize(!frame.classList.contains('large'))
  viewer.addEventListener('keydown', event => {
    if (frame.classList.contains('large')) return
    if (event.key === 'ArrowLeft') prev.click()
    if (event.key === 'ArrowRight') next.click()
  })
}

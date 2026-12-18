const modal = document.querySelector('dialog')
document.querySelectorAll('[data-contact]').forEach(button => {
  button.onclick = () => modal.showModal()
})
modal.onclick = event => {
  if (event.target === modal || event.target.id === 'close') modal.close()
}
const menuButton = document.querySelector('#toggle')
const menu = document.querySelector('nav')
function toggleMenu(open) {
  menu.classList.toggle('open', open)
  menuButton.setAttribute('aria-expanded', open)
  menuButton.textContent = open ? '×' : '☰'
}
menuButton.onclick = () => toggleMenu(!menu.classList.contains('open'))
menu.onclick = () => toggleMenu(false)
document.onkeydown = event => {
  if (event.key === 'Escape') toggleMenu(false)
}
document.querySelectorAll('.slides button').forEach(button => {
  button.onclick = () => {
    const second = document.querySelector('.hero').classList.toggle('second')
    document.querySelector('.slides span').textContent = second ? '02 / 02' : '01 / 02'
  }
})
const picker = document.querySelector('aside')
let previousY = 0
window.addEventListener('scroll', () => {
  picker.classList.toggle('away', scrollY > 60 && scrollY > previousY)
  previousY = scrollY
}, {passive:true})

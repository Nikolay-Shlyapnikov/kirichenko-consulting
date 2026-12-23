(() => {
  const heading=document.querySelector('h1')
  const title=(heading?.innerText||heading?.textContent||'Консультация').replace(/\s+/g,' ').trim()
  for(const form of document.querySelectorAll('.call-form')){
    const input=form.elements.tel
    input.oninput=()=>input.setCustomValidity('')
    form.onsubmit=e=>{
      e.preventDefault()
      const phone=input.value.trim()
      if(!/^[+\d\s()\-]+$/.test(phone)||!/^\d{7,15}$/.test(phone.replace(/\D/g,''))){
        input.setCustomValidity('Проверьте номер телефона и код города или страны.')
        input.reportValidity()
        return
      }
      ask(title.slice(0,160),form.dataset.context+'\nПрошу перезвонить по номеру '+phone+'\nУдобное время: \nМой вопрос: ')
    }
  }
  for(const btn of document.querySelectorAll('.contact-row button,.article-call button')){
    btn.onclick=()=>ask(title.slice(0,160),btn.dataset.open+'\nМой вопрос: ')
  }
  const ribbon=document.querySelector('.fkr-ribbon')
  if(ribbon){
    const pause=ribbon.querySelector('button')
    pause.onclick=()=>{
      const stopped=ribbon.classList.toggle('paused')
      pause.textContent=stopped?'▶':'Ⅱ'
      pause.setAttribute('aria-label',stopped?'Продолжить движение строки':'Остановить бегущую строку')
    }
  }
})()

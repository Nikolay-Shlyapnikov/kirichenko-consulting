const phone='<a class="phone" href="tel:+74950673727">+7 (495) 067-37-27</a>'
const telegram='<a href="https://t.me/agent_ed">Написать в Telegram ↗</a>'
const message='Планируете участвовать в отборе ФКР?   •   Проверьте опыт и документы   •   Найдите ближайший отбор в вашем регионе'
const ribbon=`<div class="fkr-ribbon"><a href="#otbory" aria-label="${message}. Перейти к графику отборов"><span aria-hidden="true">${('<b>'+message+'</b>').repeat(3)}</span></a><button type="button" aria-label="Остановить бегущую строку">Ⅱ</button></div>`

function callback(question,context,guide=false){
 return `<div class="wrap reach-panel"><div><strong>${question}</strong>${phone}${telegram}
 ${guide?'<a class="guide-link" href="../assets/fkr-guide.txt" download="Подача заявки ФКР.txt">Скачать инструкцию по самостоятельной подаче (TXT) ↓</a>':''}</div>
 <form class="call-form" data-context="${context}">
 <label>Телефон для обратной связи<input type="tel" name="tel" required maxlength="30" autocomplete="tel" placeholder="+7 (___) ___-__-__"></label>
 <button class="btn" type="submit">Подготовить заявку →</button>
 <small>На следующем шаге отправьте заявку через почту или скопируйте её для сообщения.</small></form></div>`
}
const compact=(title,subject)=>`<div class="wrap contact-row"><strong>${title}</strong>${phone}<button class="btn" data-open="${subject}">Задать вопрос →</button></div>`

export function contacts(html,id,service,post){
 if(service){
   if(id==='fkr')html=html.replace('<section class="wrap workbench"',match=>ribbon+callback('Подойдут ли ваши договоры для отбора ФКР?','Проверка опыта для отбора ФКР',true)+match)
   html=html.replace('<section class="service-paper tint"',match=>compact('Уточнить требования к вашей компании','Требования и документы')+match)
     .replace('<section class="wrap checklist"',match=>callback('Узнайте стоимость и сроки по вашей задаче','Расчёт стоимости и сроков')+match)
     .replace('<section class="wrap" id="faq">',match=>compact('Остались вопросы к специалисту?','Консультация специалиста')+match)
 }else if(id==='index'){
   html=html.replace('<section class="tint deliverables"',match=>callback('Какую услугу выбрать для вашего договора?','Подбор услуги')+match)
     .replace('<section class="casebook"',match=>compact('Обсудите задачу с нашей командой','Консультация по договору')+match)
 }else if(post){
   const parts=html.match(/<h2 id="part\d+">/g)||[]
   if(parts.length>1)html=html.replace(parts[Math.floor(parts.length/2)],match=>`<div class="article-call"><strong>Как применить это к вашей ситуации?</strong>${phone}<button type="button" data-open="Вопрос по статье">Задать вопрос →</button></div>`+match)
 }else if(['catalog','cost','company','reviews','blog','examples'].includes(id)){
   const marker=({examples:'<section id="faq"',catalog:'<section id="faq"',cost:'<section id="faq"',company:'<section class="wrap credentials"',reviews:'<section class="wrap" id="docs"'})[id]
   html=html.replace(marker&&html.includes(marker)?marker:'</main>',match=>callback('Обсудите задачу со специалистом','Консультация')+match)
 }
 return html
}

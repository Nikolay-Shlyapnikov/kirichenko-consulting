import {writeFileSync} from 'node:fs'
const base='https://kirichenko-consulting.ru/'
const services=[
 ['Вступление в СРО','Подберём СРО для строителей, проектировщиков или изыскателей и рассчитаем взносы.','sro','M3 21V7l10-4v18M13 10h8v11M1 21h22M7 10h2m-2 4h2m-2 4h2m8-4h1m-1 4h1'],
 ['Специалисты НРС','Проверим, хватает ли квалифицированных специалистов в штате, и поможем с подбором.','nrs','M16 21v-2a7 6 0 0 0-14 0v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 4q6 3 0 7m2 3q5 1 4 7'],
 ['Лицензирование','Подготовим документы для получения лицензии МЧС или Минкультуры.','licenzii','M13 21H4V2h12l4 4v5M8 7h6m-6 4h4m9 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0m-5 2v4l2-1 2 1v-4'],
 ['Аккредитация ФКР','Поможем войти в реестр подрядчиков фонда капитального ремонта.','fkr-615','M12 2l9 4v5q0 7-9 11Q3 18 3 11V6Z M8 12l3 3 5-6'],
 ['Тендеры и гарантии','Проверим условия закупки и подберём гарантию для заявки или исполнения контракта.','tendery','M2 9l10-6 10 6H2Zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20'],
 ['Бизнес в ОАЭ','Поможем зарегистрировать компанию и оформить вид на жительство в Эмиратах.','oae','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20']
]
const steps=[['Разбираем задачу','Обсуждаем контракт, регион и дату подачи заявки. На первый разговор обычно хватает 15 минут.'],['Считаем расходы','Отдельно указываем стоимость нашей работы и обязательные платежи. Взносы и пошлины вы перечисляете напрямую получателю.'],['Проверяем документы','Сверяем сведения о компании, квалификацию сотрудников и подтверждённый опыт с требованиями заказчика.'],['Сопровождаем подачу','Собираем комплект, отвечаем на замечания и отслеживаем решение. Передаём вам готовый документ или сведения о записи в реестре.']]
const pages=['classic.html','blackwood.html','vector.html']
const phone='<a class="phone" href="tel:+74950673727">+7 (495) 067-37-27</a>'
const logo='<a class="logo" href="#top"><img src="assets/logo.svg" alt=""><span>Кириченко<small>Консалтинг</small></span></a>'
const menu=`<a href="#services">Услуги</a><a href="#about">О компании</a><a href="#work">Как работаем</a><a href="${base}blog/">Блог</a><a href="#contacts">Контакты</a>`
const action='<button class="cta" data-contact>Обсудить задачу <i>↗</i></button>'
const stats='<div class="stats wrap"><div><b>9 лет</b>в отрасли</div><div><b>60+</b>СРО в работе</div><div><b>5 000</b>клиентов по России</div></div>'
const label='Кириченко Консалтинг'
pages.forEach((file,n)=>{
const heading=['Строительный<br>консалтинг <em>и релокация бизнеса</em>','Строительный консалтинг<br>и релокация бизнеса','Строительный<br>консалтинг<span>.</span>'][n]
writeFileSync(file,`<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>${label} | Вариант ${n+1}</title>
<link rel="icon" href="assets/logo.svg"><link rel="stylesheet" href="style.css"></head>
<body id="top" class="v${n+1}">
<header><div class="wrap bar">${logo}<nav>${menu}</nav>${phone}<button class="outline" data-contact>Связаться <i>↗</i></button><button id="toggle" aria-expanded="false" aria-label="Меню">☰</button></div></header>
<main><div class="hero"><div class="wrap lead">
<div class="eyebrow">${['Россия и ОАЭ','Сопровождение бизнеса','Для строительных компаний'][n]}</div>
<h1>${heading}</h1>
<p>Помогаем вступить в СРО, найти специалистов НРС и получить лицензии. Сопровождаем открытие бизнеса в ОАЭ.</p>
<div class="actions">${action}<a href="#services">Наши услуги <i>↓</i></a></div>
${n===2?'<div class="visual"><strong>ДОПУСК К РАБОТАМ</strong><a href="'+base+'sro/">Вступление в СРО ↗</a></div>':''}
</div>${n===1?'<div class="slides wrap"><button aria-label="Предыдущий кадр">←</button><span>01 / 02</span><button aria-label="Следующий кадр">→</button></div>':''}</div>
${n===2?'':stats}
<section class="wrap" id="services"><div class="row"><h2>${['Наши услуги','Направления','Что вам нужно?'][n]}</h2><a href="${base}uslugi/">Все направления <i>↗</i></a></div>
<div class="cards">${services.map(([title,text,path,d],i)=>`<a class="card" href="${base}${path}/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg><small>0${i+1}</small><h3>${title}</h3><p>${text}</p><i>↗</i></a>`).join('')}</div></section>
${n===2?stats:''}
<section id="about"><div class="wrap split"><img loading="lazy" src="assets/team.jpg" alt="Строители на объекте"><div><div class="eyebrow">О компании</div><h2>Одна команда на весь проект</h2><p>За вашу задачу отвечает один специалист. Если для контракта нужны и допуск, и лицензия, он подключит коллег и соберёт общий план работ.</p><p>Заранее согласуем сроки и стоимость. О ходе работы сообщаем письменно.</p><a href="${base}kompaniya/">О компании <i>↗</i></a></div></div></section>
<section class="wrap split" id="work"><h2>Как работаем</h2><div>${steps.map(([t,p],i)=>`<details ${i?'':'open'}><summary>0${i+1}　${t}</summary><p>${p}</p></details>`).join('')}</div></section>
</main><footer id="contacts"><div class="wrap"><h2>Обсудим вашу задачу?</h2><div class="actions">${phone}<a href="mailto:info@kirichenko-consulting.ru">info@kirichenko-consulting.ru</a><a href="https://t.me/agent_ed">Telegram ↗</a></div><div class="row">${logo}<a href="#top">Наверх ↑</a></div></div></footer>
<aside aria-label="Выбор дизайна"><a class="all" href="./">← Все варианты</a>${pages.map((p,i)=>`<a href="${p}" ${n===i?'aria-current="page"':''}>${i+1}</a>`).join('')}</aside>
<dialog><button aria-label="Закрыть" id="close">×</button><h3>Обсудить задачу</h3><p>Расскажите, какой документ нужен и к какому сроку.</p>${phone}<a href="https://t.me/agent_ed">Написать в Telegram ↗</a><a href="mailto:info@kirichenko-consulting.ru">info@kirichenko-consulting.ru</a></dialog>
<script src="ui.js"></script></body></html>`)
})


import './consulting.mjs'
import './b2/build.mjs'
import './type-samples.mjs'

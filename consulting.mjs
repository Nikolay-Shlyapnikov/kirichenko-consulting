import {writeFileSync} from 'node:fs'
const root='https://kirichenko-consulting.ru/'
const link=(slug,title)=>`<a href="${root}${slug}/">${title}</a>`
const tel='<a class="phone" href="tel:+74950673727">+7 (495) 067-37-27</a>'
const mail='<a href="mailto:info@kirichenko-consulting.ru">info@kirichenko-consulting.ru</a>'
const brand='<a class="brand" href="#top"><img src="assets/logo.svg" alt=""><span>Кириченко<small>Консалтинг</small></span></a>'
const groups=[
 ['Вступление в СРО','sro','M3 21V7l10-4v18M13 10h8v11M1 21h22M7 10h2m-2 4h2m-2 4h2m8-4h1m-1 4h1',[
 ['sro/stroiteley','СРО строителей'],['sro/proektirovshchikov','СРО проектировщиков'],['sro/izyskateley','СРО изыскателей'],['proverka-sro','Проверка СРО']]],
 ['Специалисты и НОК','nrs','M16 21v-2a7 6 0 0 0-14 0v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 4q6 3 0 7m2 3q5 1 4 7',[
 ['nrs','Специалисты НРС'],['nok','Независимая оценка квалификации'],['blog/reestr-nrs-proverka','Проверка записи в реестре']]],
 ['Лицензирование','licenzii','M13 21H4V2h12l4 4v5M8 7h6m-6 4h4m9 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0m-5 2v4l2-1 2 1v-4',[
 ['licenzii/mchs','Лицензия МЧС'],['licenzii/minkult','Лицензия Минкультуры']]],
 ['Аккредитация ФКР','fkr-615','M12 2l9 4v5q0 7-9 11Q3 18 3 11V6Z M8 12l3 3 5-6',[
 ['fkr-615','Отбор подрядчиков по 615-ПП'],['blog/zakazy-dlya-stroiteley','Закупки и капитальный ремонт']]],
 ['Тендеры и гарантии','tendery','M2 9l10-6 10 6H2Zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20',[
 ['tendery','Сопровождение тендеров'],['tendery/bankovskie-garantii','Банковские гарантии'],['blog/specialisty-na-tender','Специалисты для тендера']]],
 ['Строительные споры','tendery/spory','M12 2v19M6 22h12M3 6h18M5 6l-4 9h8L5 6m14 0-4 9h8l-4-9M1 15q4 6 8 0m6 0q4 6 8 0',[
 ['tendery/spory','Споры по договорам подряда'],['kontakty','Передать документы на разбор']]]
]
const icon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`
const prices=[
 ['СРО строителей','от 100 000 ₽','Минимальный взнос в фонд возмещения вреда','sro/stroiteley'],
 ['СРО проектировщиков','от 50 000 ₽','Минимальный взнос в фонд возмещения вреда','sro/proektirovshchikov'],
 ['СРО изыскателей','от 50 000 ₽','Минимальный взнос в фонд возмещения вреда','sro/izyskateley'],
 ['Лицензия МЧС','от 70 000 ₽','Сопровождение получения лицензии','licenzii'],
 ['Аккредитация ФКР','от 85 000 ₽','Сопровождение предварительного отбора','fkr-615'],
 ['Подбор специалистов НРС','По запросу','Зависит от профиля и количества специалистов','nrs']
]
const contact=(text='Получить консультацию')=>`<button class="btn" data-open>${text} <b>→</b></button>`
const header=`<header><div class="wrap bar">${brand}<div class="location">Москва, Ленинградский пр-т, 37<small>Работаем по всей России</small></div><div class="reach">${tel}${mail}</div>${contact('Связаться с нами')}<button id="toggle" aria-expanded="false" aria-controls="nav" aria-label="Меню">☰</button></div>
<nav id="nav"><div class="wrap links"><details><summary>Все услуги　⌄</summary><div>${groups.map(([name,slug])=>link(slug,name)).join('')}</div></details><a href="#services">Направления</a><a href="#price">Стоимость</a><a href="#about">О компании</a><a href="#articles">Статьи</a><a href="#faq">Вопросы и ответы</a><a href="#contacts">Контакты</a></div></nav></header>`
const stats=`<div class="numbers wrap"><div><strong>9 лет</strong>в строительном консалтинге</div><div><strong>60+</strong>СРО, с которыми работаем</div><div><strong>5 000</strong>клиентов по всей России</div></div>`
const catalog=`<section class="wrap" id="services"><div class="row"><h2>Направления работы</h2>${link('uslugi','Все услуги →')}</div><div class="grid">${groups.map(([title,slug,d,items])=>`<article>${icon(d)}<h3>${link(slug,title)}</h3>${items.map(a=>link(...a)).join('')}</article>`).join('')}</div></section>`
const price=`<section id="price" class="tint"><div class="wrap"><div class="row"><h2>Стоимость и сроки</h2>${contact('Запросить расчёт')}</div>
<p>Срок подготовки зависит от комплекта документов и даты подачи заявки. Согласуем график до начала работы.</p>
<div class="table">${prices.map(([title,value,detail,slug])=>`<div>${link(slug,title)}<span>${detail}</span><strong>${value}</strong></div>`).join('')}</div>
<p class="note">Взнос в фонд СРО указан для первого уровня ответственности. Другие взносы, страхование и работу по сопровождению рассчитаем отдельно.</p></div></section>`
const about=`<section class="wrap split" id="about"><img loading="lazy" src="assets/plans.webp" alt="Разбор чертежей проекта"><div><div class="tag">Кириченко Консалтинг</div><h2>Как мы работаем</h2>
<ol><li><strong>Обсуждаем контракт</strong>За 15 минут выясним, какие работы вы выполняете, где находится объект и когда нужно подать заявку.</li><li><strong>Согласуем смету</strong>Покажем расходы на сопровождение и обязательные платежи отдельными строками.</li><li><strong>Готовим документы</strong>Проверим опыт и квалификацию сотрудников. Соберём комплект и сопроводим подачу до решения.</li></ol>${link('kompaniya','Подробнее о компании →')}</div></section>`
const articles=`<section class="wrap" id="articles"><div class="row"><h2>Разборы для подрядчиков</h2>${link('blog','Все статьи →')}</div><div class="grid">${[['СРО','Из чего складывается стоимость первого года в СРО','polnaya-stoimost-dopuska-sro'],['Капитальный ремонт','Где искать заказы и как пройти отбор ФКР','zakazy-dlya-stroiteley'],['Кадры','Как проверить специалиста в реестре НРС','reestr-nrs-proverka']].map(([tag,title,path])=>`<a href="${root}blog/${path}/"><small>${tag}</small><h3>${title}</h3>Читать статью →</a>`).join('')}</div></section>`
const faq=`<section id="faq" class="tint"><div class="wrap"><h2>Частые вопросы</h2>${[['Что подготовить к консультации?','Пришлите требования заказчика или ссылку на закупку. Укажите регион, виды работ и срок подачи. Если договора ещё нет, начнём с описания задачи.'],['Можно ли работать дистанционно?','Да, ведём компании по всей России. Документы для предварительного разбора можно отправить по электронной почте.'],['Кому перечислять взносы?','Взносы вы перечисляете напрямую в СРО. Нашу работу оплачиваете отдельно по договору.'],['Что делать, если проверка СРО уже назначена?','Пришлите уведомление и перечень запрошенных документов. Сопоставим их с тем, что уже есть у компании, и составим план подготовки.']].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`
const footer=`<footer id="contacts"><div class="wrap"><div class="row"><h2>Обсудить задачу</h2>${contact('Выбрать способ связи')}</div><div class="row">${tel}${mail}<a href="https://t.me/agent_ed">Telegram ↗</a><span>Москва, Ленинградский пр-т, 37</span></div><div class="row">${brand}${link('oae','Отдельное направление · Бизнес в ОАЭ')}${link('politika-konfidencialnosti','Конфиденциальность')}<a href="#top">Наверх ↑</a></div></div></footer>
<dialog><button id="close" aria-label="Закрыть">×</button><h2>Консультация</h2><p>Расскажите о работах и сроках. Если есть требования заказчика, приложите их к письму.</p>${tel}${mail}<a href="https://t.me/agent_ed">Написать в Telegram ↗</a></dialog>`
const corporate=`<div class="cover"><div class="wrap split"><div><div class="tag">Юридическое сопровождение</div><h1>Строительный консалтинг для подрядчиков</h1><p>Поможем вступить в СРО, подобрать специалистов НРС и получить лицензии. Подготовим компанию к отбору фонда капитального ремонта.</p><div class="actions">${contact()}<a href="#services">Наши услуги ↓</a></div></div><img src="assets/site.webp" alt="Строители на площадке монолитного здания"></div></div>`
const commercial=`<div class="cover"><div class="wrap split"><div><div class="tag">Строительный консалтинг</div><h1>Вступление в СРО и лицензирование</h1><p>Подберём СРО под ваш контракт, проверим специалистов и подготовим документы к подаче.</p><ul><li>Отдельный расчёт взносов и услуг</li><li>Сроки и стоимость в договоре</li><li>Один специалист от заявки до решения</li></ul></div>
<form><h2>Узнать стоимость</h2><label>Выберите услугу<select id="service">${prices.map(([name])=>`<option>${name}</option>`).join('')}</select></label>
<output aria-live="polite"></output><label>Регион компании<input name="region" placeholder="Например, Московская область" maxlength="80"></label>
<button class="btn">Подготовить письмо <b>→</b></button><small>Откроется черновик в вашей почтовой программе. Вы сами отправите запрос.</small></form></div></div>`
const portal=`<div class="wrap directory"><div class="side"><h2>Каталог услуг</h2>${groups.map(([title,slug,d])=>`<a href="${root}${slug}/">${icon(d)}${title}<b>›</b></a>`).join('')}</div><div class="feature"><div class="tag">Подрядчикам и проектировщикам</div><h1>СРО, лицензии и аккредитация ФКР</h1><p>Найдите услугу или разбор требований к вашему контракту.</p>
<label class="search">${icon('M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 7 7')}<input type="search" aria-label="Поиск по услугам и статьям" placeholder="Поиск по услугам и статьям"></label>
<div id="results" aria-live="polite"></div><div class="quick">Часто ищут ${['МЧС','НОК','СРО'].map(t=>`<button>${t}</button>`).join('')}</div></div></div>`
const layouts={
 firm:corporate+stats+catalog+about+price+articles+faq,
 estimate:commercial+price+catalog+stats+about+faq+articles,
 guide:portal+articles+catalog+price+about+stats+faq
}
for(const [id,body] of Object.entries(layouts)){
const name={firm:'Юридическое сопровождение',estimate:'Стоимость услуг',guide:'Каталог услуг'}[id]
writeFileSync(id+'.html',`<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${name} | Кириченко Консалтинг</title><meta name="robots" content="noindex,nofollow">
<link rel="icon" href="assets/logo.svg"><link rel="stylesheet" href="consulting.css"></head>
<body id="top" class="${id}">${header}<main>${body}</main>${footer}
<aside><a href="./">← Все варианты</a>${Object.keys(layouts).map((key,i)=>`<a href="${key}.html" ${id===key?'aria-current="page"':''}>${'ABC'[i]}</a>`).join('')}</aside>
<script src="consulting.js"></script></body></html>`)
}
export {tel, mail, brand, stats, groups, icon, prices, faq, about}

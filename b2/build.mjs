import {generate} from '../versions.mjs'
import {writeFileSync} from 'node:fs'
import {tel,mail,brand,stats,groups,icon,prices,faq,about} from '../consulting.mjs'
import {categories,services} from './services.mjs'
import {articles as archive} from './articles.mjs'
import {library} from '../editorial/library.mjs'

import {director} from '../editorial/director.mjs'
for(const articles of [archive,library]){
const current=articles===library
const ordered=current?blogOrder(articles):articles
const guideLinks={nopriz:'stazh-nrs',sro:'region-sro',fkr:'otbor-fkr',audit:'specialisty-dlya-sro',nrs:'proverka-nrs',nok:'vybor-cok',builders:'stoimost-sro',licenses:'raboty-mchs'}
const logo=brand.replace('#top','index.html').replace('assets/','../assets/')
const names={index:'Главная',catalog:'Услуги',cost:'Стоимость',company:'О компании',reviews:'Отзывы',blog:'Статьи',contacts:'Контакты',examples:'Примеры задач'}
for (const [k,v] of Object.entries(services)) names[k]=v[0]
if(current)names.director='О директоре'
for (const a of articles) names[a.id]=a.title
const url=id=>id+'.html'
const link=(id,text=names[id])=>`<a href="${url(id)}">${text}</a>`
const button=(text='Получить консультацию',id='')=>`<button class="btn" data-open="${id}">${text} <b>→</b></button>`
const catalog=(mini=false)=>`<div class="${mini?'mega':'grid catalog'}">${categories.map(([name,id,...children],i)=>`<div>${mini?'':icon(groups[i][2])}<h3>${link(id,name)}</h3>${[...(i<3?[]:[id]),...children].map(k=>link(k,k==='otbor-fkr'?'Инструкция по отбору':names[k])).join('')}</div>`).join('')}${mini?link('catalog','Все услуги →'):''}</div>`
const nav=`<header><div class="wrap bar">${logo}<div class="location">Москва, Ленинградский пр-т, 37<small>Работаем по всей России</small></div><div class="reach">${tel}${mail}</div>${button('Задать вопрос')}<button id="toggle" aria-expanded="false" aria-label="Меню" aria-controls="nav">☰</button></div>
<nav id="nav"><div class="wrap links"><details><summary>☰　Услуги　⌄</summary>${catalog(true)}</details>${link('cost')}<details><summary>О компании　⌄</summary><div class="sub">${link('company','Компания и команда')}${link('examples')}<a href="company.html#docs">Документы и реквизиты</a></div></details>${link('reviews')}${link('blog')}${link('contacts')}<button data-search>${icon('M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 7 7')} Поиск</button></div></nav></header>`
const legal='ООО «Кириченко Консалтинг»'
const address='125167, Москва, Ленинградский проспект, д. 37'
const docs=`<section class="wrap" id="docs"><h2>Документы и реквизиты</h2><div class="columns"><div><h3>${legal}</h3>ИНН 9729068959 · КПП 770301001<br>ОГРН 1177746313810<br>Регистрация 29 марта 2017 года</div><div class="list"><a href="https://egrul.nalog.ru/">Проверить компанию по ИНН в ЕГРЮЛ ↗</a><a href="https://kirichenko-consulting.ru/rekvizity/">Полные реквизиты ↗</a><a href="https://kirichenko-consulting.ru/oferta/">Условия оказания услуг ↗</a></div></div></section>`
const tg='<a href="https://t.me/agent_ed">Telegram ↗</a>'
const footer=`<footer><div class="wrap"><div class="row"><h2>Обсудить вашу задачу</h2>${button('Связаться со специалистом')}</div><div class="foot"><div>${logo}${tel}${mail}${tg}</div><div>${categories.map(([,id])=>link(id)).join('')}</div><div>${['company','examples','reviews','blog','contacts','uae'].map(id=>link(id)).join('')}</div><div>${address}<a href="company.html#docs">Реквизиты</a><a href="https://kirichenko-consulting.ru/politika-konfidencialnosti/">Конфиденциальность</a><a href="../index.html">← Варианты дизайна</a><a href="#top">Наверх ↑</a></div></div><small>${legal} · ИНН 9729068959 · Информация на сайте не является публичной офертой.</small></div></footer>
<dialog id="request"><button class="close" aria-label="Закрыть">×</button><h2>Запрос специалисту</h2><form><label>Тема<input name="subject" required maxlength="160"></label><label>Задача и срок<textarea name="message" rows="4" placeholder="Регион, виды работ, дата подачи"></textarea></label><small>Письмо откроется в вашей почтовой программе. Проверьте текст и отправьте его самостоятельно.</small><button class="btn">Открыть почту →</button><button type="button" class="copy">Скопировать запрос</button></form>${mail}${tel}${tg}</dialog>
<dialog id="find"><button class="close" aria-label="Закрыть">×</button><h2>Поиск по сайту</h2><input type="search" placeholder="Например, СРО или ФКР" aria-label="Поиск по сайту"><div class="list" aria-live="polite"></div></dialog>`
const published='2026-12-22'
const base='https://nikolay-shlyapnikov.github.io/kirichenko-consulting/b2/'
const meta={}
const search={}
function page(id,title,description,content,parents=[],post){
 const trail=id==='index'?[]:['index',...parents,id]
 const crumbs=trail.length?`<div class="wrap trail" aria-label="Хлебные крошки">${trail.map(k=>k===id?(post?'Статья':names[k]):link(k)).join(' / ')}</div>`:''
 const schema=[{ '@type':'Organization',name:legal,url:'https://kirichenko-consulting.ru/',telephone:'+74950673727'}]
 if(trail.length)schema.push({'@type':'BreadcrumbList',itemListElement:trail.map((k,i)=>({'@type':'ListItem',position:i+1,name:names[k],item:base+url(k)}))})
 if(post)schema.push({'@type':'Article',headline:title,description,datePublished:post.published||published,dateModified:post.published||published,image:new URL('../assets/'+post.photo+'.webp',base).href,mainEntityOfPage:base+url(id)})
 meta[id]=[names[id],description,post?.text||'']
 const html=`<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Кириченко Консалтинг</title><meta name="description" content="${description}"><meta name="robots" content="noindex,follow">
<link rel="icon" href="../assets/logo.svg"><link rel="stylesheet" href="../consulting.css"><link rel="stylesheet" href="site.css">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':schema})}</script></head>
<body id="top" class="b2"><a class="skip" href="#main">К содержанию</a>${nav}<main id="main">${crumbs}${content}</main>${footer}<script src="search.js"></script><script src="site.js"></script></body></html>`
 if(!current)writeFileSync(new URL(url(id),import.meta.url),html)
 generate(id,html,{ordered,current,search,names,trail,post,published,nav,logo,tel,mail,stats,directory,calc,steps,team,docs,examples,trust,faq,feed,contactBlock,button,reasons,prose})
}
const banner=(title,desc)=>`<div class="wrap heading"><h1>${title}</h1><p>${desc}</p></div>`
const range=['builders','design','survey','mchs','fkr','nrs']
const rates=prices.map(p=>p.slice(1,3))
rates[5]=['от 35 000 ₽','Подбор и оформление специалиста НРС в штат']
function calc(selected='builders'){
 const choices=[...new Set([selected,...range,...Object.keys(services)])]
 return `<form class="calc"><h2>Узнать стоимость</h2><label>Направление<select name="service">${choices.map(k=>`<option value="${k}" data-rate="${range.indexOf(k)}">${names[k]}</option>`).join('')}</select></label>
 <label class="comp"><input type="checkbox"> Включить взнос в КФ ОДО</label>
 <output aria-live="polite"></output><small class="fine"></small><button class="btn">Запросить точный расчёт <b>→</b></button><a class="detail">Подробнее об услуге →</a></form>`
}
const price=`<section class="tint"><div class="wrap"><div class="row"><h2>Стоимость услуг и взносов</h2>${link('cost','К расчёту →')}</div><div class="table">${range.map((id,i)=>`<div>${link(id)}<span>${rates[i][1]}</span><strong>${rates[i][0]}</strong></div>`).join('')}</div><p class="note">Для СРО приведён взнос в фонд возмещения вреда на первом уровне. Другие платежи и сопровождение считаем отдельно. Срок согласуем после разбора документов.</p></div></section>`
const cards=list=>`<div class="grid posts">${list.map(a=>`<a href="${url(a.id)}" data-topic="${a.topic}"><img loading="lazy" src="../assets/${a.photo}.webp" alt="${a.alt}"><small>${a.topic} · ${minutes(a)} мин чтения</small><h3>${a.title}</h3><p>${a.desc}</p><span>Читать статью →</span></a>`).join('')}</div>`
function minutes(a){return Math.ceil(a.text.split(/\s+/).length/170)}
function feed(list=articles.slice(0,3)){return `<section class="wrap"><div class="row"><h2>Разборы для подрядчиков</h2>${link('blog','Все статьи →')}</div>${cards(list)}</section>`}
const directory=`<section class="wrap"><div class="row"><h2>Услуги для бизнеса</h2>${link('catalog','Открыть каталог →')}</div>${catalog()}</section>`
const intro=`<div class="hero"><div class="wrap split"><div><div class="tag">Строительный консалтинг</div><h1>Вступление в СРО<br>и лицензирование</h1><p>Поможем подготовиться к контракту. Проверим требования заказчика, подберём специалистов и сопроводим подачу документов.</p>
<div class="actions"><a class="btn" href="catalog.html">Выбрать услугу <b>→</b></a>${link('examples','Примеры задач →')}</div></div>${calc()}</div></div>`
const reasons=`<section class="tint"><div class="wrap"><h2>Что вы получите до подачи</h2><div class="grid">${[['Перечень документов','Свяжем каждое требование заказчика с конкретным подтверждением. Укажем, чего пока не хватает.'],['Расчёт на первый год','Покажем, сколько перечислить в фонды, когда вносить регулярные платежи и сколько стоит сопровождение.'],['План с датами','Закрепим ответственного специалиста. Согласуем сроки и будем письменно сообщать, что уже сделано.']].map(([t,d])=>`<div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>`
const exampleList=[['Два контракта по 55 и 45 млн рублей','Проверяем, как новый тендер повлияет на взнос в фонд договорных обязательств.','urovni-sro'],['Кровля и фасад в одной смете','Выделяем принятые работы по кровле для подтверждения опыта на отборе ФКР.','otbor-fkr'],['Два инженера с одинаковой фамилией','Сопоставляем номер записи с документами, чтобы подтвердить нужного специалиста.','proverka-nrs']]
const examples=`<section class="wrap"><h2>Примеры задач</h2><p>Учебные ситуации из практики строительного подряда с пошаговыми решениями.</p><div class="grid">${exampleList.map(([t,d,k])=>`<a href="${url(k)}"><h3>${t}</h3><p>${d}</p>Посмотреть решение →</a>`).join('')}</div></section>`
const trust=`<section class="tint"><div class="wrap row"><div><h2>Отзывы и рекомендации</h2><p>Нужен пример работы в вашем регионе? Укажите вид договора и задачу. Уточним, какими рекомендациями можно поделиться с согласия клиентов.</p></div>${link('reviews','Запросить рекомендации →')}</div></section>`
const team=`<section class="wrap split"><img loading="lazy" src="../assets/inspection.webp" alt="Осмотр строительной площадки"><div><div class="tag">О компании</div><h2>Кириченко Консалтинг</h2><p>С 2017 года помогаем строительным компаниям, проектировщикам и изыскателям готовиться к контрактам. Работаем дистанционно из Москвы.</p><p>Генеральный директор Эдуард Кириченко. Вопросы по СРО, лицензиям, закупкам и специалистам ведут профильные сотрудники. За связь с вами отвечает один человек.</p>${link('company','О команде и документах →')}</div></section>`
const contactBlock=`<section class="wrap split"><div><h2>Контакты</h2><p>${address}</p><div class="list">${tel}${mail}${tg}<a href="https://yandex.ru/maps/?text=Москва%20Ленинградский%20проспект%2037">Открыть в Яндекс Картах ↗</a></div>${button('Подготовить обращение')}</div><iframe loading="lazy" title="Карта района офиса в Москве" src="https://yandex.ru/map-widget/v1/?text=Москва%20Ленинградский%20проспект%2037&amp;z=16"></iframe></section>`
const steps=about.replace('src="assets/','src="../assets/').replace('https://kirichenko-consulting.ru/kompaniya/','company.html')
page('index','Вступление в СРО, лицензирование и аккредитация ФКР','Помощь строительным компаниям по всей России. Сравните взносы, выберите услугу и подготовьте документы к контракту.',intro+stats+directory+price+steps+reasons+team+docs+trust+examples+faq+feed()+contactBlock)
page('cost','Расчёт взносов СРО и стоимости сопровождения','Сравните суммы для строительных, проектных и изыскательских организаций, узнайте цены сопровождения ФКР и лицензирования.',`<section class="wrap split"><div><h1>Расчёт стоимости</h1><p>Для нового участника СРО считаем минимальные взносы первого уровня. Выберите профиль. Если нужен фонд обеспечения договорных обязательств (КФ ОДО), включите его в расчёт.</p><p>Для действующих членов нужно учесть уже внесённые суммы.</p>${link('stoimost-sro','Как составить смету на год →')}</div>${calc()}</section>`+price+faq)
page('company','О компании и команде','История, специалисты и регистрационные сведения ООО «Кириченко Консалтинг».',banner('О компании','Юридическое сопровождение для подрядчиков по всей России.')+stats+team.replace(link('company','О команде и документах →'),'')+reasons+docs+trust)
page('reviews','Отзывы и рекомендации клиентов','Как запросить рекомендации по вашему направлению и проверить сведения о компании.',banner('Отзывы и рекомендации','Публичных отзывов в этом разделе пока нет. Можно запросить рекомендации по конкретному направлению или поделиться опытом работы с нами.')+`<section class="wrap columns"><div><h2>Запросить рекомендации</h2><p>Укажите профиль работ, регион и вид услуги. Уточним, есть ли подходящий пример с разрешением на передачу.</p>${button('Запросить рекомендации','Рекомендации клиентов')}</div><div><h2>Оставить отзыв</h2><p>Напишите, с какой задачей обратились, что удалось сделать и что стоит улучшить. Не включайте сведения о третьих лицах.</p>${button('Написать отзыв','Отзыв о работе')}</div></section>`+docs,['company'])
page('examples','Примеры задач подрядчиков','Как проверить лимиты, документы по капремонту и сведения о специалисте на примерах.',banner('Задачи подрядчиков','Выберите ситуацию, похожую на вашу.')+examples+faq,['company'])
page('contacts','Контакты и реквизиты','Адрес офиса в Москве, телефон, электронная почта и реквизиты компании.',banner('Связаться с нами','При первом обращении достаточно указать регион, вид работ и срок. Для разбора закупки приложите ссылку на извещение.')+contactBlock+docs)
const filters=topics=>`<div class="filter"><input type="search" aria-label="Поиск в разделе" placeholder="Введите название или вопрос"><select aria-label="Раздел"><option value="">Все темы</option>${topics.map(t=>`<option>${t}</option>`).join('')}</select></div><p hidden id="empty">Ничего не найдено. Попробуйте другое слово или выберите все темы.</p>`
page('catalog','Каталог услуг для строительных компаний','СРО, специалисты, лицензии, закупки, аккредитация подрядчиков и строительные споры.',banner('Каталог услуг','Выберите направление или найдите услугу по названию.')+`<section class="wrap filtered">${filters(categories.map(c=>c[0]))}${catalog()}</section>`+faq)
page('blog','Статьи о СРО, капремонте и специалистах НРС','Пошаговые разборы для строительных компаний с примерами смет, таблицами, инструкциями и ссылками на источники.',banner('Статьи для подрядчиков',current?'30 практических разборов для строителей, проектировщиков и изыскателей. Выберите тему или найдите статью по вопросу, номеру закона или виду работ.':'Разбираем договоры, расходы и документы на примерах. В каждой статье есть ссылки для самостоятельной проверки.')+`<section class="wrap filtered">${filters([...new Set(articles.map(a=>a.topic))])}${cards(ordered)}</section>`)
if(current)page('director','Эдуард Кириченко','Основатель и генеральный директор «Кириченко Консалтинг».',director,['company'])
for(const [id,[title,desc,data,work,result,article]] of Object.entries(services)){
 const [,parent,...siblings]=categories.find(c=>c.slice(1).includes(id))
 const related=articles.filter(a=>a.id===article||a.service===id||a.also?.includes(id))
 if(current){
   const priority=guideLinks[id]
   const chosen=articles.find(a=>a.id===priority)
   if(chosen&&!related.includes(chosen))related.push(chosen)
   if(id==='licenses')related.push(articles.find(a=>a.id==='raboty-heritage'))
   related.sort((a,b)=>Number(b.id===priority)-Number(a.id===priority)||Number(b.service===id)-Number(a.service===id))
 }
 const subs=parent===id?siblings:[parent,...siblings.filter(k=>k!==id)]
 const sections=[['Что понадобится',data+'.'],['Что мы сделаем',work],['Результат',result],['Как определим срок','Сверим дату подачи с готовностью документов. В плане отдельно укажем срок нашей работы и время рассмотрения сторонней организацией.']]
 page(id,title,desc,`<section class="wrap split service"><div><h1>${title}</h1><p>${desc}</p><div class="list">${subs.map(k=>link(k)).join('')}${id==='fkr'?link('examples','Примеры разбора документов'):''}</div>${button('Обсудить задачу',title)}</div>${calc(id)}</section><section class="tint"><div class="wrap columns">${sections.map(([h,p])=>`<div><h2>${h}</h2><p>${p}</p></div>`).join('')}</div></section>`+(related.length?feed(current?related.slice(0,3):related):directory)+faq,['catalog',...(parent!==id?[parent]:[])])
}
function compare(){return `<form class="compare"><h3>Сравните свои предложения</h3><p class="note">Введите суммы в рублях. В первую строку включите все разовые взносы, в последнюю все прочие расходы за год без повторов.</p>
<div class="pair"><b>Расход</b><b>СРО А</b><b>СРО Б</b></div>
${[['Разово',100000,110000],['В месяц',8000,6000],['Прочее за год',6000,6000]].map(([label,a,b])=>`<div class="pair"><span>${label}</span>${[a,b].map((value,i)=>`<input type="number" step="any" min="0" max="999999999" required aria-label="${label}, СРО ${i?'Б':'А'}" value="${value}">`).join('')}</div>`).join('')}
<output aria-live="polite"></output><button type="reset">Вернуть пример</button></form>`}
function prose(text){
 let index=0
 return text.split('\n').reduce((blocks,line)=>{
 const type=line.startsWith('|')?'table':line.startsWith('- ')?'ul':''
 if(type && blocks.at(-1)?.type===type)blocks.at(-1).lines.push(line)
 else blocks.push({type,lines:[line]})
 return blocks
 },[]).map(({type,lines})=>{
 const t=lines[0]
 if(type==='table')return '<div class="scroll"><table>'+lines.map((l,i)=>'<tr>'+l.slice(1).split('|').map(v=>i?'<td>'+v+'</td>':'<th scope="col">'+v+'</th>').join('')+'</tr>').join('')+'</table></div>'
 if(type==='ul')return '<ul>'+lines.map(l=>'<li>'+l.slice(2)+'</li>').join('')+'</ul>'
 if(t==='[compare]')return compare()
 if(t.startsWith('## '))return `<h2 id="part${++index}">${t.slice(3)}</h2>`
 if(t.startsWith('>'))return '<blockquote>'+t.slice(1)+'</blockquote>'
 return '<p>'+t.replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,label,path)=>path.startsWith('https:')?`<a href="${path}">${label}</a>`:link(path,label))+'</p>'
 }).join('')
}
for(const a of articles){
 const toc=a.text.split('\n').filter(l=>l.startsWith('## ')).map((l,i)=>`<a href="#part${i+1}">${l.slice(3)}</a>`).join('')
 page(a.id,a.title,a.desc,`<div class="wrap reader"><article><div class="tag">${a.topic} · ${(a.published||published).split("-").reverse().join(".")} · ${minutes(a)} мин</div><h1>${a.title}</h1><img src="../assets/${a.photo}.webp" alt="${a.alt}"><details class="mobileToc"><summary>Содержание</summary>${toc}</details>${prose(a.text)}<h2 id="sources">Источники</h2><div class="list">${a.sources.map(([label,href])=>`<a href="${href}">${label} ↗</a>`).join('')}</div><p class="note">${a.updated?'Обновлено 23 декабря 2026 года.':'Материал подготовлен '+(a.published?23:22)+' декабря 2026 года.'} Перед подачей проверьте действующую редакцию требований и условия вашей процедуры.</p><div class="call"><h3>${link(a.service)} →</h3>${button('Задать вопрос по статье',a.title)}</div></article><div class="toc"><strong>Содержание</strong>${toc}<a href="#sources">Источники</a>${link(a.service,'Услуга · '+names[a.service]+' →')}</div></div>`+feed(articles.filter(x=>x!==a).sort((x,y)=>relevance(a,y)-relevance(a,x)).slice(0,3)),['blog'],a)
}
if(!current)writeFileSync(new URL('search.js',import.meta.url),'const pages='+JSON.stringify(meta)+';\nconst rates='+JSON.stringify(rates))

if(current)writeFileSync(new URL('../b5-search.js',import.meta.url),'const pages='+JSON.stringify(search)+';\nconst rates='+JSON.stringify(rates))

function blogOrder(items){
 const groups=new Map()
 for(const a of items){
   if(!groups.has(a.topic))groups.set(a.topic,[])
   groups.get(a.topic).push(a)
 }
 const result=[]
 while(result.length<items.length){
   for(const group of groups.values())if(group.length)result.push(group.shift())
 }
 return result
}
function relevance(a,b){return Number(b.topic===a.topic)+(current?(a.text.includes(']('+b.id+')')?5:0)+(b.service===a.service?2:0):0)}
}

import {pages,guidance} from './semantics.mjs'
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {landing} from './service-pages.mjs'
import {serviceTools} from './service-tools.mjs'
import {contacts} from './contact-blocks.mjs'
const asset=file=>'../'+file+'?v='+createHash('sha256').update(readFileSync(new URL(file,import.meta.url))).digest('hex').slice(0,10)

const site='https://nikolay-shlyapnikov.github.io/kirichenko-consulting/'
const brand='Кириченко Консалтинг'
const stylesheet=createHash('sha256').update(readFileSync(new URL('b5.css',import.meta.url))).digest('hex').slice(0,10)
const absolute=id=>id==='index'?site:site+'b5/'+id+'.html'
const types={contacts:'ContactPage',company:'AboutPage',catalog:'CollectionPage',blog:'CollectionPage',examples:'CollectionPage'}
const escape=text=>text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const company={'@type':'Organization','@id':site+'#company',name:brand,legalName:'ООО «Кириченко Консалтинг»',url:'https://kirichenko-consulting.ru/',telephone:'+74950673727',email:'info@kirichenko-consulting.ru',taxID:'9729068959',address:{'@type':'PostalAddress',postalCode:'125167',addressLocality:'Москва',streetAddress:'Ленинградский проспект, д. 37',addressCountry:'RU'}}
const publisher={'@id':company['@id']}
const website={'@type':'WebSite','@id':site+'#site',name:brand,url:site,inLanguage:'ru',publisher}

function head(id,{names,trail,post,published,ordered},title,description){
 const url=absolute(id)
 const photo=id==='director'?'eduard-company':post?.photo||'2'
 const image=site+'assets/'+photo+'.webp'
 const page={'@type':types[id]||'WebPage','@id':url+'#page',url,name:title,description,inLanguage:'ru',isPartOf:{'@id':website['@id']}}
 const graph=[company,website,page]
 if(id==='director'){
   page['@type']='ProfilePage'
   page.mainEntity={'@type':'Person','@id':url+'#director',name:'Эдуард Кириченко',jobTitle:'Генеральный директор',worksFor:publisher,image,url}
 }
 if(id==='blog'){
   page.mainEntity={'@type':'ItemList',numberOfItems:ordered.length,itemListElement:ordered.map((a,i)=>({'@type':'ListItem',position:i+1,name:a.title,url:absolute(a.id)}))}
 }
 if(trail.length){
   page.breadcrumb={'@id':url+'#trail'}
   graph.push({'@type':'BreadcrumbList',...page.breadcrumb,itemListElement:trail.map((key,i)=>({'@type':'ListItem',position:i+1,name:names[key],item:absolute(key)}))})
 }
 if(post){
   const date=post.published||published
   page.mainEntity={'@id':url+'#post'}
   graph.push({'@type':'BlogPosting',...page.mainEntity,mainEntityOfPage:{'@id':page['@id']},headline:post.title,articleSection:post.topic,description,image,datePublished:date,dateModified:post.updated||date,citation:post.sources.map(([,link])=>link),publisher,inLanguage:'ru'})
 }else if(guidance[id]){
   page.mainEntity={'@id':url+'#service'}
   graph.push({'@type':'Service',...page.mainEntity,name:names[id],serviceType:pages[id][0],description,url,provider:publisher})
 }
 return `<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="${url}">
<meta property="og:locale" content="ru_RU">
<meta property="og:type" content="${post?'article':'website'}">
<meta property="og:site_name" content="${brand}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:alt" content="${escape(post?.alt||'Фасады делового центра')}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')}</script>`
}

const guides=new Map(readFileSync(new URL('./editorial/services.md',import.meta.url),'utf8')
 .trim().split(/^# /m).slice(1).map(block=>{
   const [id,title,...lines]=block.trim().split(/\r?\n/)
   const topics=[],questions=[]
   for(let i=0;i<lines.length;i+=2){
     const heading=lines[i],body=lines[i+1]
     if(!heading||!body)throw Error('Incomplete service guide: '+id)
     if(heading.startsWith('?'))questions.push(`<details><summary>${heading.slice(1)}</summary><p>${body}</p></details>`)
     else topics.push(`<div><h3>${heading}</h3><p>${body}</p></div>`)
   }
   return [id,{overview:`<section class="wrap service-guide"><h2>${title}</h2>${topics.join('')}</section>`,
     faq:questions.join('')}]
 }))

function serviceSection(id,names){
 const [question,answer,...links]=guidance[id]
 return `<section class="wrap advice"><h2>${question}</h2><p>${answer}</p>
 <ul>${links.map(key=>`<li><a href="${key}.html">${names[key]}</a></li>`).join('')}</ul></section>`
}

const directorVideo=`<section class="wrap fkr-intro" id="video">
 <div><div class="tag">Видео · 3 мин 26 сек</div>
 <h2>Как попасть в реестр подрядчиков ФКР</h2>
 <p>Эдуард Кириченко, генеральный директор «Кириченко Консалтинг», объясняет, какой опыт нужен подрядчику, как подтвердить выполненные работы и почему комиссия может отклонить заявку.</p>
 <a href="#otbory">Посмотреть график отборов ↓</a></div>
 <div class="director-video">
 <div class="movie">
  <video controls playsinline preload="none" width="1920" height="1080" poster="../assets/fkr-poster.jpg" aria-label="Как попасть в реестр подрядчиков ФКР. Эдуард Кириченко">
   <source src="../assets/company.mp4" type="video/mp4">
   <a href="../assets/company.mp4">Открыть видео</a>
  </video>
  <button type="button" hidden aria-label="Смотреть видео об отборе ФКР, 3 минуты 26 секунд"></button>
 </div>
 </div>
</section>
<script>
(()=>{
 const frame=document.querySelector('.director-video .movie')
 const video=frame.querySelector('video')
 const start=frame.querySelector('button')
 video.controls=false
 start.hidden=false
 start.onclick=()=>{
   start.hidden=true
   video.controls=true
   video.focus()
   video.play().catch(()=>{if(video.error)location.href=video.querySelector('source').src})
 }
})()
</script>`
export function optimize(id,html,data){
 if(id==='reviews'||guidance[id])html=html.replace('</head>',`<link rel="stylesheet" href="${asset('review-avatars.css')}"></head>`)
 if(id==='director')html=html.replace('</head>',`<link rel="stylesheet" href="${asset('director.css')}"></head>`)
 html=html.replace('<a href="company.html">Компания и команда</a>','$&<a href="director.html">О директоре</a>')
   .replace(/(<footer>[\s\S]*?<a href="company.html">О компании<\/a>)/,'$1<a href="director.html">О директоре</a>')
 const [topic,description=data.post?.desc,heading=topic]=pages[id]
 if(!description)throw Error('Missing description: '+id)
 const title=data.post&&topic.length>54?topic:topic+' | '+brand
 const {trail,names,post}=data
 // Preserve the approved hero and the full editorial titles.
 if(id!=='index'&&!post)html=html.replace(/<h1>.*?<\/h1>/,()=>'<h1>'+heading+'</h1>')
 if(trail.length){
   const path=trail.map((key,i)=>i===trail.length-1?`<li aria-current="page">${names[key]}</li>`:`<li><a href="${key==='index'?'../':key+'.html'}">${names[key]}</a></li>`).join('')
   html=html.replace(/<div class="wrap trail"[^>]*>.*?<\/div>/,()=>`<div class="wrap trail" role="navigation" aria-label="Хлебные крошки"><ol>${path}</ol></div>`)
 }
 if(guidance[id]){
   const guide=guides.get(id)
   const page=landing(id,data)
   if(id==='fkr')html=html.replace('</head>',`<link rel="stylesheet" href="${asset('fkr.css')}"><link rel="stylesheet" href="${asset('director-video.css')}"><script defer src="${asset('fkr.js')}"></script></head>`)
     .replace('<section class="wrap checklist">',directorVideo+'$&')
     .replace('<section class="wrap checklist">',`<section class="wrap" id="otbory">
       <div class="tag">Капитальный ремонт · 615-ПП</div>
       <h2>График предварительных отборов</h2>
       <p>До 100 извещений за последний месяц. Точное время окончания подачи заявок и статус процедуры проверьте в <a href="https://zakupki.gov.ru/epz/order/extendedsearch/results.html">ЕИС</a>.</p>
       <div class="selection" hidden>
         <label>Регион<select><option value="">Все регионы</option></select></label>
         <label>Вид работ<select><option value="">Все работы</option></select></label>
         <label>Номер извещения<input type="search" placeholder="Номер или его часть"></label>
         <label>По сроку подачи<select><option>Ближайшие</option><option>Поздние</option></select></label>
         <button type="button">Сбросить</button>
       </div>
       <div class="periods" role="group" aria-label="Срок подачи" hidden></div>
       <small role="status">Загружаем данные ГосПлана…</small>
       <noscript>Для просмотра графика включите JavaScript.</noscript>
       <div class="notices"></div>
       <div class="board-actions"><button class="more" hidden>Показать ещё</button>
       <button class="btn" data-open="Аккредитация ФКР">Обсудить участие <b>→</b></button></div>
     </section>$&`)
   html=serviceTools(id,html,page).replace('</head>',`<link rel="stylesheet" href="${asset('service-guide.css')}"><link rel="stylesheet" href="${asset('service-tools.css')}"><script defer src="${asset('service-tools.js')}"></script></head>`)
     .replace('<section class="tint">',page.menu+'$&')
     .replace('<section class="wrap checklist">',()=>page.example+guide.overview+page.main+'<section class="wrap checklist">')
     .replace(/<section id="faq"[\s\S]*?<\/section>/,()=>page.proof+`<section class="wrap" id="faq"><h2>Частые вопросы</h2>${guide.faq+page.questions}</section>`+serviceSection(id,names)+page.contact)
     .replace('<h2>Что понадобится</h2>','<h2>Документы для консультации</h2>')
     .replace('<h2>Что мы сделаем</h2>','<h2>Что входит в сопровождение</h2>')
     .replace('<h2>Результат</h2>','<h2>Что вы получите</h2>')
 }
 if(id==='catalog'||id==='blog'){
   html=html.replace('<section class="wrap filtered">','<section class="wrap filtered"><h2 class="sr-only">'+(id==='catalog'?'Направления услуг':'Все статьи')+'</h2>')
 }
 if(id==='index')html=html.replace('Направления работы','Услуги для строительных компаний')
 if(id==='cost')html=html.replace('<div class="table">','<div class="table" role="table" aria-label="Стоимость услуг и взносов">').replace(/<div>(<a [^<]+<\/a>)<span>([^<]+)<\/span><strong>([^<]+)<\/strong><\/div>/g,'<div role="row"><b role="rowheader">$1</b><span role="cell">$2</span><strong role="cell">$3</strong></div>')
 html=contacts(html,id,guidance[id],post).replace('</head>',`<link rel="stylesheet" href="${asset('contact-blocks.css')}"><script defer src="${asset('contact-blocks.js')}"></script></head>`)
 return html.replace(/<section class="([^"]*deliverables[^"]*)"/,'<section id="deliverables" class="$1"').replace(/<script type="application\/ld\+json">.*?<\/script>/,'')
  .replace(/<title>.*?<meta name="robots"[^>]*>/,()=>head(id,data,title,description))
  .replace('href="../b5.css"',`href="../b5.css?v=${stylesheet}"`)
  .replace(/<header>[\s\S]*?<\/header>/,header=>header.replaceAll('<h3>','<span class="menu-title">').replaceAll('</h3>','</span>').replace('<nav id="nav"','<nav id="nav" aria-label="Основное меню"'))
  .replace('<div class="foot">','<div class="foot" role="navigation" aria-label="Ссылки в подвале">')
  .replace('<div class="toc">','<div class="toc" role="navigation" aria-label="Содержание статьи">')
  .replace('<div class="filter">','<div class="filter" role="search" aria-label="Поиск по разделу">')
}

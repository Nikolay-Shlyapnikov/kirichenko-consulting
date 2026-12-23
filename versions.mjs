import {populate} from './archive.mjs'
import {optimize} from './seo.mjs'
import {refine} from './b5-layout.mjs'
import {mkdirSync,writeFileSync} from 'node:fs'

const versions=['b3','b4','b5']
for(const version of versions)mkdirSync(new URL(version+'/',import.meta.url),{recursive:true})

function header(version,{nav,logo,tel,mail}){
 const menu=nav.slice(nav.indexOf('<nav'),nav.indexOf('</header>'))
   .replace('☰　Услуги　⌄','Услуги <i></i>').replace('О компании　⌄','О компании <i></i>')
   .replace(' Поиск</button>',' <span>Поиск</span></button>').replace('button data-search','button aria-label="Поиск" data-search')
 const toggle='<button id="toggle" aria-expanded="false" aria-label="Меню" aria-controls="nav"><span></span></button>'
 if(version==='b3')return `<header><div class="wrap bar">${logo}${menu.replace('<a href="reviews.html">Отзывы</a>','').replace('Компания и команда</a>','Компания и команда</a><a href="reviews.html">Отзывы</a>')}${tel}${toggle}</div></header>`
 return `<header><div class="wrap bar">${logo}<div class="location">Строительный консалтинг<small>Работаем по России с 2017 года</small></div>${mail}${tel}<button data-open class="btn">Связаться с нами</button>${toggle}</div>${menu}</header>`
}
function home(version,x){
 const {stats,directory,calc,steps,team,docs,examples,trust,faq,feed,contactBlock,button,reasons}=x
 const corporate=version==='b3'
 const hero=corporate?`<div class="hero"><div class="wrap">
 <div class="tag">Строительный и юридический консалтинг</div>
 <h1>Сопровождение<br>строительного бизнеса</h1>
 <p>Помогаем подрядчикам, проектировщикам и изыскателям вступить в СРО, получить лицензии и подготовиться к закупкам.</p>
 <div class="actions">${button('Получить консультацию')}<a href="#directions">Наши направления <span>↓</span></a></div>
 </div></div>`:`<div class="hero"><div class="wrap">
 <div class="tag">Кириченко Консалтинг</div>
 <h1>Правовая поддержка<br>строительных компаний</h1>
 <p>СРО, лицензирование, аккредитация ФКР и тендеры. Проверим требования заказчика и подготовим документы для участия в закупке.</p>
 <form class="consult"><label for="topic">По какому вопросу вас проконсультировать?</label>
 <div><select id="topic"><option>Вступление в СРО</option><option>Специалисты НРС и НОК</option><option>Лицензирование</option><option>Аккредитация ФКР</option><option>Тендеры и гарантии</option><option>Строительные споры</option><option>Другой вопрос</option></select>
 <button class="btn" type="submit">Получить консультацию</button></div></form></div></div>`
 const cost=`<section class="tint"><div class="wrap split"><div><div class="tag">Стоимость</div><h2>Планирование расходов</h2><p>Выберите услугу, чтобы узнать начальную сумму. Для СРО указываем взносы первого уровня. Стоимость нашей работы и график остальных платежей согласуем после разбора договора.</p><a href="cost.html">Все цены и взносы →</a></div>${calc()}</div></section>`
 const catalog=directory.replace('<section','<section id="directions"').replace('Услуги для бизнеса','Направления работы')
 return hero+stats+catalog+(corporate?cost+steps+reasons+team:reasons+steps+cost+team)+docs+examples+trust+faq+feed()+contactBlock
}
export function generate(id,html,shared){
 for(const version of versions){
   if(shared.current!==(version==='b5'))continue
   const landing=id==='index'
   let out=html.replaceAll('kirichenko-consulting/b2/','kirichenko-consulting/'+version+'/')
     .replace('href="site.css"','href="../b2/site.css"><link rel="stylesheet" href="../versions.css"')
     .replace('class="b2"',`class="b2 edition ${version}"`)
     .replace('src="search.js"','src="../b2/search.js"').replace('src="site.js"','src="../b2/site.js"')
     .replace(shared.nav,()=>header(version,shared))
   if(landing)out=out.replace(/<main id="main">[\s\S]*?<\/main>/,()=>'<main id="main">'+home(version,shared)+'</main>')
   if(version==='b5'){
     out=optimize(id,populate(id,refine(id,out,shared),shared),shared).replace('b2/site.js"','b2/site.js?v=2"')
     const extra=out.match(/<section class="wrap (?:credentials|history|checklist|advice)"[^>]*>[\s\S]*?<\/section>/g)||[]
     const texts=[shared.post?.text||'',id==='director'?out.split('<main id="main">')[1].split('</main>')[0]:out.match(/<h1>(.*?)<\/h1>/)[1],...extra].join(' ')
     shared.search[id]=[shared.names[id],out.match(/<meta name="description" content="([^"]+)"/)[1],texts.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()]
     out=out.replace('../b2/search.js','../b5-search.js?v=32')
   }
   if(version==='b5' && landing){
     const root=out.replaceAll('href="../"','href="./"')
       .replace(/href="([a-z0-9-]+\.html)/g,'href="b5/$1')
       .replace(/(src|href|poster)="\.\.\//g,'$1="')
       .replace('src="b2/site.js?v=2"','src="b2/site.js?v=2" data-pages="b5/"')
     writeFileSync(new URL('index.html',import.meta.url),root)
   }
   writeFileSync(new URL(version+'/'+id+'.html',import.meta.url),out)
 }
}


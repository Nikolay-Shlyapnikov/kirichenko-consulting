import {readFileSync} from 'node:fs'
import {feedback} from './archive.mjs'
import {sources} from './editorial/sources.mjs'
import {plans} from './editorial/service-plans.mjs'

function records(file){
  const text=readFileSync(new URL('./editorial/'+file+'.md',import.meta.url),'utf8')
  return new Map(text.trim().split(/^# /m).slice(1).map(block=>{
    const [key,...lines]=block.trim().split(/\r?\n/)
    return [key,lines]
  }))
}
const cases=records('service-cases')
const routes=records('service-routes')
const extra=records('service-topics')
const reviewByRoute={join:0,control:3,staff:3,bid:2,selection:1}
const benefits={
  exam:['План экзаменов для отдела кадров','Для каждого инженера сведём в одну строку номер квалификации, выбранный центр, дату выезда и способ получения результата. Если один из сотрудников перенесёт экзамен, кадровик увидит, какие сроки по объектам нужно пересмотреть.'],
  license:['Одна ведомость для руководителя и технического отдела','Свяжем каждую позицию заявления с работами по смете и документом, который подтверждает готовность компании. Руководителю будет видно, какие расходы нужны до подачи и какие закупки можно отложить до появления соответствующего заказа.'],
  claims:['Расчёт, который можно проверить по актам','У каждой спорной суммы будет ссылка на договор, документ о выполнении и платёж. Перед переговорами вы сможете отделить подтверждённую задолженность от сумм, которые зависят от результатов осмотра или дополнительного согласования.'],
  bank:['Сопоставимые предложения банков','Вместе с размером комиссии покажем требования к покрытию, поручительству и срок освобождения средств. Вы сможете сравнить расходы при одинаковой сумме гарантии и понять, останутся ли деньги на начало работ.'],
  uae:['План запуска для обоих учредителей','Вместе с расчётом на первый год вы получите список решений, которые партнёрам нужно принять до оплаты. Отметим этапы личного присутствия и документы, которые можно подготовить в стране проживания, чтобы избежать повторной поездки.']
}
const chapterTitles={
  join:'Требования к членству и расчёт взносов',control:'Что проверяет СРО и как подтвердить сведения',
  staff:'Образование, стаж и проверка реестра',exam:'Допуск, стоимость поездки и результаты экзамена',
  license:'Как проверить перечень лицензируемых работ',selection:'Как комиссия оценивает заявку',
  bid:'Состав заявки и обеспечение по 44-ФЗ',bank:'Требования к обеспечению по 44-ФЗ',
  claims:'Приёмка, оплата и дополнительные работы',uae:'Выбор юрисдикции и бюджет первого года'
}
const format=(h,p)=>`<div><h3>${h}</h3>${p}</div>`
const question=(q,html)=>`<details><summary>${q}</summary><div>${html}</div></details>`
const categories=['Разовая консультация','Проверка комплекта','Сопровождение по этапам']
const scope=[
  'Подходит, если решение нужно принять до начала сбора документов. На встрече пройдём по исходным условиям, выделим риски и договоримся, что можно сделать силами вашей команды.',
  'Вы готовите материалы самостоятельно. Мы проверяем согласованную версию, отмечаем расхождения по пунктам и указываем, что исправить в первую очередь. Повторную сверку обсудим до начала работы.',
  'Ведём общий список задач, готовим согласованные документы и разбираем ответы по мере поступления. Вы утверждаете решения и подписываете документы. Объём представительства и границы работы фиксируем в договоре.'
]

export function landing(id,{names,ordered,prose,team}){
  const [route,refs,sections,faq]=plans[id]
  const [title,scenario,decision,cost,timing,...lines]=cases.get(id)
  const [process,...steps]=routes.get(route)
  const modes=steps.pop().split('|')
  const rows=lines.splice(0,4)
  if(rows.some(r=>r.split('|').length!==3)||lines.length%2)throw Error('Invalid case '+id)
  const name=names[id]
  function extract(slug,n){
    const article=ordered.find(a=>a.id===slug)
    const section=article.text.split(/^## /m)[n].trim()
    const [heading,...body]=section.split('\n')
    return [heading,prose(body.join('\n').replace(' Ниже приведено продолжение таблицы для строителей.',''))]
  }
  const questions=[]
  for(let i=0;i<lines.length;i+=2){
    if(!lines[i].startsWith('?')) throw Error('Invalid FAQ '+id)
    questions.push(question(lines[i].slice(1),prose(lines[i+1])))
  }
  for(const [slug,n,q] of faq)questions.push(question(q,extract(slug,n)[1]))
  const chapters=[]
  for(const key of [route,id]){
    for(const text of extra.get(key)||[]){
      const [h,...body]=text.split('|')
      chapters.push(format(h,prose(body.join('\n'))))
    }
    if(route===id)break
  }
  for(const ref of sections.split(' ').filter(Boolean)){
    const [slug,numbers]=ref.split(':')
    for(const n of numbers.split(','))chapters.push(format(...extract(slug,n)))
  }
  const links=refs?refs.split(' ').map(k=>sources[k]):[['Государственный портал ОАЭ. Ведение бизнеса','https://u.ae/en/information-and-services/business']]
  const navigation=[...(id==='fkr'?[['otbory','График отборов']]:[]),['example','Пример'],['requirements','Требования'],['package','Документы'],['plan','Этапы'],['budget','Стоимость'],['faq','Вопросы'],['enquiry','Консультация']]
  const menu=`<div class="wrap service-links" role="navigation" aria-label="На странице">${navigation.map(([key,label])=>`<a href="#${key}">${label}</a>`).join('')}</div>`
  const example=`<section class="wrap service-example" id="example"><div><div class="tag">Пример задачи</div><h2>${title}</h2></div>
    <div><p>${scenario}</p><h3>Как разберём ситуацию</h3><p>${decision}</p></div></section>`
  const main=`<section class="service-paper tint" id="requirements"><div class="wrap">
    <div class="tag">Практическое руководство</div><h2>${chapterTitles[route]}</h2>
    <div class="service-chapters">${chapters.join('')}</div>
    <div class="service-sources"><h3>Нормы и справочные материалы</h3>${links.map(([label,url])=>`<a href="${url.split('?')[0]}">${label} ↗</a>`).join('')}</div>
  </div></section>
  <section class="wrap service-files" id="package"><div class="tag">Подготовка документов</div><h2>Что собрать для проверки</h2>
    <p>Начните с доступных материалов. Для первичной оценки можно закрыть персональные данные и коммерческие условия, которые не относятся к вопросу. Перечень для официальной подачи уточним после разбора.</p>
    <table><thead><tr><th>Раздел</th><th>Что подготовить</th><th>Что проверим</th></tr></thead>
    <tbody>${rows.map(r=>{const [key,a,b]=r.split('|');return `<tr><th scope="row">${key}</th><td>${a}</td><td>${b}</td></tr>`}).join('')}</tbody></table>
  </section>
  <section class="service-plan tint" id="plan"><div class="wrap"><div class="tag">Этапы работы</div><h2>${process}</h2>
    <ol>${steps.map((s,i)=>{const [h,p]=s.split('|');return `<li><span>0${i+1}</span><div><h3>${h}</h3><p>${p}</p></div></li>`}).join('')}</ol>
  </div></section>
  <section class="wrap service-budget" id="budget"><div class="tag">Стоимость и сроки</div><h2>Как спланировать расходы и выбрать формат работы</h2>
    <div class="service-pair">${format('Что войдёт в расчёт','<p>'+cost+'</p>')}${format('Как определим срок','<p>'+timing+'</p>')}</div>
    <div class="service-modes">${modes.map((mode,i)=>format(categories[i],`<p><b>${mode[0].toUpperCase()+mode.slice(1)}.</b> ${scope[i]}</p><button data-open="${name}. ${categories[i]}">Обсудить формат →</button>`)).join('')}</div>
    <p>До заключения договора согласуем состав работы, цену каждого этапа и график оплаты. Отдельно укажем платежи сторонним организациям и расходы, которые зависят от вашего решения. <a href="cost.html">Цены и условия →</a></p>
  </section>`
  const review=feedback[reviewByRoute[route]]
  const proof=review?`<div class="service-review"><div class="wrap"><div><div class="tag">Отзыв о компании</div><h2>${review[2]}</h2><a href="reviews.html">Все отзывы →</a></div>
    <figure><blockquote>«${review[3].replaceAll('«','„').replaceAll('»','“')}»</blockquote><figcaption>${review[0]} · ${review[1]}</figcaption></figure></div></div>`:
    `<div class="service-review"><div class="wrap"><div><div class="tag">Результат сопровождения</div><h2>${benefits[route][0]}</h2></div><p>${benefits[route][1]}</p></div></div>`
  const company=team.replace('wrap split','wrap split service-team').replace('</div></section>','<p><a href="reviews.html">Отзывы клиентов →</a></p></div></section>')
  const contact=`<section class="service-contact" id="enquiry"><div class="wrap"><div><div class="tag">Консультация</div><h2>Обсудите задачу со специалистом</h2>
    <p>Укажите, к какой дате нужен результат и что уже готово. Если есть замечания или отказ, приведите точную формулировку. В следующем окне можно дополнить запрос и отправить его через почтовую программу или скопировать текст.</p></div>
    <form class="consult"><label for="topic">Что хотите обсудить?</label><select id="topic">${modes.map((m,i)=>`<option value="${name}. ${categories[i]}">${categories[i]}</option>`).join('')}</select>
    <button class="btn" type="submit">Подготовить запрос →</button></form></div></section>`
  return {menu,example,main,questions:questions.join(''),proof:proof+company,contact}
}

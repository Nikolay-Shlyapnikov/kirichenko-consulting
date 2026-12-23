import {readFileSync} from 'node:fs'
import {certificates,feedback,avatar} from './archive.mjs'

const content=new Map(readFileSync(new URL('./editorial/service-tools.md',import.meta.url),'utf8').trim().split(/^# /m).slice(1).map(block=>{
  const [id,meta,title,...lines]=block.trim().split(/\r?\n/)
  const entries=lines.filter(x=>!x.startsWith('?')).map(x=>x.split('|'))
  const template=entries.pop()
  const faq=lines.filter(x=>x.startsWith('?')).map(x=>x.slice(1).split('|'))
  return [id,{meta:meta.split('|'),title,entries,template,faq}]
}))

const number=(key,label,value='',step='0.01')=>`<label>${label}<input type="number" min="0" step="${step}" name="${key}" value="${value}" required></label>`
const choose=(key,label,values)=>`<label>${label}<select name="${key}">${values.map(v=>`<option>${v}</option>`).join('')}</select></label>`
const check=(key,label)=>`<label class="tool-check"><input name="${key}" type="checkbox">${label}</label>`
const calendar=`<label>Крайняя дата по документу<input required type="date" name="end"></label>`+number('reserve','Запас на исправления, дней',2,1)+number('prep','Сбор документов, дней',5,1)
const profile=choose('profile','Направление',['Строительство','Проектирование','Изыскания'])
const staff=profile+number('years','Общий профильный стаж, лет')+number('eng','Из них на инженерных должностях, лет')+check('edu','Есть профильное высшее образование')+check('exam','Есть действующая НОК по профилю')
const funds=[
 [[90,100,200],[500,500,2500],[3000,1500,4500],[10000,2000,7000],[null,5000,25000]],
 [[25,50,150],[50,150,350],[300,500,2500],[null,1000,3500]]
]
const law=(path,label)=>`<a href="https://www.consultant.ru/document/cons_doc_LAW_${path}/">${label} ↗</a>`
const rule=law('200640/e7c12fb70bb26afd07e00b4ff125fbfb22b6f048','Раздел II Положения № 615')
const fundsInfo=funds.map((rows,i)=>`<details data-fund="${i}"><summary>${i?'Проектирование и изыскания':'Строительство'} · уровни ответственности</summary>
<table><thead><tr><th>Уровень</th><th>Лимит, млн ₽</th><th>ВВ, тыс. ₽</th><th>ОДО, тыс. ₽</th></tr></thead><tbody>${rows.map(([cap,a,b],j)=>`<tr data-max="${cap??''}"><td>${j+1}</td><td>${cap?'до '+cap:'от '+rows[j-1][0]}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></details>`).join('')+
`<p>Минимальный взнос в фонд возмещения вреда (ВВ) определяют по одному договору. Для фонда обеспечения договорных обязательств (ОДО) берут совокупные обязательства по конкурентным договорам. На границе двух последних уровней уточните расчёт в СРО. При выполнении только сноса отдельный взнос ВВ составляет 100 000 ₽. ${law('51040/ce86e444fcaa7ba00e66f594fd2fa61f8f35bfe2','Статья 55.16 ГрК РФ')}</p>`
const registries='<a href="https://nrs.nostroy.ru/">НРС НОСТРОЙ ↗</a> · <a href="https://nrs.nopriz.ru/">НРС НОПРИЗ ↗</a> · <a href="https://nok-nark.ru/">Реестр НОК ↗</a>'
const compare=(labels)=>['А','Б'].map((l,i)=>`<fieldset><legend>Вариант ${l}</legend>${labels.map((v,j)=>number('v'+i+j,v)).join('')}</fieldset>`).join('')
const settings={
 audit:[calendar,'Даты плановые, в календарных днях. Сверьте выходные и время приёма ответа с уведомлением.'],
 nrs:[staff,registries],nostroy:[staff.replace(profile,''),registries],nopriz:[staff.replace('<option>Строительство</option>',''),registries],
 nok:[profile+compare(['Экзамен, ₽','Проезд и проживание, ₽']),registries],
 licenses:['','Отметьте работы выше. Проверьте перечни в постановлениях № 1128 и № 67.'],
 mchs:['',law('359053/59ead7d6098f18641ed64717ba22b628036cf88e','Пункт 4 Положения № 1128')+' · Отдельно проверьте ответственного, его квалификацию и стаж, наличие оборудования и документы на помещения.'],
 heritage:['',law('408291/d24ffcd1464044434060a3818ec5f021ce9345f4','Пункт 4 Положения № 67')+' · Расчёт для юридического лица. У ИП отдельные требования.'],
 tender:[number('count','Заявок в месяц','',1)+number('once','Одна заявка, ₽')+number('pack','Пакет на месяц, ₽')+number('limit','Лимит в пакете, шт.','',1)+number('over','Каждая сверх лимита, ₽',0),'Сравнивайте предложения с одинаковым составом работ.'],
 guarantee:[number('sum','Сумма гарантии, ₽')+number('rate','Ставка годовых, %')+number('days','Срок, дней','',1)+number('min','Минимальная комиссия, ₽',0),'Сумма × годовая ставка × дни / 365. Без дополнительных сборов.'],
 dispute:[number('acts','Принято по актам, ₽')+number('paid','Уже оплачено с учётом аванса, ₽')+number('held','Удержание до срока возврата, ₽',0),'По пункту 10 информационного письма Президиума ВАС РФ № 51 даже подписанный акт сам по себе не подтверждает согласование дополнительных работ. Проверьте уведомление и основания для безотлагательных действий. <a href="https://www.consultant.ru/law/podborki/neobhodimost_provedeniya_dopolnitelnyh_rabot/">Судебная практика ↗</a>'],
 uae:[compare(['Оформление и визы, AED','Лицензия и офис за год, AED','Итого за второй год, AED']),'<a href="https://u.ae/en/information-and-services/business">Открытие бизнеса на портале ОАЭ ↗</a>']
}
for(const id of ['sro','builders','design','survey']){
 settings[id]=[(id==='sro'?profile:'')+choose('role','Кто заказчик',['Застройщик или технический заказчик','Генподрядчик','Другой заказчик'])+number('amount','Наибольший договор, ₽')+number('total','Конкурентные обязательства, ₽ (0, если нет)',0),fundsInfo]
}

const readiness=['Уточнили регион и номер процедуры','Проверили редакцию документации и срок','Проверили полномочия подписанта','Проверили подпись и доступ к площадке','Сверили сведения о компании','Проверили расчёты с бюджетом','Проверили оба реестра недобросовестных участников','Сверили кадровые требования','Подобрали аналогичные договоры','Приложили акты и подтверждение стоимости','Проверили названия и читаемость файлов']
settings.fkr=[`<fieldset><legend>Готовность к подаче</legend>${[...readiness,'Проверили профиль работ'].map((s,i)=>check('task'+i,s)).join('')}<progress max="12" value="0" aria-label="Готовность"></progress></fieldset>`+calendar,
`<h3>Как проходит отбор</h3><p>Проверьте оператора в извещении ЕИС. Перейдите на указанную площадку, например <a href="https://www.rts-tender.ru/">РТС-тендер</a> или <a href="https://www.sberbank-ast.ru/">Сбербанк-АСТ</a>. Найдите процедуру по номеру, проверьте доступ к секции капремонта. После отправки сохраните квитанцию.</p>
<p>По общему правилу комиссия рассматривает заявки до 14 календарных дней после окончания подачи. Отдельный случай указан в пункте 49. После публикации протокола проверьте предмет и дату записи в региональном реестре. Отметьте окончание трёхлетнего срока и назначьте ответственного за обновление сведений.</p>
<h3>Причины отказа по пункту 53</h3>
<p><b>Несоответствие требованиям.</b> Найдите конкретное условие пункта 23. Например, если комиссией не принят опыт, сопоставьте каждый договор с предметом отбора и периодом исполнения.</p>
<p><b>Замечания к комплекту.</b> Сравните перечень пункта 38 с квитанцией площадки. Для пропущенного документа подготовьте приложение, для загруженного укажите файл и страницу.</p>
<p><b>Недостоверные сведения.</b> Сведите даты и суммы по первичным документам. Сохраните исходную заявку и протокол для оценки перспектив обжалования. ${rule}</p>`]

const highlights={
 sro:['Профиль СРО','Уровни ответственности','Минимальные взносы'],
 builders:['Проверка договора','Лимит обязательств','Расчёт двух фондов'],
 design:['Задание на проект','Роли ГИП и ГАП','Взносы в СРО'],
 survey:['Полевые работы','Технический отчёт','Взносы в СРО'],
 audit:['Пункты уведомления','Календарь проверки','Ответ на замечания'],
 nrs:['Профиль вакансии','Проверка стажа','Подбор в штат'],
 nostroy:['Диплом','Инженерный стаж','Документы для НРС'],
 nopriz:['Профиль работ','Подтверждение стажа','Заявление в НРС'],
 nok:['Код квалификации','Выбор центра','Затраты на поездку'],
 licenses:['Смета работ','Проверка разрешений','Матрица исполнителей'],
 mchs:['10 видов работ','Штат и оборудование','Подготовка заявления'],
 heritage:['Предмет охраны','Аттестация','Профильный опыт'],
 fkr:['График по регионам','Проверка опыта','Календарь подачи'],
 tender:['Подбор закупок','Подготовка заявок','Сравнение расходов'],
 guarantee:['Вид обеспечения','Комиссия банка','Проверка проекта'],
 dispute:['Сверка актов','Расчёт долга','План переговоров'],
 uae:['Выбор юрисдикции','Лицензия и визы','Бюджет на два года']
}
const paths=['M5 3h10l4 4v14H5z M14 3v5h5 M9 14l2 2 4-5','M4 5h16v16H4z M8 3v5 M16 3v5 M4 10h16 M8 15h3 M14 15h2','M4 20h16 M6 16v-4h3v4 M12 16V9h3v7 M18 16V4']
export function serviceTools(id,html,page){
 const {meta:[image,tag,action,topic,lead],entries,title,template:[doc,fields],faq}=content.get(id)
 const [controls,help]=settings[id]
 const multi=['licenses','heritage','mchs'].includes(id)
 const sample=[doc,'',...fields.split(';').map(x=>x+': ___________________')].join('\r\n')
 const tool=`<section class="wrap workbench" id="prepare" data-kind="${id}">
 <div class="tag">${tag}</div><h2>${title}</h2>
 <p>${multi?'Отметьте все подходящие позиции.':'Выберите одну позицию для разбора.'} Добавим ваш выбор в текст запроса. <a href="#estimate-service">К расчёту ↓</a></p>
 <div class="work-grid">${entries.map(([key,value],i)=>`<label><input type="${multi?'checkbox':'radio'}" name="operation" value="${key}" ${!multi&&!i?'checked':''}><span><b>${key}</b>${value}</span></label>`).join('')}</div>
 <div class="tool-panel" id="estimate-service"><div><h3>${action}</h3><div class="tool-fields">${controls}</div></div>
 <div class="tool-report"><h3>Предварительная оценка</h3><div role="status">Для расчёта включите JavaScript.</div>
 <button class="btn" type="button" disabled>Обсудить результат →</button></div></div>
 ${id==='fkr'?'<p><a href="#otbory">К графику отборов по регионам ↓</a></p>':''}<div class="tool-help">${help}</div>
 <div class="tool-doc" id="blank"><div><h3>${doc}</h3><p>${fields.split(';').join(' · ')}</p></div><a download="${id}.txt" href="data:text/plain;charset=utf-8,%EF%BB%BF${encodeURIComponent(sample)}">Скачать шаблон (TXT) ↓</a></div></section>`
 const trust=`<section class="wrap credentials-service"><div class="tag">Работаем дистанционно по России</div><h2>Эдуард Кириченко</h2>
 <div class="chief"><img src="../assets/eduard-company.webp" width="1533" height="1026" loading="lazy" alt="Эдуард Кириченко"><div><h3>Генеральный директор «Кириченко Консалтинг»</h3>
 <p>С 2017 года помогаем строительным компаниям, проектировщикам и изыскателям. С вами на связи один координатор. Он соберёт вопросы по ${topic}, согласует этапы и сообщит, когда понадобятся оригиналы.</p>
 <p><b>60+ СРО в работе · 5 000 клиентов в России</b></p><p><a href="director.html">О директоре →</a></p><a href="company.html">О компании и реквизиты →</a></div></div>
 <h3>Аккредитации при СРО</h3><p>Свидетельства выданы Эдуарду Кириченко как индивидуальному предпринимателю. В архиве есть документы объединений Татарстана, Екатеринбурга и Нижнего Новгорода.</p>
 <div class="papers">${certificates.map(([section,[[n,name]]])=>`<a href="../assets/certificates/${n}.webp"><img loading="lazy" src="../assets/certificates/${n}-sm.webp" alt="${name}">${section} ↗</a>`).join('')}</div>
 <a href="company.html#accreditations">Все свидетельства →</a>
 <h3>Другие задачи клиентов компании</h3>${feedback.filter(r=>!page.proof.includes(r[0])).slice(0,2).map(([name,date,t,quote])=>`<details><summary><span class="review-name">${avatar(name)}<span>${t} · ${name}</span></span></summary><p>${quote}</p><small>${date}</small></details>`).join('')}</section>`
 page.proof+=trust
 page.questions+=faq.map(([q,a])=>`<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join('')
 page.menu=page.menu.replace('aria-label="На странице">',`$&<a href="#prepare">${action}</a><a href="#blank">Шаблон документа</a>`)
 let related=''
 html=html.replace(/<section class="wrap split service">[\s\S]*?<\/section>/,block=>{
   block=block.replace(/<div class="list">([\s\S]*?)<\/div>/,(_,links)=>{related=links;return ''})
    .replace(/<p>.*?<\/p>/,`<p>${lead}</p><ul>${highlights[id].map((s,i)=>`<li><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[i]}"/></svg>${s}</li>`).join('')}</ul><a class="btn" href="#prepare">${action} ↓</a>`)
   return `<div class="service-cover" style="background-image:linear-gradient(95deg,#071d34fa,#071d34d9 48%,#071d3466),url('../assets/${image}.webp')">${block}</div>`
 })
 if(related)page.contact+=`<div class="wrap service-links">${related}</div>`
 return html.replace(id==='fkr'?'<section class="wrap" id="otbory">':'<section class="wrap checklist">',match=>tool+match)
}

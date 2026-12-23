const phases=[
 ['Обсуждаем контракт','Вы присылаете проект договора или ссылку на закупку. Уточняем регион, виды работ и дату подачи.'],
 ['Согласуем смету и сроки','Показываем обязательные платежи отдельно от стоимости сопровождения. Фиксируем объём работ и сроки в договоре.'],
 ['Готовим документы','Проверяем сведения о компании, специалистах и выполненных работах. Передаём вам комплект на согласование.'],
 ['Сопровождаем подачу','Отслеживаем рассмотрение, помогаем ответить на замечания и разбираем с вами принятое решение.']
]
const situations=[
 ['СРО строителей','Два контракта по 55 и 45 млн рублей','Проверить, хватит ли текущего уровня ответственности для второго контракта.','При одновременном учёте обеих сумм обязательства составят 100 млн рублей. Разбираем, как это повлияет на взносы.','urovni-sro'],
 ['Аккредитация ФКР','Кровля и фасад в одной смете','Подтвердить опыт ремонта кровли по договору, который охватывает несколько видов работ.','Связываем строки сметы с актами приёмки. Видно, какую часть работ уже можно подтвердить и каких документов не хватает.','otbor-fkr'],
 ['Специалисты НРС','Два инженера с одной фамилией','Установить, какая из двух записей в реестре относится к сотруднику компании.','Сверяем номер записи и профиль работ с документами инженера. Отдельно проверяем его роль в проекте.','proverka-nrs']
]
const workflow=`<section class="wrap process" id="process"><div class="tag">Этапы сопровождения</div><h2>Как мы работаем</h2>
<div class="sequence"><img loading="lazy" src="../assets/plans.webp" alt="Специалист изучает чертежи проекта">
<ol>${phases.map(([t,d],i)=>`<li><span aria-hidden="true">0${i+1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol></div></section>`
const cases=`<section class="casebook" id="cases"><div class="wrap"><div class="tag">Практика</div><h2>Примеры задач</h2>
<p>Учебные ситуации из строительного подряда с пошаговыми решениями.</p>
<div class="grid">${situations.map(([category,title,task,result,slug])=>`<a href="${slug}.html"><small>${category}</small><h3>${title}</h3><p><strong>Задача</strong>${task}</p><p><strong>Решение</strong>${result}</p><span>Читать разбор <b>→</b></span></a>`).join('')}</div></div></section>`
const records=`<section class="wrap" id="docs"><div class="tag">Юридические сведения</div><h2>Документы и реквизиты</h2>
<div class="record"><div><h3>ООО «Кириченко Консалтинг»</h3><dl>
${[['ИНН','9729068959'],['КПП','770301001'],['ОГРН','1177746313810'],['Дата регистрации','29 марта 2017 года']].map(([key,value])=>`<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}
</dl></div><div><h3>Проверка компании</h3>
<a href="https://egrul.nalog.ru/">Проверить ИНН в ЕГРЮЛ</a>
<a href="https://kirichenko-consulting.ru/rekvizity/">Полные реквизиты</a>
<a href="https://kirichenko-consulting.ru/oferta/">Условия оказания услуг</a></div></div></section>`
const directorVideo=`<figure class="director-video">
 <div class="movie">
  <video controls playsinline preload="none" width="1920" height="1080" poster="../assets/eduard-company.webp" aria-label="Как попасть в реестр подрядчиков ФКР. Эдуард Кириченко">
   <source src="../assets/company.mp4" type="video/mp4">
   <a href="../assets/company.mp4">Открыть видео</a>
  </video>
  <button type="button" hidden aria-label="Смотреть видео об отборе ФКР, 3 минуты 26 секунд"><span>3:26</span></button>
 </div>
 <figcaption>Как попасть в реестр подрядчиков ФКР<br><a href="fkr.html">Условия участия и график отборов →</a></figcaption>
</figure>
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
function profile(id){
 return `<section class="profile" id="profile"><div class="wrap"><div><div class="tag">О компании</div><h2>Кириченко Консалтинг</h2>
 <p>С 2017 года помогаем строительным компаниям, проектировщикам и изыскателям готовиться к контрактам. Работаем дистанционно по всей России.</p>
 <p>За вашу задачу отвечает один специалист. При необходимости он подключает коллег по лицензированию, СРО или закупкам.</p>
 <p class="director">Генеральный директор<strong>Эдуард Кириченко</strong></p>
 ${id==='company'?'<a href="#docs">Документы и реквизиты →</a>':'<a href="company.html">О компании и документах →</a>'}</div>
 ${id==='index'?directorVideo:'<img loading="lazy" src="../assets/inspection.webp" alt="Осмотр строительной площадки">'}</div></section>`
}
export function refine(id,html,{team,steps,docs,examples,reasons,logo}){
 const teamOnly=team.replace('<a href="company.html">О команде и документах →</a>','')
 return html.replace('edition b5','edition b4 b5')
 .replace('</head>','<link rel="stylesheet" href="../b5.css">'+(id==='index'?'<link rel="stylesheet" href="../director-video.css?v=2">':'')+'</head>')
 .replaceAll(logo,'<a class="brand" href="../"><img src="../assets/wordmark.svg?v=montserrat" width="320" height="79" alt="Кириченко Консалтинг"></a>')
 .replace('<a href="../index.html">← Варианты дизайна</a>','<a href="https://kirichenko-consulting.ru/soglasie/">Обработка данных</a><a href="https://kirichenko-consulting.ru/cookie/">Файлы cookie</a>')
 .replaceAll('href="index.html"','href="../"')
 .replace('/b5/index.html"','/"')
 .replace('<section id="faq"',(id==='nok'?qualification:'')+'<section id="faq"')
 .replace('<div class="wrap"><h2>Частые вопросы</h2>','<div class="wrap"><div class="row"><h2>Частые вопросы</h2><a href="https://kirichenko-consulting.ru/faq/">Все вопросы и ответы →</a></div>')
 .replace(team,profile(id)).replace(teamOnly,profile(id))
 .replace(steps,workflow).replace(examples,cases).replace(docs,records)
 .replace(reasons,reasons.replace('class="tint"','class="tint deliverables"'))
 .replace('в строительном консалтинге','в отрасли')
 .replace('СРО, с которыми работаем','СРО в работе')
 .replace('клиентов по всей России','клиентов в РФ')
}
const qualification=`<section class="wrap"><div class="tag">Независимая оценка квалификации</div><h2>Как выбрать экзамен и центр оценки</h2>
<div class="grid">
<div><h3>Уточните трудовую функцию</h3><p>Запишите, за что отвечает специалист на объекте. Главный инженер проекта может организовывать строительство, проектирование или изыскания. Одного названия должности для выбора экзамена недостаточно.</p></div>
<div><h3>Сверьте требования</h3><p>Найдите квалификацию в реестре НОК. Сопоставьте требования к образованию и опыту с дипломом и документами о стаже. Запишите номер квалификации и список подтверждений.</p></div>
<div><h3>Подберите центр</h3><p>Проверьте, проводит ли центр экзамен по выбранной квалификации. Уточните место, ближайшую дату, стоимость и срок выдачи результата до оплаты.</p></div></div>
<div class="actions"><a href="https://nok-nark.ru/">Открыть реестр НОК ↗︎</a><a href="proverka-nrs.html">Проверить запись в НРС →</a></div></section>`

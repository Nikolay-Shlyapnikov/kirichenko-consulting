import {writeFileSync} from 'node:fs'

const faces=[
 ['Montserrat Medium','Montserrat',500],
 ['Montserrat SemiBold','Montserrat',600],
 ['Golos Text','Golos',600],
 ['IBM Plex Sans','Plex',600],
 ['Inter','Inter',600],
 ['PT Sans','PTSans',700],
 ['PT Serif + Golos Text','Golos',700,'PTSerif'],
 ['Source Sans 3','SourceSans',600]
]
const samples=faces.map(([name,font,weight,heading=font],i)=>`
<section class="b2 edition b4" style="--font:${font},Arial,sans-serif;--title:${heading},Arial,sans-serif;--weight:${weight}">
<div class="caption"><h2>0${i+1} · ${name}</h2><small>Заголовок ${weight}</small></div>
<div class="hero"><div class="wrap"><div class="tag">Кириченко Консалтинг</div>
<h3>Правовая поддержка<br>строительных компаний</h3>
<p>СРО, лицензирование, аккредитация ФКР и тендеры. Проверим требования заказчика и подготовим документы для участия в закупке.</p></div></div>
<div class="wrap excerpt"><h3>Вступление в СРО</h3><p>Подберём саморегулируемую организацию по профилю работ, региону и условиям договора. Сравним платежи за первый год.</p></div>
</section>`).join('')
writeFileSync(new URL('typography.html',import.meta.url),`<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Типографика B4 | Кириченко Консалтинг</title><meta name="robots" content="noindex,nofollow">
<link rel="stylesheet" href="consulting.css"><link rel="stylesheet" href="b2/site.css"><link rel="stylesheet" href="versions.css"><link rel="stylesheet" href="type-samples.css"></head>
<body><main><div class="intro"><a href="index.html">← Все варианты</a><h1>Типографика B4</h1>
<p>Восемь образцов на тёмном и светлом фоне. В <a href="b4/index.html">основной версии B4</a> используется вариант 02.</p></div>
<div class="samples">${samples}</div><div class="intro"><a href="index.html">← Вернуться к выбору дизайна</a></div></main></body></html>`)

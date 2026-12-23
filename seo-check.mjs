import {readFileSync,existsSync,readdirSync} from 'node:fs'
import assert from 'node:assert/strict'
import {pages,guidance} from './semantics.mjs'

const read=file=>readFileSync(file,'utf8')
const seen=new Set()
const home=read('index.html')
for(const page of [home,read('b5/index.html')]){
 assert(page.includes('class="call-form"')&&page.includes('contact-blocks.js'))
 assert(page.includes('assets/eduard-company.webp')&&!page.includes('<video')&&!page.includes('director-video.css'))
}
assert.equal(readdirSync('b5').filter(f=>f.endsWith('.html')).length,Object.keys(pages).length)
for(const id of Object.keys(pages)){
 const html=read('b5/'+id+'.html')
 assert(html.includes('href="director.html">О директоре</a>'),id+' director link')
 if(id==='director'){
   assert(html.includes('<h1>Эдуард Кириченко</h1>')&&html.includes('href="fkr.html#video"'))
   assert(html.split('<div class="bio-priorities">')[1].split('</ol>')[0].split('<li>').length===6)
   assert(read('b5-search.js').includes('"director":["О директоре"'))
 }
 assert(!html.includes('undefined'),id)
 for(const pattern of [/<title>(.+?)<\/title>/g,/<meta name="description" content="(.+?)">/g,/<h1[^>]*>(.+?)<\/h1>/g,/<link rel="canonical" href="(.+?)">/g]){
   const matches=[...html.matchAll(pattern)]
   assert.equal(matches.length,1,id+' '+pattern)
   const key=matches[0][0]
   assert(!seen.has(key),key)
   seen.add(key)
   if(id==='index')assert(home.includes(key),key)
 }
 const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph']
 const url=html.match(/rel="canonical" href="([^"]+)"/)[1]
 assert(graph.some(item=>item['@id']===url+'#page'),id)
 assert(html.includes('property="og:url" content="'+url+'"'),id)
 const image=new URL(html.match(/property="og:image" content="([^"]+)"/)[1])
 assert(existsSync('assets/'+image.pathname.split('/assets/')[1]),image.href)
 if(id!=='index')assert.equal(graph.find(item=>item['@type']==='BreadcrumbList').itemListElement.at(-1).item,url)
 if(guidance[id]){
   assert(html.includes('wrap checklist')&&graph.some(item=>item['@type']==='Service')&&html.includes('wrap advice'),id)
   const main=html.split('<main')[1].split('</main>')[0]
   for(const anchor of ['prepare','estimate-service','blank','example','requirements','package','plan','budget','faq','enquiry']){
     assert(main.includes('href="#'+anchor+'"')&&main.split('id="'+anchor+'"').length===2,id+' '+anchor)
   }
   const questions=main.split('id="faq"')[1].split('</section>')[0].match(/<summary>[^<]+/g)||[]
   assert(new Set(questions).size>=(id==='fkr'?18:10),id+' FAQ')
   assert(main.includes('download="'+id+'.txt"')&&main.includes('data-kind="'+id+'"'),id+' tool')
   assert(main.includes('../assets/eduard-company.webp')&&existsSync('assets/eduard-company.webp'),id+' portrait')
   const cover=main.match(/url\('\.\.\/(assets\/[a-z0-9/-]+\.webp)'\)/)
   assert(cover&&existsSync(cover[1]),id+' cover')
   assert(!main.includes(']('),id+' markdown')
   for(const [,file] of main.matchAll(/href="([a-z0-9-]+\.html)"/g))assert(existsSync('b5/'+file),id+' '+file)
   if(id==='fkr')assert(main.includes('id="otbory"')&&html.includes('../fkr.js?v=')&&main.includes('class="periods"'))
   assert(main.includes('class="call-form"')&&main.includes('wrap contact-row'),id+' contacts')
   if(id==='fkr')assert(main.indexOf('class="fkr-ribbon"')>main.indexOf('</video>')&&main.includes('assets/fkr-guide.txt')&&existsSync('assets/fkr-guide.txt'))
   if(id==='fkr')for(const file of ['company.mp4','fkr-poster.jpg'])assert(main.includes('../assets/'+file)&&existsSync('assets/'+file))
 }
 if(html.includes('og:type" content="article'))assert(graph.some(item=>item['@type']==='BlogPosting'),id)
}
const blog=read('b5/blog.html')
const slugs=[...blog.matchAll(/href="([a-z0-9-]+)\.html" data-topic/g)].map(m=>m[1])
assert.equal(new Set(slugs).size,30)
const photos=new Set()
for(const slug of slugs){
 const article=read('b5/'+slug+'.html')
 assert(article.includes('id="sources"')&&article.includes('"BlogPosting"'),slug)
 assert(!article.includes('undefined')&&!article.includes(']('),slug)
 for(const [,anchor] of article.matchAll(/href="#(part[0-9]+)"/g))assert(article.includes('id="'+anchor+'"'),slug)
 photos.add(article.match(/<article>.*?<img src="([^"]+)/s)[1])
}
assert.equal(photos.size,30)
const scans=[...read('b5/company.html').matchAll(/(?:href|src)="\.\.\/(assets\/certificates\/[^"]+\.webp)"/g)]
assert.equal(new Set(scans.map(m=>m[1])).size,20)
for(const [,file] of scans)assert(existsSync(file),file)
assert.equal((read('b5/reviews.html').match(/<article>/g)||[]).length,4)
assert(home.includes('b5/company.html#accreditations'))
console.log('Проверено страниц:',Object.keys(pages).length)

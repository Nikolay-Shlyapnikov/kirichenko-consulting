import {readFileSync} from 'node:fs'
import {sources} from './sources.mjs'
import {articles as original} from '../b2/articles.mjs'

const date='2026-12-23'
const topics={sro:'СРО',staff:'Специалисты',fkr:'Капремонт',procurement:'Закупки',contracts:'Подряд',licenses:'Лицензии'}
function entries(file){
 const raw=readFileSync(new URL(file+'.md',import.meta.url),'utf8').trim().replaceAll('\r','')
 return raw.slice(2).split(/\n+# /).map(block=>{
   const [header,...lines]=block.trim().split('\n')
   const [id,...params]=header.split(' ')
   return {id,params,lines}
 })
}
function bibliography(keys){
 return keys.map(k=>{if(!sources[k])throw Error(k);return sources[k]})
}
const updates=[...entries('revisions'),...entries('revisions2')]
const revised=original.map(old=>{
 const {params,lines}=updates.find(x=>x.id===old.id)
 const [title,desc,...content]=lines
 const text=content.join('\n')
 return {...old,title,desc,text,updated:date,sources:bibliography(params)}
})
export const additions=Object.entries(topics).flatMap(([file,topic])=>entries(file).map(({id,params,lines})=>{
 const [service,...refs]=params
 const [title,desc,cover,...content]=lines
 return {id,service,topic,title,desc,cover,alt:cover,photo:'guides/'+id,published:date,text:content.join('\n'),sources:bibliography(refs)}
}))
export const library=[...revised,...additions]
if(library.length!==30||new Set(library.map(a=>a.id)).size!==30)throw Error('Проверьте состав блога')

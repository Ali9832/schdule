import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {syncCanonicalCollections,syncSpiritualLegacy} from '../server/canonical-sync.js'
const user=randomUUID(),now='2026-11-28T09:00:00Z'
function fixture(size){
 const projects=Array.from({length:size},()=>({id:randomUUID(),description:'Project',status:'in_progress'}))
 const tasks=projects.map(p=>({id:randomUUID(),project_id:p.id,category:'Personal'}))
 return {tasks,projects,events:projects.map(()=>({id:randomUUID(),type:'meeting',notes:'Meeting'})),life:{goals:projects.map(()=>({id:randomUUID(),title:'Goal',area:'Personal'})),habits:projects.map(()=>({id:randomUUID(),title:'Habit',routine_type:'exercise',target_weekly:3,logs:Object.fromEntries(Array.from({length:20},(_,i)=>['2026-11-'+String(i+1).padStart(2,'0'),i%2===0]))})),ideas:projects.map(()=>({id:randomUUID(),title:'Idea'})),execution:{task_meta:Object.fromEntries(tasks.map(t=>[t.id,{context:'Home'}]))},finance:{must:'remain private'}},defaults:[['Personal','x']],parseMeeting:()=>({participants:[],agenda:'',pre_read:'',summary:'',decisions:[],action_items:[],waiting_items:[],next_meeting_at:null}),id:randomUUID,now}
}
function pool(){const queries=[];let areas=[];return {queries,async query(sql,args){queries.push({sql,args});if(sql.startsWith('INSERT INTO areas'))areas=JSON.parse(args[1]);return {rows:sql.startsWith('SELECT * FROM areas')?areas:[]}}}}
const counts=[]
for(const size of [1,500]){
 const f=fixture(size),before=JSON.stringify(f),pg=pool();await syncCanonicalCollections(pg,user,f);assert.equal(JSON.stringify(f),before)
 counts.push(pg.queries.length);assert.equal(pg.queries.length,10,'At most one statement per sync stage')
 for(const {sql,args}of pg.queries){assert.equal(args[0],user);assert.equal(sql.includes(user),false);assert.equal(/finance|user_life_data/.test(sql),false)}
 const insert=table=>pg.queries.find(q=>q.sql.startsWith('INSERT INTO '+table))
 const routines=JSON.parse(insert('routines').args[1]);assert.equal(routines.length,size);assert.equal(routines[0].routine_type,'exercise');assert.equal(routines[0].logs,undefined,'Do not transfer the full log history twice')
 assert.equal(JSON.parse(insert('routine_logs').args[1]).length,size*20);assert.match(insert('routine_logs').sql,/JOIN routines owned.*owned.user_id=\$1/);assert.match(insert('routine_logs').sql,/IS DISTINCT FROM/)
 assert.match(insert('outcomes').sql,/outcomes.user_id=\$1/);assert.match(insert('routines').sql,/routines.user_id=\$1/);assert.match(insert('resources').sql,/resources.user_id=\$1/)
 assert.ok(pg.queries.filter(q=>q.sql.startsWith('UPDATE')).every(q=>q.sql.includes('user_id=$1')))
}
assert.equal(counts[0],counts[1])
const f=fixture(1);f.life.habits.push({...f.life.habits[0],title:'Latest title',logs:{'2026-11-01':false}});const pg=pool();await syncCanonicalCollections(pg,user,f);const routines=JSON.parse(pg.queries.find(q=>q.sql.startsWith('INSERT INTO routines')).args[1]),logs=JSON.parse(pg.queries.find(q=>q.sql.startsWith('INSERT INTO routine_logs')).args[1]);assert.equal(routines.length,1);assert.equal(routines[0].title,'Latest title');assert.equal(logs.length,20);assert.equal(logs.find(l=>l.log_date==='2026-11-01').value,false,'Deduplicate conflicting log dates with the last value, preserving other dates')
await assert.rejects(syncCanonicalCollections({query:async()=>{throw Error('Unavailable')}},user,fixture(1)),/Unavailable/)
for(const size of [1,500]){const pg=pool();await syncSpiritualLegacy(pg,user,Array.from({length:size},()=>({id:randomUUID(),title:'Spiritual',done:true})),'2026-11-28',randomUUID);assert.equal(pg.queries.length,3);assert.ok(pg.queries.filter(q=>q.sql.startsWith('INSERT')).every(q=>q.sql.endsWith('DO NOTHING')))}
console.log('PASS canonical sync: constant 10 SQL round trips for 1 or 500 records per collection / 10,000 logs, ownership filters, unchanged-row guards, duplicate handling and read-only source data.')

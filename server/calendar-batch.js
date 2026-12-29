import {normalizeCalendarState} from './calendar.js'
import {validDate,occurrences,shiftDays} from './calendar-rules.js'
import {completionMetadata} from './statistics.js'
const collections={task:'tasks',event:'events',project:'projects',outcome:'outcomes'},tables={task:'tasks',event:'planner_events',project:'projects',outcome:'outcomes'}
const bad=(message,statusCode=400)=>Object.assign(new Error(message),{statusCode})
export function planCalendarBatch(action,items,records,stored,today,now=new Date().toISOString()){
  if(!['done','not_done','delete'].includes(action))throw bad('عملیات گروهی معتبر نیست.')
  const calendar=normalizeCalendarState(stored),patches={},updates={task:[],event:[],project:[],outcome:[]},deletes={task:[],event:[]},removed=[],seen=new Set()
  const maps=Object.fromEntries(Object.entries(collections).map(([s,k])=>[s,new Map((records[k]||[]).map(r=>[r.id,r]))]))
  for(const item of items){
    const {source,id,occurrence_date:occurrence}=item,identity=source+':'+id+'@'+(occurrence||'');if(seen.has(identity))continue;seen.add(identity)
    if(!maps[source])throw bad('نوع آیتم معتبر نیست.')
    const current=maps[source].get(id);if(!current)throw bad('یکی از موارد انتخاب‌شده پیدا نشد؛ فهرست را تازه کنید.',404)
    const key=source+':'+id,old=patches[key]||calendar[key]||{},start=String(current.start_at||current.due_date||'').slice(0,10)
    if(!validDate(start))throw bad('یکی از موارد دیگر زمان‌بندی نشده است؛ فهرست را تازه کنید.')
    if(Boolean(old.recurrence)!==Boolean(occurrence)||occurrence&&!occurrences(start,old.recurrence,occurrence,occurrence).length)throw bad('یکی از نوبت‌های انتخاب‌شده معتبر نیست؛ فهرست را تازه کنید.')
    const original=occurrence||start,exception=old.exceptions?.[original]||{},actual=exception.moved_to||original
    const end=String(current.end_at||current.start_at||current.due_date).slice(0,10),duration=source==='event'?Math.round((Date.parse(end)-Date.parse(start))/86400000):0
    if(!validDate(actual)||!Number.isFinite(duration)||shiftDays(actual,duration)>=today)throw bad('یکی از موارد هنوز عقب‌افتاده نیست؛ فهرست را تازه کنید.')
    if(exception.skipped&&action!=='delete')throw bad('یکی از نوبت‌ها قبلاً حذف شده است؛ فهرست را تازه کنید.')
    const done=occurrence?exception.done:source==='event'?old.done:current.status==='done'
    if(action==='not_done'&&done)throw bad('یکی از موارد انجام شده است؛ ابتدا نتیجهٔ آن را اصلاح کنید.')
    const next={kind:source==='task'?'task':source==='project'?'project':source==='outcome'?'goal':current.type||'personal',all_day:source!=='event',start_time:source==='event'?String(current.start_at).slice(11,16):'09:00',end_time:source==='event'?String(current.end_at||current.start_at).slice(11,16):'10:00',...old,results:{...old.results},exceptions:{...old.exceptions}}
    if(occurrence){
      if(action==='done'){next.exceptions[original]={...exception,done:true};delete next.results[original]}
      else if(action==='not_done')next.results[original]||={status:'not_done',date:actual,recorded_at:now}
      else next.exceptions[original]={...exception,skipped:true}
      patches[key]=next
    }else if(action==='delete'){
      removed.push(key);delete patches[key]
      if(source==='task'||source==='event')deletes[source].push(id)
      else updates[source].push({id,due_date:null})
    }else{
      if(action==='not_done')next.results[original]||={status:'not_done',date:actual,recorded_at:now}
      else{delete next.results[original];next.done=true;if(!done)next.previous_status=current.status||'';if(source!=='event')updates[source].push({id,status:'done',...(source!=='project'?{updated_at:now}:{}),...(['task','project'].includes(source)?completionMetadata(current,{...current,status:'done'},now):{})})}
      patches[key]=next
    }
  }
  return {updates,deletes,patches,removed,result:{ok:true,action,applied_count:seen.size}}
}
export function memoryCalendarBatch(getMemory){return async(userId,action,items)=>{
  const memory=getMemory(userId),now=new Date().toISOString(),today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tehran',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(now))
  const plan=planCalendarBatch(action,items,{tasks:memory.tasks,events:memory.events,projects:memory.projects,outcomes:memory.goals},memory.execution?.calendar,today,now)
  const deletedTasks=new Set(plan.deletes.task),calendar={...memory.execution?.calendar,...plan.patches},next={}
  for(const key of plan.removed)delete calendar[key]
  for(const [source,rows]of Object.entries(plan.updates)){
    const key=source==='outcome'?'goals':collections[source],patches=new Map(rows.map(r=>[r.id,r])),deleted=new Set(plan.deletes[source]||[])
    next[key]=(memory[key]||[]).filter(r=>!deleted.has(r.id)).map(r=>({...r,...patches.get(r.id),...(source==='task'&&deletedTasks.has(r.parent_task_id)?{parent_task_id:null}:{})}))
  }
  const attachments=Object.fromEntries(Object.entries(memory.calendar_attachments||{}).filter(([,r])=>r.user_id!==userId||!plan.deletes[r.source]?.includes(r.entity_id)))
  // All validation and derived state are ready; commit with no awaits or intermediate API responses.
  Object.assign(memory,next);memory.execution={...memory.execution,calendar};memory.calendar_attachments=attachments
  if(memory.project_team)memory.project_team.assignees=(memory.project_team.assignees||[]).filter(a=>a.user_id!==userId||!deletedTasks.has(a.task_id))
  return plan.result
}}
export function postgresCalendarBatch(pool){return async(userId,action,items)=>{
  const client=await pool.connect()
  try{
    await client.query('BEGIN')
    await client.query('SELECT pg_advisory_xact_lock(hashtextextended($1,0))',['calendar-batch:'+userId])
    await client.query("INSERT INTO user_life_data (user_id,data) VALUES ($1,'{}'::jsonb) ON CONFLICT (user_id) DO NOTHING",[userId])
    const life=await client.query("SELECT data#>'{execution,calendar}' AS calendar FROM user_life_data WHERE user_id=$1 FOR UPDATE",[userId]),records={}
    for(const [source,table]of Object.entries(tables)){const ids=[...new Set(items.filter(i=>i.source===source).map(i=>i.id))];records[collections[source]]=ids.length?(await client.query(`SELECT * FROM ${table} WHERE user_id=$1 AND id=ANY($2::uuid[]) ORDER BY id FOR UPDATE`,[userId,ids])).rows:[]}
    const now=new Date().toISOString(),today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tehran',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(now))
    const plan=planCalendarBatch(action,items,records,life.rows[0]?.calendar,today,now)
    for(const [source,rows]of Object.entries(plan.updates))if(rows.length){
      if(action==='delete')await client.query(`UPDATE ${tables[source]} AS e SET due_date=NULL WHERE e.user_id=$1 AND e.id=ANY($2::uuid[])`,[userId,rows.map(r=>r.id)])
      else await client.query(`UPDATE ${tables[source]} AS e SET status='done'${source==='project'?'':',updated_at=NOW()'} WHERE e.user_id=$1 AND e.id=ANY($2::uuid[])`,[userId,rows.map(r=>r.id)])
    }
    for(const [source,ids]of Object.entries(plan.deletes))if(ids.length){
      await client.query('DELETE FROM calendar_attachments WHERE user_id=$1 AND source=$2 AND entity_id=ANY($3::text[])',[userId,source,ids])
      await client.query(`DELETE FROM ${tables[source]} WHERE user_id=$1 AND id=ANY($2::uuid[])`,[userId,ids])
    }
    await client.query(`UPDATE user_life_data SET data=jsonb_set(data,'{execution}',
      (CASE WHEN jsonb_typeof(data->'execution')='object' THEN data->'execution' ELSE '{}'::jsonb END) ||
      jsonb_build_object('calendar',((CASE WHEN jsonb_typeof(data#>'{execution,calendar}')='object' THEN data#>'{execution,calendar}' ELSE '{}'::jsonb END) - $3::text[]) || $2::jsonb),true),updated_at=NOW() WHERE user_id=$1`,[userId,JSON.stringify(plan.patches),plan.removed])
    await client.query('COMMIT');return plan.result
  }catch(error){await client.query('ROLLBACK');throw error}finally{client.release()}
}}
export function registerCalendarBatch(app,apply){
  const item={type:'object',additionalProperties:false,required:['source','id'],properties:{source:{type:'string',enum:Object.keys(collections)},id:{type:'string',format:'uuid'},occurrence_date:{anyOf:[{type:'null'},{type:'string',pattern:'^\\d{4}-\\d{2}-\\d{2}$'}]}}}
  app.post('/api/calendar/batch',{schema:{body:{type:'object',additionalProperties:false,required:['action','items'],properties:{action:{type:'string',enum:['done','not_done','delete']},items:{type:'array',minItems:1,maxItems:10000,items:item}}}}},request=>apply(request.user.id,request.body.action,request.body.items))
}

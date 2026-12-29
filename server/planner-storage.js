const tables={task:'tasks',event:'planner_events',project:'projects',outcome:'outcomes'},collections={task:'tasks',event:'events',project:'projects',outcome:'goals'}
const identity=id=>/^[a-f0-9-]{36}$/i.test(String(id))?String(id).toLowerCase():String(id)
export function orphanCalendarKeys(calendar,live){return Object.keys(calendar||{}).filter(key=>{const match=key.match(/^(task|event|project|outcome):(.+)$/);return match&&!live[match[1]]?.has(identity(match[2]))})}
const missingAttachment=Object.entries(tables).map(([source,table])=>`(a.source='${source}' AND NOT EXISTS (SELECT 1 FROM ${table} e WHERE e.user_id=a.user_id AND e.id::text=LOWER(a.entity_id)))`).join(' OR ')
const summary=(calendar,attachments,bytes)=>({calendar_entries:calendar,attachments,attachment_bytes:bytes})
export function memoryPlannerStorage(getMemory){
  return {
    async clean(user,apply=false){
      const memory=getMemory(user),live=Object.fromEntries(Object.entries(collections).map(([s,k])=>[s,new Set((memory[k]||[]).filter(r=>!r.user_id||r.user_id===user).map(r=>identity(r.id)))])),calendar=memory.execution?.calendar||{}
      const keys=orphanCalendarKeys(calendar,live),files=Object.entries(memory.calendar_attachments||{}).filter(([,f])=>f.user_id===user&&tables[f.source]&&!live[f.source].has(identity(f.entity_id)))
      const result=summary(keys.length,files.length,files.reduce((n,[,f])=>n+Math.max(0,Number(f.size)||0),0))
      if(apply){for(const key of keys)delete calendar[key];for(const [id]of files)delete memory.calendar_attachments[id]}
      return result
    },
    async afterDelete(user,source,id){
      const memory=getMemory(user);if((memory[collections[source]]||[]).some(r=>identity(r.id)===identity(id)&&(!r.user_id||r.user_id===user)))return
      if(memory.execution?.calendar)for(const key of Object.keys(memory.execution.calendar))if(key.startsWith(source+':')&&identity(key.slice(source.length+1))===identity(id))delete memory.execution.calendar[key]
      for(const [key,file]of Object.entries(memory.calendar_attachments||{}))if(file.user_id===user&&file.source===source&&identity(file.entity_id)===identity(id))delete memory.calendar_attachments[key]
    }
  }
}
export function postgresPlannerStorage(pool){
  return {
    async clean(user,apply=false){
      const client=await pool.connect()
      try{
        if(apply)await client.query('BEGIN')
        const {rows}=await client.query("SELECT data#>'{execution,calendar}' AS calendar FROM user_life_data WHERE user_id=$1"+(apply?' FOR UPDATE':''),[user]),calendar=rows[0]?.calendar||{},live={}
        for(const [source,table]of Object.entries(tables)){
          const ids=Object.keys(calendar).filter(k=>k.startsWith(source+':')).map(k=>identity(k.slice(source.length+1)))
          live[source]=new Set(ids.length?(await client.query(`SELECT id::text AS id FROM ${table} WHERE user_id=$1 AND id::text=ANY($2::text[])`,[user,ids])).rows.map(r=>r.id):[])
        }
        const keys=orphanCalendarKeys(calendar,live)
        const files=await client.query(`SELECT count(*)::int AS count,COALESCE(sum(size),0)::bigint AS bytes FROM calendar_attachments a WHERE a.user_id=$1 AND (${missingAttachment})`,[user])
        const result=summary(keys.length,Number(files.rows[0]?.count||0),Number(files.rows[0]?.bytes||0))
        if(apply){
          if(keys.length)await client.query("UPDATE user_life_data SET data=jsonb_set(data,'{execution,calendar}',(data#>'{execution,calendar}')-$2::text[],false),updated_at=NOW() WHERE user_id=$1",[user,keys])
          if(result.attachments){const removed=await client.query(`DELETE FROM calendar_attachments a WHERE a.user_id=$1 AND (${missingAttachment}) RETURNING size`,[user]);result.attachments=removed.rows.length;result.attachment_bytes=removed.rows.reduce((n,r)=>n+Number(r.size),0)}
          await client.query('COMMIT')
        }
        return result
      }catch(error){if(apply)await client.query('ROLLBACK');throw error}finally{client.release()}
    },
    async afterDelete(user,source,id){
      if(!tables[source])return
      // A successful DELETE route may only unschedule a record. Retain artifacts while it exists.
      const missing=`NOT EXISTS (SELECT 1 FROM ${tables[source]} e WHERE e.user_id=$1 AND e.id::text=LOWER($3::text))`
      await pool.query(`UPDATE user_life_data SET data=jsonb_set(data,'{execution,calendar}',(data#>'{execution,calendar}')-$2::text,false),updated_at=NOW() WHERE user_id=$1 AND jsonb_typeof(data#>'{execution,calendar}')='object' AND (data#>'{execution,calendar}') ? $2 AND ${missing}`,[user,source+':'+id,id])
      await pool.query(`DELETE FROM calendar_attachments WHERE user_id=$1 AND source=$2 AND entity_id=$3 AND ${missing}`,[user,source,id])
    }
  }
}
export function registerPlannerStorage(app,store){
  app.get('/api/storage/cleanup',request=>store.clean(request.user.id,false))
  app.post('/api/storage/cleanup',{schema:{body:{type:'object',additionalProperties:false,required:['confirm'],properties:{confirm:{const:true}}}}},request=>store.clean(request.user.id,true))
}

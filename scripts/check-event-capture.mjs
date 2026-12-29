import assert from 'node:assert/strict'
import Fastify from 'fastify'
import { proposeEvent, registerEventCapture } from '../server/event-capture.js'

let sent
const stub = { responses: { create: async (body, options) => {
  sent = {body,options}
  return {output_text:JSON.stringify({title:' جلسه ',kind:'meeting',date:'2026-02-29',start_time:'14:30',end_time:'12:00',operations:['write']})}
}}}
const image='data:image/png;base64,AAAA'
const draft=await proposeEvent(stub,'demo',{text:'برنامه',image})
assert.equal(sent.body.input[0].content[1].image_url,image)
assert.ok(sent.options.headers['X-Client-Request-Id'])
assert.ok(!sent.body.tools)
assert.deepEqual(draft,{title:'جلسه',kind:'meeting',date:'',start_time:'14:30',end_time:'',description:''})
assert.equal(await proposeEvent(stub,'demo',{text:'https://example.com/',web:true}),null)
assert.deepEqual(sent.body.tools,[{type:'web_search'}])
stub.responses.create=async()=>({output_text:'{"title":"جلسه","date":"2026-12-29","kind":"unknown"}',output:[{type:'web_search_call',status:'completed'}]})
assert.equal((await proposeEvent(stub,'demo',{text:'https://example.com/',web:true})).kind,'task')
const app=Fastify()
registerEventCapture(app,false)
assert.deepEqual((await app.inject('/api/event-capture')).json(),{enabled:false})
assert.equal((await app.inject({method:'POST',url:'/api/event-capture',payload:{text:'sample'}})).statusCode,503)
await app.close()
console.log('PASS disabled gateway, image input, search verification and read-only event fields')

/* Saving. Every answer is one event. Devices merge by union, then levels, XP, reviews and streak are rebuilt by replay, so nothing is ever overwritten.
   Shares the IELTS page's gist connection (band8.sync) and AI key (band8.ai), but only ever writes its own file in the gist. */
const Store=(()=>{
const KEY='aieng.v1',SYNC='band8.sync',AIK='band8.ai',FILE='aieng-progress.json',PACKS='aieng-packs.json',ANCHOR='band8-progress.json';
const read=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return{}}};
let data={version:1,events:[],gen:[]},memory=false,state='idle',error='',packs=[],packSrc=[],onchange=()=>{},running=null,timer=null;
const ekey=e=>e.at+'|'+(e.id||e.hide||e.sid||'')+'|'+(e.fin?1:0);
const union=(a,b)=>{const m=new Map();for(const e of[...(a.events||[]),...(b.events||[])])if(e&&typeof e.at==='number')m.set(ekey(e),e);const g=new Map();for(const i of[...(a.gen||[]),...(b.gen||[])])if(i&&i.id)g.set(i.id,i);
 return{version:1,events:[...m.values()].sort((x,y)=>x.at-y.at||(ekey(x)<ekey(y)?-1:1)),gen:[...g.values()].sort((x,y)=>(x.gen||'')<(y.gen||'')?-1:(x.gen||'')>(y.gen||'')?1:x.id<y.id?-1:1)}};
let raw=null;try{raw=localStorage.getItem(KEY)}catch(e){memory=true;error='This browser is blocking storage, so progress cannot be saved here.'}
try{const c=JSON.parse(localStorage.getItem('aieng.packs')||'{}');packs=Array.isArray(c.items)?c.items:[];packSrc=Array.isArray(c.sources)?c.sources:[]}catch(e){}
if(raw){try{const o=JSON.parse(raw);if(Array.isArray(o.events))data=union(o,{})}catch(e){try{localStorage.setItem(KEY+'.broken.'+Date.now(),raw)}catch(x){}}}
function keep(){/* another tab may have written since we loaded */
 const cur=read(KEY);if(Array.isArray(cur.events))data=union(cur,data);
 try{localStorage.setItem(KEY,JSON.stringify(data));memory=false}catch(e){memory=true;error='This browser is out of storage. Sync now so nothing is lost.'}}
const cfg=()=>read(SYNC),linked=()=>!!(cfg().token&&cfg().gistId);
const setCfg=p=>localStorage.setItem(SYNC,JSON.stringify({...cfg(),...p}));
const pend=v=>{try{localStorage.setItem('aieng.pending',v?'1':'')}catch(e){}};
async function api(path,opts={}){const c=new AbortController(),lim=setTimeout(()=>c.abort(),20000);try{const r=await fetch('https://api.github.com'+path,{...opts,signal:c.signal,cache:'no-store',headers:{Authorization:'Bearer '+cfg().token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28',...(opts.body?{'Content-Type':'application/json'}:{})}});
 if(!r.ok)throw new Error(r.status===401?'Token rejected (expired or wrong)':r.status===404?'Gist not found, or the token lacks gist access':'GitHub error '+r.status);return await r.json()}catch(e){throw e.name==='AbortError'?new Error('GitHub took too long'):e instanceof TypeError?new Error('Could not reach GitHub. Check your connection.'):e}finally{clearTimeout(lim)}}
const text=async f=>{if(!f.truncated)return f.content;const c=new AbortController(),lim=setTimeout(()=>c.abort(),30000);try{const r=await fetch(f.raw_url,{cache:'no-store',signal:c.signal});if(!r.ok)throw 0;return await r.text()}catch(e){throw new Error('Could not read the cloud copy, so it was left untouched')}finally{clearTimeout(lim)}};
async function once(){
 const g=await api('/gists/'+cfg().gistId),f=g.files&&g.files[FILE];let remote={events:[],gen:[]};
 if(f){try{remote=JSON.parse(await text(f))}catch(e){throw new Error('The cloud copy could not be read, so it was left untouched')}if(!remote||!Array.isArray(remote.events))throw new Error('The cloud copy looks wrong, so it was left untouched')}
 const p=g.files&&g.files[PACKS];if(p){try{const v=JSON.parse(await text(p));packs=(v.packs||[]).flatMap(x=>x.items||[]);packSrc=(v.packs||[]).flatMap(x=>x.sources||[]);localStorage.setItem('aieng.packs',JSON.stringify({items:packs,sources:packSrc}))}catch(e){}}
 data=union(remote,data);keep();
 const n=data.events.length;
 const keys=a=>a.map(e=>e?ekey(e):'').join('\n'),gk=a=>(a||[]).map(x=>x&&x.id).join();if(!f||keys(data.events)!==keys(remote.events)||gk(data.gen)!==gk(remote.gen)){await api('/gists/'+cfg().gistId,{method:'PATCH',body:JSON.stringify({files:{[FILE]:{content:JSON.stringify(data)}}})});wrote=true}
 return n}
async function sync(){if(!linked())return;if(running){again=true;return running}
 running=(async()=>{state='syncing';onchange('sync');try{let n,i=0;do{again=false;wrote=false;n=await once()}while(i++<4&&(again||wrote||data.events.length>n));if(wrote)throw new Error('GitHub did not keep the save yet. It will retry.');pend(false);state='ok';try{localStorage.setItem('aieng.last',Date.now())}catch(e){}}catch(e){pend(true);state='error';error=e.message||'Could not reach GitHub'}running=null;onchange('data')})();return running}
let again=false,wrote=false;
function soon(ms=2500){pend(true);clearTimeout(timer);if(linked())timer=setTimeout(sync,ms)}
function add(e){let at=Date.now();const l=data.events[data.events.length-1];if(l&&at<=l.at)at=l.at+1;data.events.push({at,...e});keep();soon()}
function addGen(items){data=union(data,{gen:items});keep();soon()}
async function connect(token){setCfg({token,gistId:null});state='syncing';onchange('sync');
 try{let id=null;for(let p=1;p<=5&&!id;p++){const l=await api('/gists?per_page=100&page='+p);const h=l.find(g=>g.files&&g.files[ANCHOR])||l.find(g=>g.files&&g.files[FILE]);if(h)id=h.id;if(l.length<100)break}
  if(!id){const g=await api('/gists',{method:'POST',body:JSON.stringify({description:'Trainer progress',public:false,files:{[ANCHOR]:{content:localStorage.getItem('band8.v2')||'{"version":2,"xp":0,"history":[]}'}}})});id=g.id}
  setCfg({gistId:id});await sync()}
 catch(e){localStorage.removeItem(SYNC);state='error';error=e.message||'Could not connect';onchange('sync')}}
const disconnect=()=>{localStorage.removeItem(SYNC);state='idle';onchange('sync')};
/* AI: the same Gemini key the IELTS page uses */
const MODEL='gemini-3.5-flash-lite';
try{const c=read(AIK);if(c.key&&(!c.model||/^gemini-(1\.|2\.)/.test(c.model)))localStorage.setItem(AIK,JSON.stringify({...c,model:MODEL}))}catch(e){}
const ai=()=>read(AIK),hasAI=()=>!!ai().key;
const setAI=o=>o?localStorage.setItem(AIK,JSON.stringify({...ai(),...o})):localStorage.removeItem(AIK);
async function ask(prompt){try{return await ask1(prompt)}catch(e){if((ai().model||MODEL)===MODEL||!/no longer available|not found|not supported|deprecated/i.test(e.message||''))throw e;setAI({model:MODEL});return ask1(prompt)}}
async function ask1(prompt){const m=ai().model||MODEL,c=new AbortController(),t=setTimeout(()=>c.abort(),60000);
 try{const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(m)+':generateContent',{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json','x-goog-api-key':ai().key},body:JSON.stringify({contents:[{role:'user',parts:[{text:prompt}]}],generationConfig:{responseMimeType:'application/json',temperature:.2}})});
  if(!r.ok){let x='AI error '+r.status;try{const j=await r.json();x=j.error.message||x}catch(e){}throw new Error(r.status===429?'Free AI limit reached for now. Try again in a minute.':x)}
  const j=await r.json(),s=((j.candidates||[])[0]?.content?.parts||[]).filter(p=>!p.thought).map(p=>p.text||'').join('');if(!s)throw new Error('The AI returned nothing. Try again.');return JSON.parse(s.replace(/^```(json)?\s*|\s*```$/g,''))}
 catch(e){throw e.name==='AbortError'?new Error('The AI took too long. Try again.'):e}finally{clearTimeout(t)}}
addEventListener('storage',e=>{if(e.key===KEY){const c=read(KEY);if(Array.isArray(c.events)){data=union(c,data);onchange('data')}}});
addEventListener('online',()=>sync());
document.addEventListener('visibilitychange',()=>{if(document.hidden&&Store.pending){clearTimeout(timer);sync()}});
const restore=o=>{data=union(data,o);keep();soon()};
return{add,addGen,restore,sync,connect,disconnect,linked,ask,ai,hasAI,setAI,union,keep,get events(){return data.events},get gen(){return data.gen},get packs(){return packs},get packSrc(){return packSrc},get state(){return state},get error(){return error},get memory(){return memory},get pending(){try{return !!localStorage.getItem('aieng.pending')}catch(e){return true}},set onchange(f){onchange=f}}})();

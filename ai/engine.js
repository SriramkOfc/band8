/* Adaptive engine: pure functions, no DOM. State S: {r:{topic:level}, n:{topic:count}, items:{id:{n,ok,box,due,last}}, hot, log} */
const E=(()=>{
const TOPICS={py:['Python',3],prod:['Production Python',4],algo:['Algorithms',2],llm:['LLMs and prompting',3],rag:['RAG',5],agent:['Agents, LangGraph',5],mcp:['MCP',3],eval:['Evals',4],infer:['Inference',3],api:['APIs, SQL, Docker',3],test:['Testing',2],sec:['AI security',3],arch:['Architecture',4],ml:['Classical ML',1]};
const SECS={mcq:45,gap:30,bug:60,order:60,code:210,open:240};
const START=1.0,BOX=[1,3,7,16,35];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const fresh=()=>({v:1,r:{},n:{},items:{},hot:0,xp:0,days:{},lessons:0,log:[],updated:0});
const keys=Object.keys(TOPICS);
const overall=S=>{let s=0,w=0;for(const t of keys){const k=TOPICS[t][1];s+=level(S,t)*k;w+=k}return s/w};
const base=S=>{const seen=keys.filter(t=>S.n[t]);return seen.length?seen.reduce((a,t)=>a+S.r[t],0)/seen.length:START};
const level=(S,t)=>S.n[t]?S.r[t]:base(S);
const guess=k=>k==='mcq'?.25:k==='bug'?.15:0;
const expect=(r,it)=>{const g=guess(it.k);return g+(1-g)/(1+Math.exp(-1.6*(r-it.l+.4)))};
const addDays=(d,n)=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
/* score 0..1. Returns how far the topic level moved. */
function answer(S,it,score,today){
 const before=level(S,it.t),n=S.n[it.t]||0,rec=S.items[it.id]||{n:0,ok:0,box:0},again=rec.n>0;
 const K=(n<3?1.1:n<8?.75:.5)*(again?.35:1);
 S.r[it.t]=clamp(before+K*(score-expect(before,it)),1,5.4);S.n[it.t]=n+1;
 if(!again){if(score>=.8&&it.l>=before-.5)S.hot=Math.max(0,S.hot)+1;else if(score<.5)S.hot=Math.min(0,S.hot)-1;
  if(S.hot>=4||S.hot<=-3){const d=S.hot>0?.3:-.3;for(const t of keys)if(S.n[t])S.r[t]=clamp(S.r[t]+d,1,5.4);S.hot=0}}
 rec.box=score>=.8?Math.min(rec.box+1,BOX.length):0;
 rec.due=addDays(today,rec.box?BOX[rec.box-1]:1);
 if(score>=.8&&!again&&it.l<before-.8)rec.due=addDays(today,16);
 rec.n++;rec.ok+=score>=.8?1:0;rec.last=today;S.items[it.id]=rec;
 return S.r[it.t]-before}
/* After a lesson, a clean sweep or a collapse shifts everything, so lesson 2 already feels different. */
function finish(S,scores){if(scores.length<4)return 0;const a=scores.reduce((x,y)=>x+y,0)/scores.length,d=a>=.88?.3:a<=.45?-.3:0;if(d)for(const t of keys)if(S.n[t])S.r[t]=clamp(S.r[t]+d,1,5.4);return d}
const due=(S,bank,today)=>bank.filter(i=>S.items[i.id]&&S.items[i.id].due<=today);
/* Picks the next question. ses: {used:Set,topics:{},reviews,left,total,kinds:{}} */
function next(S,bank,ses,today,rnd=Math.random){
 const cand=bank.filter(i=>!ses.used.has(i.id)&&SECS[i.k]<=ses.left+45&&(!ses.only||ses.only(i)));
 if(!cand.length)return null;
 const rv=cand.filter(i=>S.items[i.id]&&S.items[i.id].due<=today&&!(i.k==='open'&&ses.kinds.open));
 if(rv.length&&ses.reviews<ses.maxReviews&&ses.count%2===1){ses.reviews++;return rv.sort((a,b)=>S.items[a.id].due<S.items[b.id].due?-1:1)[0]}
 const all=overall(S);let best=null,bs=-1e9;
 const deep=ses.count>=3&&!ses.kinds.code&&!ses.kinds.open;
 for(const i of cand){
  const r=level(S,i.t),rec=S.items[i.id];
  let s=-Math.abs(i.l-clamp(r-.25,1,5))*2.2;if(r<2&&(i.k==='code'||i.k==='open'))s-=3;
  s+=TOPICS[i.t][1]*.18+clamp(all-r,-1,1.5)*.5-(S.n[i.t]||0)*.015;
  s-=(ses.topics[i.t]||0)*.9+(i.t===ses.lastT?1:0);
  if(rec)s-=rec.due>today?4:0;else s+=.6;
  if(i.k==='mcq')s-=(ses.kinds.mcq||0)*.22;
  if(i.k==='code'||i.k==='open')s+=deep?1.6:-1.5*((ses.kinds.code||0)+(ses.kinds.open||0));
  s+=rnd()*.9;
  if(s>bs){bs=s;best=i}}
 return best}
const session=(mins,only)=>({used:new Set(),topics:{},kinds:{},reviews:0,maxReviews:Math.round(mins/4),left:mins*60,total:mins*60,count:0,lastT:'',only});
const took=(ses,it)=>{ses.used.add(it.id);ses.topics[it.t]=(ses.topics[it.t]||0)+1;ses.kinds[it.k]=(ses.kinds[it.k]||0)+1;ses.left-=SECS[it.k];ses.count++;ses.lastT=it.t};
function streak(S,today){let d=S.days[today]?today:addDays(today,-1),n=0;while(S.days[d]){n++;d=addDays(d,-1)}return n}
/* Rebuilds all progress from the saved events, oldest first. */
function replay(events){const S=fresh(),n={};S.hidden={};
 for(const v of events){if(!v)continue;
  if(v.hide){S.hidden[v.hide]=1;continue}
  if(v.fin){S.lessons+=v.n>=4||v.mock?1:0;if(!v.mock)finish(S,Array(v.n).fill(v.avg));if(v.n>=4||v.mock)S.days[v.d]=Math.max(S.days[v.d]||0,v.n);continue}
  if(!TOPICS[v.t]||typeof v.s!=='number')continue;
  S.xp+=v.xp||0;if(v.redo)continue;
  answer(S,v,v.s,v.d);n[v.d]=(n[v.d]||0)+1;if(n[v.d]>=6)S.days[v.d]=Math.max(S.days[v.d]||0,n[v.d]);
  S.log.push({id:v.id,at:v.at,s:v.s,t:v.t,l:v.l})}
 return S}
return{TOPICS,SECS,fresh,level,overall,answer,finish,next,session,took,due,streak,replay,addDays,keys}})();
if(typeof module!=='undefined')module.exports=E;

global.window={};require('./bank.js');const E=require('./engine.js'),B=window.BANK.items;
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
function run(name,skill,days=12){const S=E.fresh();let out=[];
 for(let d=0;d<days;d++){const day=E.addDays('2026-12-01',d),ses=E.session(15);let it,sc=[],lv=[];
  while(ses.left>20&&(it=E.next(S,B,ses,day,rnd))){E.took(ses,it);const g=it.k==='mcq'?.25:it.k==='bug'?.15:0;const sk=typeof skill==='function'?skill(it.t,d):skill;const p=g+(1-g)/(1+Math.exp(-2.2*(sk-it.l+.4)));const s=rnd()<p?1:0;E.answer(S,it,s,day);sc.push(s);lv.push(it.l)}
  E.finish(S,sc);out.push(`${(lv.reduce((a,b)=>a+b,0)/lv.length).toFixed(1)}(${Math.round(100*sc.reduce((a,b)=>a+b,0)/sc.length)}%,${sc.length}q)`)}
 console.log(name.padEnd(26),out.join(' '),'| end',E.overall(S).toFixed(2),'seen',Object.keys(S.items).length);return S}
run('expert',6);run('senior 4',4);run('middle 3',3);run('junior 2',2);run('beginner 0.5',.5);
const s=run('strong RAG, weak algo',t=>t==='rag'?5:t==='algo'?1:3,20);console.log(' rag',s.r.rag.toFixed(1),'algo',s.r.algo.toFixed(1));
run('improving 1.5 to 4.5',(t,d)=>1.5+d*.1,30);

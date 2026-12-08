const API='https://grpamjhnihpvanajrtqm.supabase.co/functions/v1/dq-api';
const ANON='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdycGFtamhuaWhwdmFuYWpydHFtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQxODQ0MTIsImV4cCI6MjEwOTc2MDQxMn0.K4IxNKQZSn18KaQBLONX11oWjNDvC3bgFkIumerCadM';
async function api(body){
  const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+ANON,apikey:ANON},body:JSON.stringify(body)});
  const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}
  if(!r.ok){const e=new Error((j&&j.error)||t||r.status);e.status=r.status;throw e}
  return j;
}
const results=async(bots)=>(await api({op:'results2',bots:!!bots})).rows;
const money=x=>(x<0?'−':'+')+'$'+Math.abs(Math.round(x)).toLocaleString('ru-RU');
const pct=x=>x==null?'—':(x*100).toFixed(1)+'%';
const cls=x=>x>0?'pos':x<0?'neg':'';
function pnlOf(pick,m){if(pick==='S')return 0;const p=pick==='A'?m.pa:1-m.pa;const w=(pick===m.w);return w?1000*(1/p-1):-1000}

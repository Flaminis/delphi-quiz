const SB_URL='https://grpamjhnihpvanajrtqm.supabase.co', SB_KEY='sb_publishable_NtUiu_UkhSF53mKcL94GdQ_Fv3sOrpK';
async function sb(path,opts={}){
  const r=await fetch(SB_URL+'/rest/v1/'+path,{...opts,headers:{apikey:SB_KEY,'Content-Type':'application/json',...(opts.headers||{})}});
  if(!r.ok){const t=await r.text();const e=new Error(t||r.status);e.status=r.status;throw e}
  const t=await r.text();return t?JSON.parse(t):null;
}
async function sbAll(path){let out=[],from=0;for(;;){const r=await fetch(SB_URL+'/rest/v1/'+path,{headers:{apikey:SB_KEY,Range:`${from}-${from+999}`,'Range-Unit':'items'}});
  if(!r.ok)throw new Error(await r.text());const j=await r.json();out=out.concat(j);if(j.length<1000)break;from+=1000}return out}
const money=x=>(x<0?'−':'+')+'$'+Math.abs(Math.round(x)).toLocaleString('ru-RU');
const pct=x=>x==null?'—':(x*100).toFixed(1)+'%';
const cls=x=>x>0?'pos':x<0?'neg':'';
function pnlOf(pick,m){if(pick==='S')return 0;const p=pick==='A'?m.pa:1-m.pa;const w=(pick===m.w);return w?1000*(1/p-1):-1000}

'use strict';
const CLS={'1':['RsI','#d00000'],'2':['RsII','#e85d04'],'3':['RsIII','#e0a800'],'4':['RsIV','#2b9348'],C:[null,'#1565c0'],U:[null,'#7b2cbf'],N:[null,'#666']};
const clsName=k=>CLS[k]?.[0]||t({C:7,U:8,N:9}[k]??9);
let data=null,loading=null,query='';
const load=()=>loading||=getJSON('data/bulina.json').then(j=>data=j,e=>{loading=null;throw e});
const norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const SKIP=['strada','str','nr','no','numarul','bulevardul','bulevard','bd','bdul','blvd','calea','cal','soseaua','sos','splaiul','spl','piata','aleea','intrarea','sector','sectorul'];
const APP={name:'BULINA',mount(main){
 const status=el('p',{role:'status',textContent:c(7)}),list=el('div'),note=el('p',{className:'small'});let turn=0;
 const input=el('input',{type:'search',placeholder:t(1),ariaLabel:t(1),value:query});
 function show(rows,title,origin){status.textContent=title;layer?.clearLayers();
  list.replaceChildren(...rows.map(({r,d})=>el('article',{},el('b',{textContent:`${r[2]}, ${r[3]} · ${clsName(r[4])}`,style:`border-color:${(CLS[r[4]]||CLS.N)[1]}`}),
   el('p',{textContent:[d!=null&&dist(d),r[5]&&`${t(11)}: ${r[5]}`,r[6],r[7]&&`${t(12)}: ${r[7]}`,r[0]==null?t(14):t(10)].filter(Boolean).join(' · ')}))));
  const pts=rows.filter(x=>x.r[0]!=null);for(const {r} of pts)dot(r[0],r[1],(CLS[r[4]]||CLS.N)[1],`${r[2]} · ${clsName(r[4])}`);
  fit([...pts.map(x=>[x.r[0],x.r[1]]),...(origin?[origin]:[])]);}
 const fail=()=>{status.textContent=t(13,{d:'?'}).split(';')[0]+' ✖';list.replaceChildren()};
 const dated=()=>{note.textContent=t(13,{d:data.actualizat})+' '+t(6)};
 redraw=(la,lo)=>{const my=++turn;load().then(()=>{if(my!==turn)return;dated();
  if(km(la,lo,...BUC)>25){show([],c(6));return}
  const near=data.randuri.filter(r=>r[0]!=null&&r[4]!=='C').map(r=>({r,d:km(la,lo,r[0],r[1])})).filter(x=>x.d<=.5).sort((a,b)=>a.d-b.d);
  show(near.slice(0,60),near.length?t(2,{r:500,n:near.length}):t(3),[la,lo]);},fail)};
 const search=()=>{query=input.value;const q=norm(query).split(' ').filter(x=>x&&!SKIP.includes(x));if(!q.length)return;const my=++turn;place=null;
  load().then(()=>{if(my!==turn)return;dated();const hit=data.randuri.filter(r=>{const w=norm(r[2]).split(' ');return q.every(x=>/^\d/.test(x)?w.includes(x):w.some(y=>y.startsWith(x)))});
   show(hit.slice(0,60).map(r=>({r})),hit.length?t(4,{n:hit.length}):t(5));},fail)};
 input.onkeydown=e=>{if(e.key==='Enter')search()};
 load().then(dated,fail);
 main.append(el('div',{className:'row'},input,button(c(2),search)),places(status,(a,b)=>redraw(a,b)),status,list,note,
  el('p',{className:'small'},`${c(3)}: AMCCRS · © OpenStreetMap contributors (ODbL)`),el('div',{className:'row'},link('↗ '+t(15),'https://amccrs-pmb.ro/lista-imobile-2/')));
}};
start();

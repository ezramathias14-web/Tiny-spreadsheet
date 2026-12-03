import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),e=v=>v&&v.e;
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?+v:(m=>m?+m[1]/(m[2]?100:1):E('#VALUE!'))(N.exec(v));
const s=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:E('#VALUE!'))(v.toUpperCase());
const F=x=>Number.isFinite(x)?x:E('#NUM!');
const r=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(v,w)=>v??(typeof w=='number'?0:typeof w=='string'?'':false);
function o(a,b){a=z(a,b);b=z(b,a);const x=r(a),y=r(b);if(x!==y)return x-y;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(S){const z=[];let m,i=0;T.lastIndex=0;while(T.lastIndex<S.length&&(m=T.exec(S)))z.push(m);const O=v=>z[i]?.[5]===v;const K=(X,W)=>()=>{let a=X();while(z[i]&&W.includes(z[i][5]))a=['b',z[i++][5],a,X()];return a};const Y=()=>{const t=z[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(A);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],p===q]}if(t[4]){const w=t[4].toUpperCase(),a=[];if(!O('('))return['l',w=='TRUE'?true:w=='FALSE'?false:E('#NAME?')];for(i++;!O(')');O(',')&&i++)a.push(C());i++;return['f',w,a]}const e=C();i++;return e};const U=()=>{let a=O('-')||O('+')?['n',z[i++][5],U()]:Y();for(;O('%');i++)a=['p',a];return a};const C=K(K(K(K(K(U,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return C()}
const j=Math.floor;
function W(S){
 const M=new Map(),R=[];
 for(const L of S.split('\n')){
  if(!L)continue;
  const[h,w]=L.split('\t'),[c,r]=A(h),x={};
  if(w[0]=='='){x.a=P(w.slice(1));R.push(h)}else x.v=w[0]=="'"?w.slice(1):w=='TRUE'?true:w=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(w)?+w:w;
  M.set(r*32+c,x);
 }
 const C=new Set(),st=[];
 const g=(c,r)=>{
  const k=r*32+c,x=M.get(k);
  if(!x)return null;
  if(x.v!==undefined)return x.v;
  if(C.has(k))return E('#CIRC!');
  if(st.includes(k)){for(const w of st.slice(st.indexOf(k)))C.add(w);return E('#CIRC!')}
  st.push(k);
  x.v=X(x.a);
  st.pop();
  x.v=C.has(k)?E('#CIRC!'):x.v===null?0:x.v;
  return x.v;
 };
 const Q=v=>v[0]=='g'?v[1]:null;
 const A2=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
 const Z=a=>{const o=a.flatMap(y=>{const q=Q(y);return q?A2(q).filter(v=>typeof v=='number'||e(v)):[n(X(y))]});const y=o.find(e);return y||o};
 const lk=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x===null||e(x)||r(x)!==r(v))continue;const p=o(x,v);if(!t){if(!p)return k}else if(t>0?p<=0:p>=0)f=k;else break}return f};
 const wh=v=>e(v)?v:Math.trunc(v);
 const ct=(a,l,h)=>a.length>=l&&a.length<=h;
 const sd=(a,l)=>{if(!ct(a,1,2))return E('#VALUE!');const t=s(X(a[0]));if(e(t))return t;const v=wh(n(X(a[1]??['l',1])));if(e(v))return v;if(v<0)return E('#VALUE!');return l?t.slice(0,v):v===0?'':t.slice(-v)};
 const pt=(a,k)=>{if(!ct(a,1,1))return E('#VALUE!');let v=n(X(a[0]));if(e(v))return v;v=j(v);if(v<61||v>2958465)return E('#NUM!');const d=new Date((v-25569)*864e5);return k?k-1?d.getUTCDate():d.getUTCMonth()+1:d.getUTCFullYear()};
 const U={
  SUM:a=>{const x=Z(a);if(e(x))return x;let y=0;for(const v of x)y+=v;return F(y)},
  AVERAGE:a=>{const x=Z(a);if(e(x))return x;if(!x.length)return E('#DIV/0!');let y=0;for(const v of x)y+=v;return F(y/x.length)},
  MIN:a=>{const x=Z(a);return e(x)?x:x.length?x.sort((p,q)=>p-q)[0]:0},
  MAX:a=>{const x=Z(a);return e(x)?x:x.length?x.sort((p,q)=>p-q).pop():0},
  COUNT:a=>{let y=0;for(const x of a){const q=Q(x);if(q)y+=A2(q).filter(v=>typeof v=='number').length;else{const v=X(x);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!e(n(v)))y++}}return y},
  IF:a=>{if(!ct(a,2,3))return E('#VALUE!');const c=B(X(a[0]));if(e(c))return c;return c?X(a[1]):a.length===3?X(a[2]):false},
  VLOOKUP:a=>{if(!ct(a,3,4))return E('#VALUE!');const v=X(a[0]);if(e(v))return v;if(v===null)return E('#N/A');const q=Q(a[1]);if(!q)return E('#VALUE!');const c=wh(n(X(a[2])));if(e(c))return c;const p=a.length===4?B(X(a[3])):true;if(e(p))return p;if(c<1||c>q[2]-q[0]+1)return E(c<1?'#VALUE!':'#REF!');const k=lk(v,A2([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return E('#N/A');return g(q[0]+c-1,q[1]+k)},
  INDEX:a=>{if(!ct(a,2,3))return E('#VALUE!');const q=Q(a[0]);if(!q)return E('#VALUE!');let y=wh(n(X(a[1])));if(e(y))return y;let c=1;if(a.length===3){c=wh(n(X(a[2])));if(e(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=y;y=1}if(y<1||c<1||y>q[3]-q[1]+1||c>q[2]-q[0]+1)return E(y<1||c<1?'#VALUE!':'#REF!');return g(q[0]+c-1,q[1]+y-1)},
  MATCH:a=>{if(!ct(a,2,3))return E('#VALUE!');const v=X(a[0]);if(e(v))return v;if(v===null)return E('#N/A');const q=Q(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length===3){t=wh(n(X(a[2])));if(e(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return E('#N/A');const k=lk(v,A2(q),t);return k<0?E('#N/A'):k+1},
  CONCAT:a=>{let y='';for(const x of a){const q=Q(x);for(const v of q?A2(q):[X(x)]){const t=s(v);if(e(t))return t;y+=t}}return y},
  LEFT:a=>sd(a,1),
  RIGHT:a=>sd(a,0),
  LEN:a=>{if(!ct(a,1,1))return E('#VALUE!');const t=s(X(a[0]));return e(t)?t:t.length},
  DATE:a=>{if(!ct(a,3,3))return E('#VALUE!');const p=a.map(x=>wh(n(X(x)))),y=p.find(e);if(y)return y;const[Y,M,D]=p;if(Y<1900||Y>9999)return E('#NUM!');const mo=Y*12+(M-1),yy=j(mo/12);if(yy<1900||yy>9999)return E('#NUM!');const z=Date.UTC(yy,mo-yy*12,1)/864e5+25569+(D-1);return z<61||z>2958465?E('#NUM!'):z},
  YEAR:a=>pt(a,0),
  MONTH:a=>pt(a,1),
  DAY:a=>pt(a,2),
 };
 function bn(op,a,b){
  if(op==='&'){const x=s(a);if(e(x))return x;const y=s(b);return e(y)?y:x+y}
  if(op[0]==='='||op[0]==='<'||op[0]==='>'){if(e(a))return a;if(e(b))return b;const p=o(a,b);return op==='='?p===0:op==='<>'?p!==0:op==='<'?p<0:op==='>'?p>0:op==='<='?p<=0:p>=0}
  const x=n(a);if(e(x))return x;const y=n(b);if(e(y))return y;
  if(op==='/')return y===0?E('#DIV/0!'):F(x/y);
  if(op==='^'){if(!x&&!y)return E('#NUM!');if(!x&&y<0)return E('#DIV/0!');return F(x**y)}
  return F(op==='+'?x+y:op==='-'?x-y:x*y);
 }
 function X(v){
  const[k,a,b,c]=v;
  if(k==='l')return a;
  if(k==='g')return b?g(a[0],a[1]):E('#VALUE!');
  if(k==='n'){const x=n(X(b));return e(x)?x:a==='+'?x:-x}
  if(k==='p'){const x=n(X(a));return e(x)?x:x/100}
  if(k==='f')return U[a]?U[a](b):E('#NAME?');
  return bn(a,X(b),X(c));
 }
 const fm=v=>e(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v+'';
 return R.map(h=>`${h}\t${fm(g(A(h)[0],A(h)[1]))}\n`).join('');
}
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}

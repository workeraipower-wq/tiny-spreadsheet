import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const X=e=>{throw e},E=v=>v!==null&&typeof v=='object',F=x=>Number.isFinite(x)?x:X('#NUM!');
let m;
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:E(v)?X(v.e):typeof v=='boolean'?v?1:0:(m=R.exec(v))===null?X('#VALUE!'):m[2]?Number(m[1])/100:Number(m[1]);
const T=v=>typeof v=='string'?v:v===null?'':E(v)?X(v.e):typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':String(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:E(v)?X(v.e):v===null?!1:typeof v=='number'?v!==0:(m=v.toUpperCase())=='TRUE'?!0:m=='FALSE'?!1:X('#VALUE!');
const L=(a,b)=>{a??=typeof b=='number'?0:typeof b=='string'?'':!1;b??=typeof a=='number'?0:typeof a=='string'?'':!1;const x=typeof a=='number'?0:typeof a=='string'?1:2,y=typeof b=='number'?0:typeof b=='string'?1:2;if(x!==y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const U=v=>{v=N(v);return v?-v:0};
const fl=Math.floor;
const Y=(y,n,d)=>{y-=n<=2?1:0;const e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(n+(n>2?-3:9))+2)/5)+d-1-719468};
const V=z=>{z+=719468;const e=fl(z/146097),d=z-e*146097,o=fl((d-fl(d/1460)+fl(d/36524)-fl(d/146096))/365),y=d-(365*o+fl(o/4)-fl(o/100)),p=fl((5*y+2)/153),n=p+(p<10?3:-9);return[o+e*400+(n<=2?1:0),n,y-fl((153*p+2)/5)+1]};
const EP=Y(1899,12,30);
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const Q=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const gv=e=>e[1]?`G(${e[0]})`:e[0];
function S(src,x){
const ts=[];Q.lastIndex=0;
while(Q.lastIndex<src.length){
if(/^\s*$/.test(src.slice(Q.lastIndex)))break;
const y=Q.exec(src);if(y===null)X('t');
ts.push([y[1]?0:y[2]?1:y[3]?2:y[4]?3:4,y[1]||y[2]||y[3]||y[4]||y[5]]);
}
let i=0;
const op=v=>ts[i]!==undefined&&ts[i][0]==4&&ts[i][1]==v;
const bin=(n,ops)=>()=>{let a=n();while(ts[i]!==undefined&&ts[i][0]==4&&ops.includes(ts[i][1])){const o=ts[i++][1],l=gv(a),r=gv(n());a=[o=='&'?`(T(${l})+T(${r}))`:o[0]=='='||o[0]=='<'||o[0]=='>'?`L(${l},${r})${o=='='?'==0':o=='<>'?'!=0':o+'0'}`:o=='/'?`((u,y)=>y===0?X('#DIV/0!'):F(u/y))(N(${l}),N(${r}))`:o=='^'?`((u,y)=>u===0&&y===0?X('#NUM!'):u===0&&y<0?X('#DIV/0!'):F(Math.pow(u,y)))(N(${l}),N(${r}))`:`(F(N(${l})${o}N(${r})))`,0]}return a};
const pr=()=>{const t=ts[i++];if(t===undefined)X('e');if(t[0]==0)return[String(+t[1]),0];if(t[0]==1)return[JSON.stringify(t[1].slice(1,-1).replaceAll('""','"')),0];if(t[0]==2){const[p,q]=t[1].replaceAll('$','').split(':');const a=A(p),b=q===undefined?a:A(q),r=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];x.rg.push(r);return[`[${r[0]},${r[1]},${r[2]},${r[3]}]`,1]}if(t[0]==3){const w=t[1].toUpperCase();if(op('(')){i++;const a=[];if(!op(')')){a.push(cm());while(op(',')){i++;a.push(cm())}}if(!op(')'))X(')');i++;if(!KN.includes('|'+w+'|'))return[`X('#NAME?')`,0];return[`H.${w}(${a.map((z,j)=>{const r=RA.includes('|'+w+'|')||RP.includes(w+j);return r&&z[1]?z[0]:`()=>${gv(z)}`}).join(',')})`,0]}if(w=='TRUE')return['!0',0];if(w=='FALSE')return['!1',0];return[`X('#NAME?')`,0]}if(t[1]=='('){const e=cm();if(!op(')'))X(')');i++;return e}X('p')};
const un=()=>{let a;if(op('-')||op('+')){const o=ts[i++][1];a=un();a=[o=='+'?gv(a):`U(${gv(a)})`,0]}else a=pr();while(op('%')){i++;a=[`(N(${gv(a)})/100)`,0]}return a};
const cm=bin(bin(bin(bin(bin(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
const tr=cm();if(i!==ts.length)X('x');return gv(tr);
}
const KN='|SUM|AVERAGE|MIN|MAX|COUNT|IF|VLOOKUP|INDEX|MATCH|CONCAT|LEFT|RIGHT|LEN|DATE|YEAR|MONTH|DAY|';
const RA='|SUM|AVERAGE|MIN|MAX|COUNT|CONCAT|';
const RP='VLOOKUP1INDEX0MATCH1';
function w(text){
const cl=new Map();
for(const ln of text.split('\n')){
if(!ln)continue;
const[rf,s]=ln.split('\t'),x={k:(+rf.slice(1))*32+rf.charCodeAt(0)-64,rf};
if(s[0]=='='){x.rg=[];x.cs=S(s.slice(1),x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cl.set(x.k,x);
}
const fm=[...cl.values()].filter(x=>x.cs!==undefined);
for(const f of fm){const o=[];for(const q of f.rg)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const y=cl.get(r*32+c);if(y!==undefined&&y.cs!==undefined)o.push(y.k)}f.dp=o}
const ci=new Set();
for(const f of fm){const s=new Set(),q=[...f.dp];while(q.length){const k2=q.pop();if(k2===f.k){ci.add(f.k);break}if(!s.has(k2)){s.add(k2);for(const n of cl.get(k2).dp)q.push(n)}}}
const W=(c,r)=>{const x=cl.get(r*32+c);if(x===undefined)return null;if(x.cs===undefined)return x.v;if(ci.has(x.k))return{e:'#CIRC!'};if(x.v===undefined)try{x.v=eval(x.cs)??0}catch(e){if(e[0]=='#')x.v={e};else throw e}return x.v};
const G=q=>{if(q[0]!=q[2]||q[1]!=q[3])X('#VALUE!');return J(W(q[0],q[1]))};
const Z=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(W(c,r));return o};
const J=v=>{if(E(v))X(v.e);return v};
const $=a=>a.flatMap(x=>Array.isArray(x)?Z(x).map(v=>E(v)?X(v.e):v):N(x())).filter(v=>typeof v=='number');
const lk=(v,l,t)=>{let f=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x==null||v==null||E(x)||E(v)||typeof x!==typeof v)continue;const o=L(x,v);if(!t){if(!o)return j}else if(t>0?o<=0:o>=0)f=j;else break}return f};
const sd=(a,l)=>{if(!a.length||a.length>2)X('#VALUE!');const t=T(a[0]()),n=a.length==2?Math.trunc(N(a[1]())):1;return n<0?X('#VALUE!'):l?t.slice(0,n):n?t.slice(-n):''};
const pt=(a,j)=>{if(a.length!==1)X('#VALUE!');const n=fl(N(a[0]()));return n<61||n>2958465?X('#NUM!'):V(n+EP)[j]};
const ex=(a,h)=>{const x=$(a);let n=x.length?x[0]:0;for(const y of x)if(h?y>n:y<n)n=y;return n};
const sm=a=>{const x=$(a);return[x.reduce((s,y)=>s+y,0),x.length]};
const vl=(a,l,h)=>{if(a.length<l||a.length>h)X('#VALUE!');const v=a[0]();if(v===null)X('#N/A');const q=a[1];if(!Array.isArray(q))X('#VALUE!');return[v,q]};
const H={
SUM:(...a)=>F(sm(a)[0]),
AVERAGE:(...a)=>{const[s,n]=sm(a);if(!n)X('#DIV/0!');return F(s/n)},
MIN:(...a)=>ex(a,0),
MAX:(...a)=>ex(a,1),
COUNT:(...a)=>{let n=0;for(const x of a){if(Array.isArray(x)){for(const v of Z(x))if(typeof v=='number')n++}else{let v;try{v=x()}catch(e){v=null}if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&R.test(v))n++}}return n},
IF:(...a)=>{if(a.length<2||a.length>3)X('#VALUE!');return B(a[0]())?a[1]():a.length==3?a[2]():!1},
VLOOKUP:(...a)=>{const[v,q]=vl(a,3,4);const c=Math.trunc(N(a[2]())),p=a.length==4?B(a[3]()):!0;if(c<1)X('#VALUE!');if(c>q[2]-q[0]+1)X('#REF!');const j=lk(v,Z([q[0],q[1],q[0],q[3]]),p?1:0);if(j<0)X('#N/A');return J(W(q[0]+c-1,q[1]+j))},
INDEX:(...a)=>{if(a.length<2||a.length>3)X('#VALUE!');const q=a[0];if(!Array.isArray(q))X('#VALUE!');let r=Math.trunc(N(a[1]())),c=1;if(a.length==3)c=Math.trunc(N(a[2]()));else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)X('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)X('#REF!');return J(W(q[0]+c-1,q[1]+r-1))},
MATCH:(...a)=>{const[v,q]=vl(a,2,3);let t=1;if(a.length==3)t=Math.sign(Math.trunc(N(a[2]())));if(q[1]!==q[3]&&q[0]!==q[2])X('#N/A');const j=lk(v,Z(q),t);return j<0?X('#N/A'):j+1},
CONCAT:(...a)=>a.map(x=>Array.isArray(x)?Z(x).map(T).join(''):T(x())).join(''),
LEFT:(...a)=>sd(a,!0),
RIGHT:(...a)=>sd(a,!1),
LEN:(...a)=>{if(a.length!==1)X('#VALUE!');return T(a[0]()).length},
DATE:(...a)=>{if(a.length!==3)X('#VALUE!');const p=a.map(x=>Math.trunc(N(x())));if(p[0]<1900||p[0]>9999)X('#NUM!');const n=p[0]*12+p[1]-1,s=Y(fl(n/12),n-fl(n/12)*12+1,1)+p[2]-1-EP;return s<61||s>2958465?X('#NUM!'):s},
YEAR:(...a)=>pt(a,0),
MONTH:(...a)=>pt(a,1),
DAY:(...a)=>pt(a,2),
};
const fv=v=>E(v)?v.e:v===!0?'TRUE':v===!1?'FALSE':typeof v=='string'?JSON.stringify(v):String(v||0);
return fm.map(f=>`${f.rf}\t${fv(W(f.k&31,f.k>>5))}\n`).join('');
}
for(const id of readdirSync(I)){mkdirSync(O+'/'+id,{recursive:!0});writeFileSync(O+'/'+id+'/values.txt',w(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}

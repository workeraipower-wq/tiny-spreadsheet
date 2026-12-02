import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output'
const X=e=>{throw e},E=v=>v&&typeof v=='object',F=x=>isFinite(x)?x:X('#NUM!')
const C=JSON.stringify
const AL=(a,l,h)=>{if(a.length<l||a.length>(h??l))X('#VALUE!')}
let m
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const N=v=>typeof v=='number'?v:v===null?0:E(v)?X(v.e):typeof v=='boolean'?+v:(m=R.exec(v))?m[2]?m[1]/100:+m[1]:X('#VALUE!')
const T=v=>typeof v=='string'?v:v===null?'':E(v)?X(v.e):typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15)
const B=v=>typeof v=='boolean'?v:E(v)?X(v.e):v===null?!1:typeof v=='number'?v!==0:(m=v.toUpperCase())=='TRUE'?!0:m=='FALSE'?!1:X('#VALUE!')
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2
const D=v=>[0,'',!1][K(v)]
const L=(a,b)=>{a??=D(b);b??=D(a);const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const U=v=>(v=N(v))?-v:0
const fl=Math.floor,tr=Math.trunc
const E0=Date.UTC(1899,11,30)
const V=z=>{const t=new Date(E0+z*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]}
const A=s=>[s.charCodeAt()-64,s.slice(1)]
const Q=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const gv=e=>e[1]?`G(${e[0]})`:e[0]
function S(src,x){
const ts=[];Q.lastIndex=0;src=src.trim()
let y
while(y=Q.exec(src)){let k=1;while(!y[k])k++;ts.push([k-1,y[k]])}
let i=0
const op=v=>ts[i]&&ts[i][0]==4&&ts[i][1]==v
const bin=(n,ops)=>()=>{let a=n();while(ts[i]&&ts[i][0]==4&&ops.includes(ts[i][1])){const o=ts[i++][1],l=gv(a),r=gv(n());a=[o=='&'?`(T(${l})+T(${r}))`:/^[=<>]/.test(o)?`L(${l},${r})${o=='='?'==0':o=='<>'?'!=0':o+'0'}`:o=='/'?`((u,y)=>y?F(u/y):X('#DIV/0!'))(N(${l}),N(${r}))`:o=='^'?`((u,y)=>!u&&y<0?X('#DIV/0!'):!u&&!y?X('#NUM!'):F(Math.pow(u,y)))(N(${l}),N(${r}))`:`(F(N(${l})${o}N(${r})))`,0]}return a}
const pr=()=>{const t=ts[i++];if(!t)X('e');if(t[0]==0)return[+t[1]+'',0];if(t[0]==1)return[C(t[1].slice(1,-1).replaceAll('""','"')),0];if(t[0]==2){const[p,q]=t[1].replaceAll('$','').split(':');const a=A(p),b=q===undefined?a:A(q),r=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];x.rg.push(r);return[C(r),1]}if(t[0]==3){const w=t[1].toUpperCase();if(op('(')){i++;const a=[];if(!op(')')){a.push(cm());while(op(',')){i++;a.push(cm())}}if(!op(')'))X(')');i++;if(!KN.includes('|'+w+'|'))return[`X('#NAME?')`,0];return[`H.${w}(${a.map((z,j)=>z[1]&&(RA.includes('|'+w+'|')||RP.includes(w+j))?z[0]:`()=>${gv(z)}`).join(',')})`,0]}if(w=='TRUE')return['!0',0];if(w=='FALSE')return['!1',0];return[`X('#NAME?')`,0]}if(t[1]=='('){const e=cm();if(!op(')'))X(')');i++;return e}X('p')}
const un=()=>{let a;if(op('-')||op('+')){const o=ts[i++][1];a=un();a=[o=='+'?gv(a):`U(${gv(a)})`,0]}else a=pr();while(op('%')){i++;a=[`(N(${gv(a)})/100)`,0]}return a}
const cm=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'<><=>=')
const e=cm();if(i!==ts.length)X('x');return gv(e)
}
const RA='|SUM|AVERAGE|MIN|MAX|COUNT|CONCAT|',KN=RA+'IF|VLOOKUP|INDEX|MATCH|LEFT|RIGHT|LEN|DATE|YEAR|MONTH|DAY|'
const RP='VLOOKUP1INDEX0MATCH1'
function w(text){
const cl=new Map()
for(const ln of text.split('\n')){
if(!ln)continue
const[rf,s]=ln.split('\t'),x={k:rf.slice(1)*32+rf.charCodeAt()-64,rf}
if(s[0]=='='){x.rg=[];x.cs=S(s.slice(1),x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s
cl.set(x.k,x)
}
const fm=[...cl.values()].filter(x=>x.cs)
for(const f of fm){f.dp=[];for(const q of f.rg)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const y=cl.get(r*32+c);y?.cs!==undefined&&f.dp.push(y.k)}}
const ci=new Set()
for(const f of fm){const s=new Set(),q=[...f.dp];while(q.length){const k2=q.pop();if(k2===f.k){ci.add(f.k);break}s.has(k2)||(s.add(k2),q.push(...cl.get(k2).dp))}}
const W=(c,r)=>{const x=cl.get(r*32+c);if(!x)return null;if(!x.cs)return x.v;if(ci.has(x.k))return{e:'#CIRC!'};if(x.v===undefined)try{x.v=eval(x.cs)??0}catch(e){x.v=e[0]=='#'?{e}:X(e)}return x.v}
const G=q=>{if(q[0]!=q[2]||q[1]!=q[3])X('#VALUE!');return J(W(q[0],q[1]))}
const Z=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(W(c,r));return o}
const J=v=>E(v)?X(v.e):v
const $=a=>a.flatMap(x=>Array.isArray(x)?Z(x).map(J):N(x())).filter(v=>v===+v)
const lk=(v,l,t)=>{let f=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x==null||v==null||E(x)||E(v)||typeof x!==typeof v)continue;const o=L(x,v);if(!t){if(!o)return j}else if(o*t<=0)f=j;else break}return f}
const sd=(a,l)=>{AL(a,1,2);const t=T(a[0]()),n=a.length==2?tr(N(a[1]())):1;return n<0?X('#VALUE!'):l?t.slice(0,n):n?t.slice(-n):''}
const pt=(a,j)=>{AL(a,1);const n=fl(N(a[0]()));return n<61|n>2958465?X('#NUM!'):V(n)[j]}
const ex=(a,h)=>{const x=$(a);let n=x[0]||0;for(const y of x)if(h?y>n:y<n)n=y;return n}
const vl=(a,l,h)=>{AL(a,l,h);const v=a[0]();if(v===null)X('#N/A');const q=a[1];if(!Array.isArray(q))X('#VALUE!');return[v,q]}
const H={
SUM:(...a)=>F($(a).reduce((s,y)=>s+y,0)),
AVERAGE:(...a)=>{const x=$(a);if(!x.length)X('#DIV/0!');return F(x.reduce((s,y)=>s+y)/x.length)},
MIN:(...a)=>ex(a,0),
MAX:(...a)=>ex(a,1),
COUNT:(...a)=>{let n=0;for(const x of a){if(Array.isArray(x)){for(const v of Z(x))if(v===+v)n++}else{let v;try{v=x()}catch{v=null}if(v===+v||typeof v=='boolean'||typeof v=='string'&&R.test(v))n++}}return n},
IF:(...a)=>{AL(a,2,3);return B(a[0]())?a[1]():a.length==3?a[2]():!1},
VLOOKUP:(...a)=>{const[v,q]=vl(a,3,4);const c=tr(N(a[2]())),p=a.length==4?B(a[3]()):!0;if(c<1)X('#VALUE!');if(c>q[2]-q[0]+1)X('#REF!');const j=lk(v,Z([q[0],q[1],q[0],q[3]]),p?1:0);if(j<0)X('#N/A');return J(W(q[0]+c-1,q[1]+j))},
INDEX:(...a)=>{AL(a,2,3);const q=a[0];if(!Array.isArray(q))X('#VALUE!');let r=tr(N(a[1]())),c=1;if(a.length==3)c=tr(N(a[2]()));else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)X('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)X('#REF!');return J(W(q[0]+c-1,q[1]+r-1))},
MATCH:(...a)=>{const[v,q]=vl(a,2,3);let t=1;if(a.length==3)t=Math.sign(tr(N(a[2]())));if(q[1]!==q[3]&&q[0]!==q[2])X('#N/A');const j=lk(v,Z(q),t);return j<0?X('#N/A'):j+1},
CONCAT:(...a)=>a.map(x=>Array.isArray(x)?Z(x).map(T).join(''):T(x())).join(''),
LEFT:(...a)=>sd(a,!0),
RIGHT:(...a)=>sd(a,!1),
LEN:(...a)=>{AL(a,1);return T(a[0]()).length},
DATE:(...a)=>{AL(a,3);const p=a.map(x=>tr(N(x())));if(p[0]<1900|p[0]>9999)X('#NUM!');const n=p[0]*12+p[1]-1,y=fl(n/12),s=(Date.UTC(y,n-y*12,1)-E0)/864e5+p[2]-1;return s<61|s>2958465?X('#NUM!'):s},
YEAR:(...a)=>pt(a,0),
MONTH:(...a)=>pt(a,1),
DAY:(...a)=>pt(a,2),
}
const fv=v=>E(v)?v.e:v===!0?'TRUE':v===!1?'FALSE':typeof v=='string'?C(v):''+(v||0)
return fm.map(f=>`${f.rf}\t${fv(W(f.k&31,f.k>>5))}\n`).join('')
}
readdirSync(I).map(id=>{mkdirSync(O+'/'+id,{recursive:!0});writeFileSync(O+'/'+id+'/values.txt',w(readFileSync(I+'/'+id+'/workbook.txt','utf8')))})

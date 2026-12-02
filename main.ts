import{readFileSync as a,writeFileSync as b,readdirSync as c,mkdirSync as d}from'node:fs'
let T=0,N=0,U=0,F6=Float64Array,U8=Uint8Array,I8=Int8Array,Y={},W=()=>N>100||U>800||T>3000
const K=v=>v<.001?.001:v>.999?.999:v
function G(g,p,x){
let L=p.length,k=g.length,W=Y[L]
if(!W||W.k<k)W=Y[L]={k,A:new F6((k+1)*(L+1)),B:new F6((k+1)*(L+2)),f:new F6(L),e:new F6(L),u:new F6(L+1),z:new Int32Array(L+1),v:new F6(L+1),m:new F6(L)}
let{A,B,f,e,u,z,v,m}=W
for(let i=0;i<L;i++){f[i]=x[i]==2?0:p[i];e[i]=x[i]==1?0:1-p[i];let q=f[i]>e[i]?f[i]:e[i];if(q>0){f[i]/=q;e[i]/=q}}
u[0]=1;z[0]=0
for(let i=0;i<L;i++){u[i+1]=u[i]*(f[i]==0?1:f[i]);z[i+1]=z[i]+(f[i]==0?1:0)}
let w=(s,e)=>z[e]-z[s]>0?0:u[e]/u[s],U=L+1,V=L+2
A.fill(0,0,(k+1)*U);A[0]=1
for(let i=1;i<=L;i++)A[i]=A[i-1]*e[i-1]
for(let j=1;j<=k;j++){let n=g[j-1];for(let i=1;i<=L;i++){let q=A[j*U+i-1]*e[i-1],s=i-n;if(s>=0){let y=w(s,i);if(y>0){if(j==1)q+=A[s]*y;else if(s>=1)q+=A[(j-1)*U+s-1]*e[s-1]*y}}A[j*U+i]=q}}
let Zt=A[k*U+L]
if(!(Zt>0))return null
B.fill(0,0,(k+1)*V);B[k*V+L]=1
for(let i=L-1;i>=0;i--)B[k*V+i]=B[k*V+i+1]*e[i]
for(let j=k-1;j>=0;j--){let n=g[j];for(let i=L-1;i>=0;i--){let q=B[j*V+i+1]*e[i],e2=i+n;if(e2<=L){let y=w(i,e2);if(y>0){if(j==k-1)q+=y*B[k*V+e2];else if(e2<L)q+=y*e[e2]*B[(j+1)*V+e2+1]}}B[j*V+i]=q}}
v.fill(0,0,L+1)
for(let j=0;j<k;j++){let n=g[j];for(let s=0;s+n<=L;s++){let y=w(s,s+n);if(y==0)continue;let o=j==0?A[s]:s>=1?A[j*U+s-1]*e[s-1]:0;if(o==0)continue;let e2=s+n,t=j==k-1?B[k*V+e2]:e2<L?e[e2]*B[(j+1)*V+e2+1]:0,q=o*y*t/Zt;if(q>0){v[s]+=q;v[e2]-=q}}}
let r=0;for(let i=0;i<L;i++){r+=v[i];m[i]=r}
return m
}
function C(a){let o=[],r=0;for(let i=0;i<a.length;i++){if(a[i]==1)r++;else if(r){o.push(r);r=0}}if(r)o.push(r);return o}
function V(z,g){
for(let d=0;d<2;d++){
let n=d?z.h:z.w,mm=d?z.w:z.h
for(let l=0;l<mm;l++){
let u=0,q=[]
for(let i=0;i<n;i++){let c=d?i*z.w+l:l*z.w+i;if(!g[c])u++;q.push(g[c])}
if(!u&&''+C(q)!=''+(d?z.c[l]:z.r[l]))return 0
}
}
return 1
}
function P(z,g,R,O){
let w=z.w,h=z.h,m=new F6(w>h?w:h),F=new I8(w>h?w:h),r=R||new U8(h).fill(1),o=O||new U8(w).fill(1)
for(;;){
let v=0
for(let d=0;d<2;d++){
let D=d?o:r,PD=d?r:o,n=d?h:w,mm=d?w:h
for(let l=0;l<mm;l++){
if(!D[l])continue;D[l]=0
let u=0
for(let i=0;i<n;i++){let c=d?i*w+l:l*w+i;m[i]=.5;F[i]=g[c];if(!F[i])u++}
if(!u)continue
let q=G(d?z.c[l]:z.r[l],m.subarray(0,n),F.subarray(0,n))
if(!q)return 0
for(let i=0;i<n;i++)if(!F[i]&&(q[i]<1e-9||q[i]>1-1e-9)){let c=d?i*w+l:l*w+i;g[c]=q[i]>.5?1:2;PD[i]=1;v=1}
}
}
if(!v)break
}
for(let i=0;i<g.length;i++)if(!g[i])return 2
return V(z,g)?1:0
}
function Q(z,g,s){
let w=z.w,h=z.h
if(!s.r){s.r=new F6(w*h).fill(.5);s.c=new F6(w*h).fill(.5)}
let R=s.r,O=s.c,p=new F6(w>h?w:h),f=new I8(w>h?w:h),e=(m,q)=>{let a=K(m)/K(q),b=(1-K(m))/(1-K(q));return a/(a+b)}
for(let t=0;t<20;t++){
U++;T++
if(U>800||T>3000)return null
let ch=0
for(let d=0;d<2;d++){
let src=d?R:O,dst=d?O:R,n=d?h:w,mm=d?w:h
for(let l=0;l<mm;l++){
for(let i=0;i<n;i++){let c=d?i*w+l:l*w+i;p[i]=K(src[c]);f[i]=g[c]}
let m=G(d?z.c[l]:z.r[l],p.subarray(0,n),f.subarray(0,n))
if(!m){let fl=new F6(n).fill(.5),q=G(d?z.c[l]:z.r[l],fl,f.subarray(0,n));if(!q)return 0;for(let i=0;i<n;i++){let c=d?i*w+l:l*w+i;dst[c]=q[i]}continue}
for(let i=0;i<n;i++){let c=d?i*w+l:l*w+i,v=.5*dst[c]+.5*e(m[i],p[i]);ch=Math.max(ch,Math.abs(v-dst[c]));dst[c]=v}
}
}
if(ch<.005)break
}
let q=new F6(w*h)
for(let i=0;i<w*h;i++){let a=R[i]*O[i],b=(1-R[i])*(1-O[i]);q[i]=a+b==0?.5:a/(a+b);if(g[i]==1)q[i]=1;if(g[i]==2)q[i]=0}
return q
}
function H(z,g){
let w=z.w,h=z.h,r=new Int32Array(h),o=new Int32Array(w)
for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!g[y*w+x]){r[y]++;o[x]++}
let ch=0
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
let i=y*w+x
if(g[i]||(r[y]>12&&o[x]>12))continue
let t=[null,null],k=-1
for(let v=0;v<2;v++){
let g2=g.slice();g2[i]=v==0?1:2
let dr=new U8(h),dc=new U8(w);dr[y]=1;dc[x]=1
let s=P(z,g2,dr,dc)
if(s==1){g.set(g2);return 1}
if(s==0){k=v;break}
t[v]=g2
}
if(k>=0){if(t[1-k])g.set(t[1-k]);else g[i]=k==0?2:1;ch=1;continue}
for(let j=0;j<g.length;j++)if(!g[j]&&t[0][j]&&t[0][j]==t[1][j]){g[j]=t[0][j];ch=1}
}
return ch?3:2
}
function J(z,g,ls,vs){
let t=q=>{
let s=P(z,q)
return s!=0&&V(z,q)?q:null
},rec=(q,l)=>{
if(!l.length)return q
let g2=q.slice()
for(let i of l)g2[i]=vs[i]
let x=t(g2)
if(x)return x
if(l.length==1){let g3=q.slice();g3[l[0]]=vs[l[0]]==1?2:1;return t(g3)}
let m=l.length>>1,lf=rec(q,l.slice(0,m))
if(!lf)return null
return rec(lf,l.slice(m))
}
return rec(g,ls)
}
function S(z,g,s){
N++
if(W())return null
let q=g.slice()
for(;;){
let r=P(z,q)
if(r==1)return q
if(r==0||!V(z,q))return null
let b=Q(z,q,s)
if(!b)return null
if(b===0)return null
let l=[]
for(let i=0;i<q.length;i++)if(!q[i]&&(b[i]>.999||b[i]<1-.999))l.push(i)
l.sort((a,c)=>Math.abs(b[c]-.5)-Math.abs(b[a]-.5))
if(l.length){
let v={}
for(let i of l)v[i]=b[i]>.5?1:2
let A=J(z,q,l,v)
if(A){let x=S(z,A,s);if(x)return x;if(W())return null}
for(let f=0;f<Math.min(3,l.length);f++){
let i=l[l.length-1-f],v2={...v,[i]:v[i]==1?2:1},B=J(z,q,l,v2)
if(B){let x=S(z,B,s);if(x)return x;if(W())return null}
}
return null
}
let pr=H(z,q)
if(pr==1)return q
if(pr==3)continue
let bt=q.indexOf(0)
if(bt<0)return V(z,q)?q:null
for(let v of b[bt]>=.5?[1,2]:[2,1]){
let g2=q.slice();g2[bt]=v
let x=S(z,g2,s)
if(x)return x
if(W())return null
}
return null
}
}
let I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output'
for(let id of c(I).sort()){
let t=a(I+'/'+id+'/puzzle.txt','utf8').trim().split('\n'),[W,Hh]=t[0].split(' ').map(Number),cl=l=>l.trim()=='0'?[]:l.trim().split(/\s+/).map(Number),z={w:W,h:Hh,r:t.slice(1,1+Hh).map(cl),c:t.slice(1+Hh,1+Hh+W).map(cl)}
U=0;N=0
let s={},G0=new I8(W*Hh),o=S(z,G0,s)
if(!o)P(z,G0),o=G0
let rows=[]
for(let y=0;y<Hh;y++){let r='';for(let x=0;x<W;x++)r+=o[y*W+x]==1?'#':'.';rows.push(r)}
d(O+'/'+id,{recursive:true})
b(O+'/'+id+'/solution.txt',rows.join('\n')+'\n')
}

// Boneco animado dos exercícios: esqueleto 2D com cinemática inversa, desenhado em SVG.
// Ângulos em graus: 0 = para baixo, 90 = para a frente, 180 = para cima. Tronco t: 0 = em pé, 90 = de bruços, -90 = de barriga para cima.
const BONECO=(()=>{
const R=Math.PI/180, G=214, T=60, UA=32, FA=30, TH=46, SH=44;
const v=(p,a,l)=>[p[0]+Math.sin(a*R)*l, p[1]+Math.cos(a*R)*l];
const add=(p,q)=>[p[0]+q[0],p[1]+q[1]];
const ik=(a,b,l1,l2,s)=>{let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.01;const D=Math.min(d,l1+l2-.2);dx/=d;dy/=d;
  const m=(l1*l1-l2*l2+D*D)/(2*D),h=Math.sqrt(Math.max(0,l1*l1-m*m));
  return [[a[0]+dx*m-dy*h*s,a[1]+dy*m+dx*h*s],[a[0]+dx*D,a[1]+dy*D]]};
const mix=(a,b,k)=>Array.isArray(a)?a.map((x,i)=>mix(x,b[i],k)):typeof a==="number"?a+(b-a)*k:a;
const pose=(a,b,k)=>{const o={};for(const i in {...a,...b})o[i]=i in a&&i in b?mix(a[i],b[i],k):(a[i]??b[i]);return o};
const n=x=>x.toFixed(1), P=p=>n(p[0])+" "+n(p[1]);
const ln=(a,b,w,c)=>`<path d="M${P(a)}L${P(b)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const bone=(a,b,c,w,col)=>`<path d="M${P(a)}L${P(b)}L${P(c)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const cir=(p,r,c,x="")=>`<circle cx="${n(p[0])}" cy="${n(p[1])}" r="${r}" fill="${c}" ${x}/>`;
const rect=(x,y,w,h,c="var(--aco)",r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const A="var(--aco)",A2="var(--aco2)",C="var(--corpo)",CS="var(--corpo2)",SHT="var(--short)",M="var(--musc)";
const plate=p=>cir(p,19,"var(--anilha)")+cir(p,13,"none",'stroke="var(--anilha2)" stroke-width="2"')+cir(p,4,A2);
const cable=(o,p)=>ln([o[0],G],[o[0],Math.min(o[1],G)-6],6,A)+ln(o,p,1.6,A2)+cir(o,6,A2);
const off=(a,b,d)=>{const x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;return[-y/l*d,x/l*d]};
const seg=(a,b,s,e,w,d)=>{const o=off(a,b,d),q=k=>[a[0]+(b[0]-a[0])*k+o[0],a[1]+(b[1]-a[1])*k+o[1]];return ln(q(s),q(e),w,M)};

function lado(x,k){
  const g=pose(x.a,x.b,k),h=g.h,u=[Math.sin(g.t*R),-Math.cos(g.t*R)],f=[Math.cos(g.t*R),Math.sin(g.t*R)];
  const S=add(h,[u[0]*T,u[1]*T]),at=(a,b)=>[h[0]+u[0]*a+f[0]*b,h[1]+u[1]*a+f[1]*b];
  const arm=(ang,rel,abs)=>{if(ang){const E=v(S,ang[0],UA);return[E,v(E,ang[1],FA)]}return ik(S,abs||add(S,rel),UA,FA,x.eb||1)};
  const leg=(ang,abs)=>{if(ang){const K=v(h,ang[0],TH);return[K,v(K,ang[1],SH)]}return ik(h,abs,TH,SH,x.kb||-1)};
  const [E,W]=arm(g.A,g.r,g.H),[K,F]=leg(g.L,g.f);
  const [E2,W2]=(g.A2||g.r2)?arm(g.A2,g.r2):[E,W],[K2,F2]=(g.L2||g.f2)?leg(g.L2,g.f2):[K,F];
  const foot=(F,ang,toe,c)=>ln(F,toe||v(F,ang??90,14),9,c);
  const j={S,E,W,K,F,h,at,u,f,E2,W2,F2,K2,k};
  const o=[-5,-2],sh=p=>add(p,o);
  let s=(x.st||"");
  if(x.banco){const a=at(-14,-15),b=at(86,-15);s+=ln(a,b,9,A)+ln([(a[0]+b[0])/2,(a[1]+b[1])/2],[(a[0]+b[0])/2,G],6,A)}
  if(x.apoio){const a=at(8,17),b=at(56,17);s+=ln(a,b,9,A)+ln([(a[0]+b[0])/2,(a[1]+b[1])/2],[(a[0]+b[0])/2,G],6,A)}
  if(x.assento)s+=ln(add(h,[-12,16]),add(h,[26,16]),9,A)+ln(add(h,[6,18]),[h[0]+6,G],6,A);
  if(x.tras)s+=x.tras(j);
  if(x.cabo)s+=cable(x.cabo,W);
  // lado de trás
  s+=bone(sh(S),sh(E2),sh(W2),11,CS)+bone(sh(h),sh(K2),sh(F2),14,CS)+foot(sh(F2),g.p2??g.p,g.toe&&!g.f2?sh(g.toe):null,CS);
  // cabeça e tronco
  const hd=at(T+20,3+(x.queixo||0));
  s+=ln(at(T-2,0),at(T+12,2),11,C)+cir(hd,12.5,C)+`<path d="M${P(at(4,-9))}L${P(at(30,-8))}L${P(at(52,-11))}Q${P(at(66,-6))} ${P(at(64,3))}L${P(at(52,12))}L${P(at(30,8))}L${P(at(2,9))}Z" fill="${C}" stroke="${C}" stroke-width="5" stroke-linejoin="round"/>`;
  const m=x.m||[];
  if(m.includes("costas"))s+=`<path d="M${P(at(58,-11))}Q${P(at(40,-18))} ${P(at(18,-9))}L${P(at(26,-2))}L${P(at(52,-3))}Z" fill="${M}"/>`;
  if(m.includes("lombar"))s+=ln(at(6,-8),at(26,-8),7,M);
  if(m.includes("abd"))s+=ln(at(8,7),at(32,8),7,M);
  if(m.includes("peito"))s+=`<ellipse cx="${n(at(47,9)[0])}" cy="${n(at(47,9)[1])}" rx="11" ry="6.5" fill="${M}" transform="rotate(${n(g.t-90)} ${P(at(47,9))})"/>`;
  // perna da frente
  s+=bone(h,K,F,17.5,CS)+bone(h,K,F,15,C)+ln(h,v(h,0,0),19,C)+foot(F,g.p,g.toe,C);
  const kk=[h[0]+(K[0]-h[0])*.55,h[1]+(K[1]-h[1])*.55];
  s+=ln(h,kk,19,SHT)+ln(at(4,0),h,20,SHT);
  if(m.includes("gluteo"))s+=cir(at(0,-8),8.5,M);
  if(m.includes("quad"))s+=seg(h,K,.2,.9,8,-5);
  if(m.includes("post"))s+=seg(h,K,.15,.85,8,5);
  if(m.includes("pant"))s+=seg(K,F,.12,.55,8,4.5);
  if(x.meio)s+=x.meio(j);
  // braço da frente
  s+=bone(S,E,W,15,CS)+bone(S,E,W,12,C);
  if(m.includes("ombro"))s+=cir(S,8,M);
  if(m.includes("biceps"))s+=seg(S,E,.2,.85,7,-3);
  if(m.includes("triceps"))s+=seg(S,E,.15,.85,7,3);
  if(x.peso==="barra")s+=plate(W);
  if(x.peso==="halter"){const d=off(E,W,1);const a=add(W,[d[0]*11,d[1]*11]),b=add(W,[-d[0]*11,-d[1]*11]);s+=ln(a,b,4,A2)+ln(a,a,14,"var(--anilha)")+ln(b,b,14,"var(--anilha)")}
  if(x.peso==="topo")s+=cir(W,9,"var(--anilha)")+cir(W,3,A2);
  if(x.peso==="pega")s+=cir(W,5,A2);
  if(x.frente)s+=x.frente(j);
  return s}

function frente(x,k){
  const g=pose(x.a,x.b,k),h=g.h||[160,120],sit=x.sentado,y=h[1]-T;
  const arm=(d,lad)=>{const S=[160+lad*23,y],mir=q=>[S[0]+lad*q[0],S[1]+q[1]];let e,w;
    if(d.A){e=v([0,0],d.A[0],UA);w=v(e,d.A[1],FA)}else if(d.w&&d.e){e=d.e;w=d.w}else{const H=d.H?[(d.H[0]),d.H[1]-y]:d.r;const q=ik([0,0],H,UA,FA,1);e=q[0];w=q[1]}
    return{S,E:mir(e),W:mir(w)}};
  const r=arm(g,1),l=arm(x.um?{A:x.par||[4,2]}:g,-1);
  let s=(x.st||"");
  const j={r,l,h,y,k};
  if(x.tras)s+=x.tras(j);
  if(x.cabo){for(const [q,z] of [[r,1],[l,-1]]){if(x.um&&z<0)continue;const o=[160+z*x.cabo[0],x.cabo[1]];s+=cable(o,q.W)}}
  for(const z of[-1,1]){const H=[160+z*11,h[1]+2];
    if(sit)s+=bone(H,[160+z*24,h[1]+16],[160+z*25,h[1]+58],15,z<0?C:C)+ln([160+z*25,h[1]+59],[160+z*30,h[1]+60],9,C)+ln(H,[160+z*19,h[1]+11],20,SHT);
    else if(x.solto)s+=bone(H,[160+z*13,h[1]+34],[160+z*9,h[1]+62],15,C)+ln(H,[160+z*12,h[1]+26],20,SHT);
    else s+=bone(H,[160+z*15,h[1]+46],[160+z*17,G-5],15,C)+ln([160+z*17,G-4],[160+z*24,G-4],9,C)+ln(H,[160+z*14,h[1]+26],20,SHT)}
  s+=ln([160,y-2],[160,y-14],11,C)+cir([160,y-23],12.5,C);
  s+=`<path d="M136 ${n(y-2)}Q160 ${n(y-9)} 184 ${n(y-2)}L177 ${n(y+32)}L172 ${n(h[1]+3)}L148 ${n(h[1]+3)}L143 ${n(y+32)}Z" fill="${C}" stroke="${C}" stroke-width="6" stroke-linejoin="round"/>`+ln([152,h[1]+1],[168,h[1]+1],16,SHT);
  const m=x.m||[];
  if(m.includes("peito"))for(const z of x.um?[1]:[-1,1])s+=`<ellipse cx="${160+z*12}" cy="${n(y+14)}" rx="11" ry="8" fill="${M}"/>`;
  if(m.includes("costas"))for(const z of[-1,1])s+=`<path d="M${160+z*23} ${n(y+8)}L${160+z*3} ${n(y+16)}L${160+z*4} ${n(y+44)}Q${160+z*20} ${n(y+32)} ${160+z*23} ${n(y+8)}Z" fill="${M}"/>`;
  if(x.costasvista)s+=`<path d="M160 ${n(y+4)}V${n(h[1]-6)}" stroke="${CS}" stroke-width="2"/>`;
  for(const q of[l,r]){s+=bone(q.S,q.E,q.W,14.5,CS)+bone(q.S,q.E,q.W,12,C);if(m.includes("ombro")&&!(x.um&&q===l))s+=cir(q.S,8.5,M);
    if(x.peso==="halter"&&!(x.um&&q===l))s+=ln([q.W[0]-11,q.W[1]],[q.W[0]+11,q.W[1]],4,A2)+cir([q.W[0]-11,q.W[1]],7,"var(--anilha)")+cir([q.W[0]+11,q.W[1]],7,"var(--anilha)");
    if(x.peso==="pega"&&!(x.um&&q===l))s+=cir(q.W,5,A2)}
  if(x.frente)s+=x.frente(j);
  return s}

const chao=`<path d="M20 ${G+2}H300" stroke="var(--linha)" stroke-width="3" stroke-linecap="round"/>`;
const deg=rect(166,199,46,15,A,2);
const D="Desça",E3="Empurre",PX="Puxe",V="Volte",S="Suba";
// l:[texto A→B, texto B→A]; exc: qual trecho é o lento (0 ou 1); seg:[pausa em A, pausa em B]
const X={
 supino_inc:{a:{h:[178,168],t:-52,r:[4,-61],f:[222,208]},b:{h:[178,168],t:-52,r:[16,-16],f:[222,208]},banco:1,peso:"topo",m:["peito"],l:[D,E3],exc:0},
 supino_reto:{a:{h:[180,160],t:-90,r:[4,-61],f:[216,209]},b:{h:[180,160],t:-90,r:[18,-16],f:[216,209]},banco:1,peso:"barra",m:["peito"],l:[D,E3],exc:0},
 supino_inc_maq:{a:{h:[132,166],t:-24,r:[58,-20],L:[88,0]},b:{h:[132,166],t:-24,r:[15,6],L:[88,0]},banco:1,assento:1,peso:"pega",m:["peito"],l:[V,E3],exc:0,frente:j=>ln(j.W,[252,70],5,A)+ln([252,70],[252,G],7,A)+cir([252,70],6,A2)},
 cross_baixo:{v:"f",um:1,cabo:[108,30],peso:"pega",a:{A:[112,122]},b:{A:[-6,-42]},m:["peito"],l:["Cruze",V],exc:1},
 cross_cima:{v:"f",cabo:[108,206],peso:"pega",a:{e:[17,27],w:[36,50]},b:{e:[10,16],w:[-16,-8]},m:["peito"],l:[S,D],exc:1},
 crucifixo:{v:"f",sentado:1,h:1,a:{h:[160,154],e:[31,6],w:[58,-2]},b:{h:[160,154],e:[10,17],w:[-15,8]},peso:"pega",m:["peito"],l:["Feche","Abra"],exc:1,tras:j=>rect(138,j.y-6,44,74,A,6)+rect(132,j.h[1]+12,56,9)+rect(156,j.h[1]+18,8,40)},
 tri_cabeca:{a:{h:[150,122],t:12,A:[150,285],f:[166,210],f2:[126,208]},b:{h:[150,122],t:12,A:[150,155],f:[166,210],f2:[126,208]},cabo:[70,60],peso:"pega",m:["triceps"],l:["Estenda",V],exc:1},
 tri_corda:{a:{h:[146,122],t:8,A:[4,118],f:[150,210]},b:{h:[146,122],t:8,A:[4,4],f:[150,210]},cabo:[214,28],peso:"pega",m:["triceps"],l:[E3,V],exc:1},
 testa:{a:{h:[180,160],t:-90,A:[194,194],f:[216,209]},b:{h:[180,160],t:-90,A:[194,298],f:[216,209]},banco:1,peso:"topo",m:["triceps"],l:[D,"Estenda"],exc:0},
 frances:{a:{h:[140,166],t:-4,A:[176,178],L:[88,0]},b:{h:[140,166],t:-4,A:[172,305],L:[88,0]},assento:1,peso:"halter",m:["triceps"],l:[D,"Estenda"],exc:0},
 barra_fixa:{v:"f",solto:1,costasvista:1,a:{h:[160,146],H:[20,28]},b:{h:[160,104],H:[20,28]},m:["costas"],l:[S,D],exc:1,tras:()=>ln([84,28],[236,28],6,A2)+ln([84,28],[84,G],7,A)+ln([236,28],[236,G],7,A),frente:j=>ln([160,j.h[1]+8],[160,j.h[1]+34],2,A2)+rect(148,j.h[1]+32,24,24,"var(--anilha)",5)},
 cavalinho:{a:{h:[132,134],t:56,r:[-2,60],f:[148,210]},b:{h:[132,134],t:56,r:[-14,24],f:[148,210]},m:["costas"],l:[PX,V],exc:1,frente:j=>ln([52,208],[j.W[0]+26,j.W[1]-2],5,A2)+plate([j.W[0]+24,j.W[1]-1])},
 puxada_uni:{a:{h:[136,166],t:4,r:[24,-55],L:[88,0]},b:{h:[136,166],t:-8,r:[18,6],L:[88,0]},assento:1,cabo:[214,22],peso:"pega",m:["costas"],l:[PX,V],exc:1},
 remada_baixa:{a:{h:[112,176],t:8,r:[54,24],f:[190,176],p:150},b:{h:[112,176],t:-4,r:[14,26],f:[190,176],p:150},cabo:[268,140],peso:"pega",m:["costas"],l:[PX,V],exc:1,st:rect(92,190,46,9)+rect(110,196,8,18)+ln([200,164],[208,196],8,A)},
 pulldown:{a:{h:[132,124],t:24,A:[128,130],f:[140,210]},b:{h:[132,124],t:24,A:[2,8],f:[140,210]},cabo:[246,28],peso:"pega",m:["costas"],l:[PX,V],exc:1},
 remada_apoio:{a:{h:[136,142],t:48,r:[2,61],f:[74,207]},b:{h:[136,142],t:48,r:[-10,24],f:[74,207]},apoio:1,peso:"halter",m:["costas"],l:[PX,V],exc:1},
 puxada_neutra:{v:"f",sentado:1,costasvista:1,a:{h:[160,154],H:[-4,34]},b:{h:[160,154],H:[10,92]},m:["costas"],l:[PX,V],exc:1,tras:j=>rect(132,j.h[1]+12,56,9)+ln([160,14],[160,j.r.W[1]-12],1.8,A2)+cir([160,14],6,A2)+ln([90,14],[230,14],6,A)+ln([90,14],[90,G],6,A)+ln([230,14],[230,G],6,A),frente:j=>ln([j.l.W[0],j.l.W[1]],[160,j.r.W[1]-13],4,A2)+ln([j.r.W[0],j.r.W[1]],[160,j.r.W[1]-13],4,A2)},
 rosca_atras:{a:{h:[156,122],t:4,A:[-30,-28],f:[166,210],f2:[140,209]},b:{h:[156,122],t:4,A:[-24,112],f:[166,210],f2:[140,209]},cabo:[66,204],peso:"pega",m:["biceps"],l:[S,D],exc:1},
 scott:{a:{h:[116,166],t:14,A:[52,56],L:[80,0]},b:{h:[116,166],t:14,A:[52,166],L:[80,0]},assento:1,peso:"topo",m:["biceps"],l:[S,D],exc:1,tras:j=>ln(add(j.S,[4,16]),add(j.E,[8,16]),10,A)+ln(add(j.E,[0,18]),[j.E[0],G],6,A)},
 rosca_inc:{a:{h:[158,166],t:-36,A:[-4,2],L:[86,0]},b:{h:[158,166],t:-36,A:[2,138],L:[86,0]},banco:1,peso:"topo",m:["biceps"],l:[S,D],exc:1},
 martelo:{a:{h:[156,122],t:0,A:[0,6],f:[156,210]},b:{h:[156,122],t:0,A:[4,136],f:[156,210]},peso:"halter",m:["biceps"],l:[S,D],exc:1},
 desenv:{v:"f",sentado:1,a:{h:[160,154],r:[-4,-60]},b:{h:[160,154],r:[14,-16]},peso:"halter",m:["ombro"],l:[D,E3],exc:0,tras:j=>rect(138,j.y-2,44,70,A,6)+rect(132,j.h[1]+12,56,9)+rect(156,j.h[1]+18,8,40)},
 lat_polia:{v:"f",um:1,peso:"pega",a:{A:[-6,-8]},b:{A:[88,82]},m:["ombro"],l:[S,D],exc:1,frente:j=>cable([66,204],j.r.W)},
 lat_maq:{v:"f",sentado:1,a:{h:[160,154],A:[12,10]},b:{h:[160,154],A:[86,84]},m:["ombro"],l:[S,D],exc:1,tras:j=>rect(138,j.y-2,44,70,A,6)+rect(132,j.h[1]+12,56,9)+rect(156,j.h[1]+18,8,40),frente:j=>[j.r,j.l].map((q,i)=>{const o=off(q.S,q.E,i?11:-11);return ln(add(q.E,o),add(q.W,o),9,A2)}).join("")},
 lat_halter:{v:"f",a:{A:[8,6]},b:{A:[84,78]},peso:"halter",m:["ombro"],l:[S,D],exc:1},
 cruc_inv:{v:"f",sentado:1,costasvista:1,a:{h:[160,154],e:[6,8],w:[-10,2]},b:{h:[160,154],e:[31,4],w:[59,-1]},peso:"pega",m:["ombro"],l:["Abra",V],exc:1,tras:j=>rect(132,j.h[1]+12,56,9)+rect(156,j.h[1]+18,8,40)},
 cruc_inv_polia:{v:"f",costasvista:1,a:{e:[4,8],w:[-26,0]},b:{e:[31,4],w:[59,-1]},peso:"pega",m:["ombro"],l:["Abra",V],exc:1,tras:j=>cable([52,56],j.r.W)+cable([268,56],j.l.W)},
 agacha:{a:{h:[150,122],t:6,A:[-28,158],f:[156,210]},b:{h:[126,174],t:36,A:[-40,150],f:[156,210]},m:["quad"],l:[D,S],exc:0,meio:j=>plate(j.at(58,-14))},
 leg:{a:{h:[104,182],t:-48,A:[30,40],f:[168,122],p:215},b:{h:[104,182],t:-48,A:[30,40],f:[142,146],p:215},banco:1,m:["quad"],l:[D,E3],exc:0,st:ln([128,G],[256,86],6,A),frente:j=>{const F=j.F;return ln([F[0]-14,F[1]-24],[F[0]+20,F[1]+10],9,A2)+plate([F[0]+24,F[1]-20])}},
 bulgaro:{a:{h:[150,126],t:4,r:[0,60],f:[170,210],f2:[92,170],p2:-60},b:{h:[146,162],t:10,r:[0,60],f:[170,210],f2:[92,170],p2:-60},peso:"halter",m:["quad","gluteo"],l:[D,S],exc:0,st:rect(58,176,48,9)+rect(66,184,6,30)+rect(92,184,6,30)},
 extensora:{a:{h:[130,150],t:-12,A:[14,40],L:[88,2]},b:{h:[130,150],t:-12,A:[14,40],L:[88,84]},banco:1,assento:1,m:["quad"],l:["Estenda",D],exc:1,frente:j=>{const o=off(j.K,j.F,-12),q=add(mix(j.K,j.F,.86),o);return ln(j.K,q,4,A)+cir(q,8,A2)}},
 flexora:{a:{h:[130,150],t:-12,A:[14,40],L:[88,80]},b:{h:[130,150],t:-12,A:[14,40],L:[88,-22]},banco:1,assento:1,m:["post"],l:[PX,V],exc:1,frente:j=>{const o=off(j.K,j.F,12),q=add(mix(j.K,j.F,.86),o);return ln(j.K,q,4,A)+cir(q,8,A2)+ln(add(mix(j.h,j.K,.75),[-8,-14]),add(mix(j.h,j.K,.75),[8,-14]),9,A2)}},
 mesa_flex:{a:{h:[156,150],t:90,A:[10,80],L:[-88,-92]},b:{h:[156,150],t:90,A:[10,80],L:[-88,-196]},m:["post"],l:[PX,V],exc:1,st:rect(120,162,116,9)+rect(134,170,7,44)+rect(216,170,7,44),frente:j=>{const o=off(j.K,j.F,12),q=add(mix(j.K,j.F,.86),o);return cir(q,8,A2)}},
 romeno:{a:{h:[158,123],t:4,r:[2,60],f:[158,210]},b:{h:[132,130],t:76,r:[-22,56],f:[158,210]},peso:"barra",m:["post","gluteo"],l:[D,S],exc:0},
 pelvica:{a:{h:[150,188],t:-62,r:[44,22],f:[202,209]},b:{h:[156,160],t:-90,r:[52,-4],f:[202,209]},m:["gluteo"],l:[S,D],exc:1,st:rect(52,172,54,10)+rect(60,180,7,34)+rect(92,180,7,34),frente:j=>plate(j.at(4,16))},
 passada:{a:{h:[146,122],t:0,r:[0,60],f:[150,210],f2:[142,210],p2:90},b:{h:[146,160],t:4,r:[0,60],f:[182,210],f2:[96,200],p2:40},peso:"halter",m:["gluteo","quad"],l:["Avance",V],exc:0},
 pant_pe:{a:{h:[160,115],t:0,r:[4,60],f:[160,205],toe:[174,196]},b:{h:[164,95],t:0,r:[4,60],f:[164,185],toe:[174,196]},m:["pant"],l:[S,D],exc:1,pausa:[2,1],st:deg,frente:j=>rect(j.S[0]-16,j.S[1]-15,36,9,A2)+ln([j.S[0]+18,j.S[1]-10],[232,j.S[1]-10],5,A)+ln([232,30],[232,G],7,A)},
 pant_sent:{a:{h:[116,160],t:0,r:[36,34],f:[160,205],toe:[174,196]},b:{h:[116,160],t:0,r:[36,28],f:[163,187],toe:[174,196]},assento:1,m:["pant"],l:[S,D],exc:1,pausa:[1,1],st:deg,frente:j=>rect(j.K[0]-22,j.K[1]-19,32,10,A2)+plate([j.K[0]+30,j.K[1]-14])+ln(j.K,[j.K[0]+30,j.K[1]-14],0,A)},
 lombar:{a:{h:[146,128],t:122,A:[-80,28],f:[90,196]},b:{h:[146,128],t:41,A:[1,109],f:[90,196]},m:["lombar","gluteo"],l:[S,D],exc:1,st:ln([128,152],[158,132],11,A)+ln([144,146],[144,G],7,A)+ln([78,204],[98,212],8,A)},
 abd_polia:{a:{h:[134,166],t:6,A:[116,204],L:[0,-86]},b:{h:[128,168],t:74,A:[48,136],L:[8,-90]},cabo:[226,24],peso:"pega",m:["abd"],l:["Enrole",V],exc:1},
 elev_pernas:{a:{h:[160,150],t:0,H:[164,29],L:[2,-4]},b:{h:[156,148],t:-10,H:[164,29],L:[96,84]},m:["abd"],l:[S,D],exc:1,st:ln([100,G],[100,28],7,A)+ln([100,28],[172,28],6,A2),frente:()=>cir([164,28],6,A2)},
 prancha:{a:{h:[166,188],t:78,A:[0,90],f:[79,203],p:20},b:{h:[166,185],t:80,A:[0,90],f:[79,203],p:20},m:["abd"],l:["Segure","Respire"],exc:0},
 prancha_lat:{a:{h:[166,206],t:66,A:[0,80],A2:[180,180],f:[79,206],p:120},b:{h:[166,186],t:78,A:[0,80],A2:[180,180],f:[79,206],p:120},m:["abd"],l:[S,D],exc:1,pausa:[.5,4]},
 deadbug:{a:{h:[172,200],t:-90,A:[180,180],A2:[180,180],L:[178,90],L2:[178,90]},b:{h:[172,200],t:-90,A:[258,262],A2:[180,180],L:[178,90],L2:[98,94]},m:["abd"],l:["Estenda",V],exc:0},
 rot_ext:{v:"f",um:1,peso:"pega",a:{e:[3,32],w:[-24,34]},b:{e:[3,32],w:[31,32]},m:["ombro"],l:["Gire",V],exc:1,tras:j=>cable([66,112],j.r.W)},
 mobilidade:{a:{h:[136,164],t:4,A:[10,20],f:[178,210],L2:[-6,-86]},b:{h:[150,170],t:-8,A:[176,180],f:[178,210],L2:[-28,-90]},m:[],l:["Alongue",V],exc:0,pausa:[1,3]},
 esteira:{a:{h:[156,112],t:6,A:[-28,18],A2:[28,70],L:[26,16],L2:[-14,-34]},b:{h:[156,112],t:6,A:[28,70],A2:[-28,18],L:[-14,-34],L2:[26,16]},m:["pant","gluteo"],l:["Passo","Passo"],ciclo:1,st:ln([84,213],[220,196],10,A)+ln([220,196],[232,104],6,A)+ln([232,104],[214,100],7,A2)}
};
X.tri_barra=X.tri_corda;
function svg(id,k){const x=X[id];return chao+(x.v==="f"?frente:lado)(x,k)}
const ease=t=>t<.5?2*t*t:1-(-2*t+2)**2/2;
// duração dos 4 trechos: pausa A, A→B, pausa B, B→A (segundos)
function tempos(id){const x=X[id];if(x.ciclo)return[0,.55,0,.55];const p=x.pausa||[.4,1];return[p[0],x.exc===0?3:1.2,p[1],x.exc===1?3:1.2]}
function em(id,t){const d=tempos(id),x=X[id],tot=d[0]+d[1]+d[2]+d[3];t%=tot;
  if(t<d[0])return{k:0,txt:x.pausa&&d[0]>=1.5?"Segure "+d[0]+" s":"Prepare",i:0};t-=d[0];
  if(t<d[1])return{k:ease(t/d[1]),txt:x.l[0]+(d[1]===3?" em 3 s":""),i:1};t-=d[1];
  if(t<d[2])return{k:1,txt:"Segure "+(d[2]>1.5?d[2]+" s":"1 s"),i:2};t-=d[2];
  return{k:1-ease(t/d[3]),txt:x.l[1]+(d[3]===3?" em 3 s":""),i:3}}
return{svg,em,tempos,tem:id=>!!X[id],vista:id=>X[id].v==="f"?(X[id].costasvista?"Vista de costas":"Vista de frente"):"Vista de lado"}
})();

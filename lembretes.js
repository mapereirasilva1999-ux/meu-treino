// Gera o arquivo .ics com os lembretes. Horário "flutuante": toca na hora local do iPhone.
function gerarICS(cfg,rev,quem){
  const p=x=>String(x).padStart(2,"0"),esc=s=>s.replace(/([\\;,])/g,"\\$1").replace(/\n/g,"\\n");
  const dobra=l=>{const e=new TextEncoder();let o="",n=0;for(const c of l){const b=e.encode(c).length;if(n+b>73){o+="\r\n ";n=1}o+=c;n+=b}return o};
  const am=new Date();am.setDate(am.getDate()+1);
  const L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Treino//Lembretes//PT","CALSCALE:GREGORIAN","METHOD:PUBLISH","X-WR-CALNAME:Treino"+(quem?" "+esc(quem.nome):"")];
  const carimbo=new Date().toISOString().replace(/[-:]|\.\d+/g,"");
  const ev=(id,h,tit,desc,regra,dow)=>{const d=new Date(am);if(dow!=null)while(d.getDay()!==dow)d.setDate(d.getDate()+1);
    const [H,M]=h.split(":").map(Number),dia=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}`,f=new Date(2000,0,1,H,M+10);
    L.push("BEGIN:VEVENT",`UID:treino-${quem?quem.id+"-":""}${id}@lembretes`,`DTSTAMP:${carimbo}`,`SEQUENCE:${rev||0}`,`DTSTART:${dia}T${p(H)}${p(M)}00`,"DURATION:PT10M",`RRULE:${regra}`,`SUMMARY:${esc(tit)}`,`DESCRIPTION:${esc(desc)}`,"TRANSP:TRANSPARENT",
      "BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${esc(tit)}`,"TRIGGER:PT0S","END:VALARM","END:VEVENT")};
  const BY=["SU","MO","TU","WE","TH","FR","SA"];
  for(const a of[...PLANO.agenda,...(cfg.meus||[]).map(m=>({id:m.id,h:m.h,nome:m.nome,tipo:"remedio",...(m.dia==null?{}:{dias:[m.dia]})}))]){
    if(cfg.lemb[a.id]===false)continue;const h=cfg.horas[a.id]||a.h;
    const sup=(a.sup||[]).filter(s=>cfg.sup[s]).map(s=>`${PLANO.suplementos[s].n} (${PLANO.suplementos[s].dose})`);
    const partes=[a.come,sup.length&&"Suplementos: "+sup.join(", "),a.agua&&`Água: ${a.agua} ml`,a.dica].filter(Boolean).join("\n");
    if(a.tipo==="treino")for(let d=0;d<7;d++){if(!PLANO.dias[d].descanso)ev("treino-"+d,h,"Treino: "+PLANO.dias[d].nome,partes,"FREQ=WEEKLY;BYDAY="+BY[d],d)}
    else if(a.dias)for(const d of cfg.dsel?.[a.id]!=null?[cfg.dsel[a.id]]:a.dias)ev(a.id+"-"+d,h,a.nome,partes,"FREQ=WEEKLY;BYDAY="+BY[d],d);
    else ev(a.id,h,(a.tipo==="agua"?`Beber ${a.agua} ml de água`:a.nome+(sup.length?" + "+sup.map(s=>s.split(" (")[0]).join(" e "):"")+(a.agua?` + ${a.agua} ml de água`:"")),partes,"FREQ=DAILY")}
  L.push("END:VCALENDAR");return L.map(dobra).join("\r\n")+"\r\n"}

{
const $=i=>document.getElementById(i),NS='http://www.w3.org/2000/svg',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- dessin de la table ---------- */
const C={},order=[];let S={};
const RED='#d8261f',WH='#cfc9bb',BK='#121214',BL='#4f95dd',YE='#ecd06a';
const tx=(x,y,s,c='pr',e='')=>`<text x="${x}" y="${y}" class="${c}" ${e}>${s}</text>`,ln=(d,w=1)=>`<path d="${d}" fill="none" stroke="#c9c9c3" stroke-width="${w}"/>`;
const reg=(k,o)=>{C[k]=Object.assign({k},o);order.push(k)};
const at=k=>`class="ctl ${C[k].t}" id="${k}" data-k="${k}" tabindex="0"`;
function kn(k,id,x,y,col,sc,d=0){reg(k,{t:'kn',id,x,y,d,sc,r:19});return`<g ${at(k)} role="slider" aria-label="${name(k)}" transform="translate(${x} ${y})"><circle r="20" fill="transparent"/><use href="#${sc}"/><ellipse cx="-4" cy="4" rx="14" ry="12.5" fill="#0007"/><circle r="12.2" fill="url(#skirt)"/><g class="rot"><circle r="10.6" fill="none" stroke="#25262a" stroke-width="3" stroke-dasharray="2.2 2.2"/><circle r="8.6" fill="#3f4145"/><path d="M-1.5 -12.4h3L1.3 0h-2.6z" fill="${col}"/><circle r="7.6" fill="${col}"/></g><circle r="7.6" fill="url(#gloss)"/></g>`}
function bt(k,id,x,y,lab,led){reg(k,{t:'bt',id,x,y,d:false,r:12});return`<g ${at(k)} role="button" aria-label="${name(k)}" transform="translate(${x} ${y})"><rect x="-15" y="-10" width="30" height="20" fill="transparent"/><rect class="sh" x="-12" y="-4" width="19" height="13" rx="1.5" fill="#0008"/><rect x="-9.5" y="-6.5" width="19" height="14" rx="1.5" fill="#0b0b0c"/><g class="top"><rect class="side" x="-8.5" y="-6" width="17" height="13" rx="1.4" fill="#8f897a"/><rect class="face" x="-8.5" y="-7" width="17" height="11.5" rx="1.4" fill="#ded8c8"/><text class="cap" y=".6">${lab}</text></g></g>`+(led?`<circle id="L${k}" class="led${led==='g'?' g':''}" cx="${x+17}" cy="${y}" r="3"/>`:'')}
const F0=772,F1=962;
function fd(k,id,x,col,m){reg(k,{t:'fd',id,x,y:F0+95,d:0,m,r:30});let s=`<circle cx="${x}" cy="757" r="5" fill="#0d0d0e"/><path d="M${x-2.5} 757h5M${x} 754.5v5" stroke="#4b4c50"/>`;
 (m?LM:LF).forEach(([p,d])=>{if(d<-100)return;const y=F0+p*(F1-F0),z=d===0;s+=`<path d="M${x-12} ${y}h9M${x+3} ${y}h9" stroke="#c9c9c3" stroke-width="${z?2.6:1}"/>`;if(!(m&&id==='mr'))s+=tx(x+(m?16:17),y+1.7,Math.abs(d),'sc')});
 return s+`<g ${at(k)} role="slider" aria-label="${name(k)}"><rect x="${x-13}" y="${F0-22}" width="26" height="${F1-F0+44}" fill="transparent"/><rect x="${x-2}" y="${F0-8}" width="4" height="${F1-F0+16}" rx="2" fill="#050506"/><g class="cp"><rect x="${x-14}" y="-14" width="24" height="42" rx="3" fill="#0007"/><rect x="${x-11.5}" y="-21" width="23" height="42" rx="3" fill="${col}"/><path d="M${x-11.5} -12h23M${x-11.5} -7h23M${x-11.5} 8h23M${x-11.5} 13h23" stroke="#0003"/><rect x="${x-11.5}" y="-21" width="23" height="42" rx="3" fill="url(#fcap)"/><path d="M${x-11.5} 0h23" stroke="#141414" stroke-width="2"/></g></g>`}
function name(k){const c=C[k],[p]=k.split('.'),b=I[c.id][0];return p[0]==='c'?`${b}, voie ${p.slice(1)}`:p[0]==='g'?(c.id==='mtx'||c.id==='fx'?b+' '+p[1]:`${b}, ${/^x|tb/.test(c.id)?'sortie MTX':/^f/.test(c.id)?'FX':'groupe'} ${p[1]}`):c.i?`${b} ${c.i}`:b}
function scale(id,lab,a0=-155,a1=155){let s='';lab.forEach((t,i)=>{const a=(a0+(a1-a0)*i/(lab.length-1))*Math.PI/180,x=Math.sin(a),y=-Math.cos(a);s+=`<path d="M${x*13.6} ${y*13.6}L${x*15.4} ${y*15.4}" stroke="#c9c9c3" stroke-width=".9"/>`;if(t!=='')s+=tx((x*18.6).toFixed(1),(y*18.6+1.6).toFixed(1),t,'sc')});return`<symbol id="${id}" overflow="visible">${s}</symbol>`}
const W=1400,strip=(x,w,s,l)=>`<g transform="translate(${x} 0)"><rect width="${w-(l?0:1.6)}" height="1000" fill="url(#pan)"/>${s}</g>`;
function draw(){let o='';
 for(let n=1;n<=16;n++){const c=`c${n}.`,st=n>14,x=26,X=(n-1)*64,B=39;let s=ln('M62.5 0V1000',.8);
  // C[] garde des positions absolues : on décale après coup
  const from=order.length;
  if(!st){s+=bt(c+'v48','v48',B,16,'+48v')+kn(c+'gain','gain',x,58,RED,'scG')+tx(54,50,'GAIN')+bt(c+'line','line',B,94,'LINE')+ln('M20 85V94H28')+bt(c+'ph','ph',B,114,'Ø')+ln('M5 135H26M52 135H60',1.4)+bt(c+'hp','hp',B,135,'╱')+tx(16,143,'100Hz','sc')
   +kn(c+'hf','hf',x,168,WH,'scE',.5)+tx(54,160,'HF')+kn(c+'mf','mf',x,208,BK,'scM',.5)+kn(c+'mg','mg',x,248,WH,'scE',.5)+ln('M49 208H58V221M58 234V248H49')+tx(55,230,'MID')+kn(c+'lf','lf',x,288,BK,'scL',.5)+kn(c+'lg','lg',x,328,WH,'scE',.5)+ln('M49 288H58V301M58 314V328H49')+tx(56,310,'LF')}
  else{s+=tx(17,18,'L Ø')+bt(c+'slo','slo',B,16,'Ø')+bt(c+'m10','m10',B,38,'−10')+bt(c+'riaa','riaa',B,60,'RIAA')+kn(c+'sgain','sgain',x,98,RED,'scS',.5)+tx(54,90,'GAIN')+ln('M5 135H26M52 135H60',1.4)+bt(c+'shp','shp',B,135,'╱')+tx(16,143,'50Hz','sc')+kn(c+'shf','shf',x,176,WH,'scE',.5)+tx(54,168,'HF')+kn(c+'smg','smg',x,244,WH,'scE',.5)+tx(54,236,'MID')+kn(c+'slg','slg',x,312,WH,'scE',.5)+tx(55,304,'LF')}
  s+=ln('M5 360H28M50 360H60',1.4)+bt(c+'eq','eq',B,360,'EQ');
  [[1,390],[2,432],[3,498],[4,540]].forEach(([i,y])=>s+=kn(c+'a'+i,'a'+i,x,y,BL,'sc0')+tx(54,y-10,'AUX')+tx(54,y-2,i));
  s+=ln('M54 393V412M54 436V464H50')+bt(c+'pre','pre',B,464,'PRE')+ln('M5 565H58',1.4)+kn(c+(st?'bal':'pan'),st?'bal':'pan',x,590,YE,'scP',.5)+tx(53,580,st?'BAL':'PAN')
   +bt(c+'on','on',B-3,622,'ON','g')+bt(c+'pfl','pfl',B-3,644,'PFL')+ln('M36 653V660M25 660H48',1.2)+tx(14,662,'PEAK','pr')+`<circle id="K${n}" class="led" cx="53" cy="660" r="3"/>`
   +bt(c+'mix','mix',B-3,677,'MIX')+bt(c+'b12','b12',B-3,698,'1-2')+bt(c+'b34','b34',B-3,719,'3-4')+fd(c+'fader','fader',28,st?'#3f8fd0':'#e4dcc6');
  order.slice(from).forEach(k=>C[k].x+=X);o+=strip(X,64,s)}
 const LV=[15,12,9,6,4,2,0,-2,-4,-6,-9,-12,-15,-18,-21,-24],led=(id,x)=>LV.map((v,i)=>`<path d="M${x-6} ${24+i*11}h12" stroke="#c9c9c3" stroke-width=".9"/><circle id="${id}_${i}" class="led ${v>=9?'':v>=0?'o':'g'}" cx="${x}" cy="${24+i*11}" r="3.4"/>`).join('');
 for(let g=1;g<=4;g++){const c=`g${g}.`,X=1024+(g-1)*66,x=28,B=40,from=order.length;let s=ln('M65 0V1000',1)+led('G'+g,42)+LV.map((v,i)=>tx(28,26+i*11,v,'sc')).join('')+ln('M42 193V204H34')+'<circle cx="31" cy="204" r="3" fill="#050506"/>'+ln('M6 213H58',1.4);
  [[1,238,BK],[2,278,WH],[3,318,BK],[4,358,WH]].forEach(([i,y,col])=>s+=kn(c+'x'+i,'x'+i,x,y,col,'sc0')+tx(55,y-10,'GRP')+tx(55,y-2,i));
  s+=bt(c+'xafl','xafl',B-3,388,'AFL',1)+kn(c+'mtx','mtx',x,418,RED,'sc0')+tx(56,410,'MTX')+tx(56,418,g)+bt(c+'tb','tb',B-3,448,'TB')+ln('M6 463H58',1.4)
   +kn(c+'fa1','fa1',x,486,BL,'sc0')+tx(55,476,'AUX')+tx(55,484,1)+kn(c+'fa2','fa2',x,526,BL,'sc0')+tx(55,516,'AUX')+tx(55,524,2)+bt(c+'fpfl','fpfl',B-3,555,'PFL',1)+kn(c+'fbal','fbal',x,584,YE,'scP',.5)+tx(55,575,'BAL')+kn(c+'fx','fx',x,624,RED,'sc0')+tx(56,616,'FX')+tx(56,624,g)+bt(c+'fmix','fmix',B-3,653,'MIX')
   +ln('M6 666H58',1.4)+bt(c+'gmix','gmix',B-3,679,'MIX')+kn(c+'gpan','gpan',x,707,YE,'scP',.5)+tx(55,698,'GRP')+tx(55,706,'PAN')+bt(c+'gpfl','gpfl',B-3,736,'PFL',1)+fd(c+'gfader','gfader',28,'#c9271f');
  order.slice(from).forEach(k=>C[k].x+=X);o+=strip(X,66,s,1)}
 {const X=1288,B=84,from=order.length,x=86;let s=led('ML',30)+led('MR',88)+LV.map((v,i)=>tx(59,26+i*11,v,'sc')).join('')+tx(24,206,'LEFT')+tx(80,203,'RIGHT')+tx(80,210,'PFL/AFL')+ln('M6 213H106',1.4);
  const m=(id,i,f)=>{const k='m.'+id+(i||''),r=f(k,id);if(i)C[k].i=i;return r};
  [240,298,356,414].forEach((y,i)=>{s+=m('am',i+1,(k,d)=>kn(k,d,x-10,y,BL,'sc0'))+tx(36,y-2,'AUX')+tx(36,y+6,i+1)+m('aafl',i+1,(k,d)=>bt(k,d,B-8,y+29,'AFL',1))+ln(`M${x+11} ${y}H107V${y+29}H98`)});
  s+=ln('M6 463H106',1.4)+m('talk',0,(k,d)=>kn(k,d,x-10,488,RED,'sc0'))+tx(32,486,'TALKBACK')+tx(32,493,'GAIN')+'<circle cx="76" cy="524" r="7" fill="#050506" stroke="#55565a"/>'+ln('M97 488H107V572H88M85 524H107M88 551H107')
   +m('taux',0,(k,d)=>bt(k,d,76,551,'AUX'))+m('tmix',0,(k,d)=>bt(k,d,76,572,'MIX'))+'<text x="6" y="540" fill="#dfe7de" font-family="Georgia,serif" font-size="22">Delta</text><text x="9" y="559" fill="#dfe7de" font-family="Arial" font-weight="700" font-size="20" textLength="42" lengthAdjust="spacingAndGlyphs">SR</text>'
   +ln('M6 586H106',1.4)+m('rpfl',0,(k,d)=>bt(k,d,76,599,'PFL',1))+m('rl',0,(k,d)=>kn(k,d,76,629,RED,'sc0'))+tx(30,626,'REPLAY')+tx(30,633,'LEVEL')+ln('M66 599H12V618M12 638V658H28')+tx(42,660,'REPLAY','sc')+m('rp',0,(k,d)=>bt(k,d,76,658,''))+tx(44,676,'MIX','sc')+ln('M52 674H72')+'<circle id="Lphones" class="led" cx="76" cy="674" r="3.6"/>'+tx(95,673,'PFL','sc')+tx(95,679,'AFL','sc')
   +m('phones',0,(k,d)=>kn(k,d,76,702,RED,'sc0'))+tx(32,704,'PHONES')+tx(20,744,'LEFT')+tx(50,744,'RIGHT')+m('gm',0,(k,d)=>bt(k,d,84,741,'',1))+tx(87,757,'GROUP METERS','sc')+tx(87,763,'TO MATRIX','sc')
   +fd('m.ml','ml',20,YE,1)+fd('m.mr','mr',52,YE,1)+tx(90,922,'HEAD','sc')+tx(90,928,'PHONES','sc')+'<circle cx="90" cy="945" r="11" fill="#1a1a1c"/><circle cx="90" cy="945" r="7" fill="#b9b9b4"/><circle cx="90" cy="945" r="3.6" fill="#08080a"/>'+ln('M97 702H107V945H102');
  order.slice(from).forEach(k=>C[k].x+=X);o+=strip(X,112,s,1)}
 let tape='';const cut=[];CH.slice(1).forEach((c,i)=>{const x=i*64+32;c.l.forEach((t,j)=>tape+=tx(x,c.l.length>1?1024+j*14:1032,t,'hand'));cut.push((i+1)*64)});
 GR.slice(1).forEach((t,i)=>{const x=1024+i*66+33;tape+=tx(x-20,1022,'R','hand')+tx(x,1037,t.slice(2),'hand');cut.push(1024+(i+1)*66)});tape+=tx(1344,1031,'MASTER','hand');
 const side=(x)=>`<rect x="${x}" y="372" width="34" height="190" fill="#ece2c0"/>`+[390,432,498,540].map((y,i)=>tx(x+17,y+4,AX[i+1],'hand')).join('')+`<path d="M${x} 411h34M${x} 466h34M${x} 519h34" stroke="#8a8266" stroke-width=".7"/>`;
 $('desk').innerHTML=`<svg id="svg" viewBox="-52 -34 ${W+104} 1106" xmlns="${NS}"><defs>
 <linearGradient id="pan" x2="0" y2="1"><stop stop-color="#38393d"/><stop offset="1" stop-color="#2d2e31"/></linearGradient><linearGradient id="fr" x2="0" y2="1"><stop stop-color="#8b8d92"/><stop offset="1" stop-color="#64666b"/></linearGradient>
 <radialGradient id="skirt" cx=".65" cy=".3" r=".9"><stop stop-color="#7d7f84"/><stop offset=".6" stop-color="#4b4d51"/><stop offset="1" stop-color="#2e2f33"/></radialGradient><radialGradient id="gloss" cx=".68" cy=".25" r=".9"><stop stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient>
 <linearGradient id="fcap" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".35"/><stop offset=".4" stop-color="#000" stop-opacity=".1"/><stop offset=".5" stop-color="#000" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
 ${scale('sc0',[0,1,2,3,4,5,6,7,8,9,10])+scale('scE',[15,12,9,6,3,0,3,6,9,12,15])+scale('scP',['L5',4,3,2,1,0,1,2,3,4,'5R'])+scale('scG',[2,'',15,'',30,'',45,'',60,'',70])+scale('scS',[10,8,6,4,2,0,2,4,6,8,10])+scale('scM',['.5','','1.0','','2.2','','4.0','','7.5','','10'])+scale('scL',[45,'','70','','','','190','','330','','400'])}</defs>
 <rect x="-52" y="-34" width="${W+104}" height="1106" rx="10" fill="url(#fr)"/><rect x="-10" y="-9" width="${W+20}" height="1064" fill="#141416"/>${o}
 <rect x="-10" y="1008" width="${W+20}" height="38" fill="#ece2c0"/>${tape}<path d="${cut.map(x=>`M${x} 1010v34`).join('')}" stroke="#4b4636" stroke-width=".9"/>${side(-46)}${side(W+12)}
 <g id="marks"></g></svg>`}
draw();$('desk').insertAdjacentHTML('beforeend',rearSvg());
/* ---------- valeurs ---------- */
const zero=()=>({...Object.fromEntries(order.map(k=>[k,C[k].d])),...WIRE()});
function show(){const s=zero();for(let n=1;n<=16;n++){const c=`c${n}.`,h=CH[n];Object.assign(s,{[c+'on']:true,[c+'mix']:true,[c+'pre']:true,[c+'eq']:true,[c+'fader']:dbf([0,-9,-10,-14,-14,-5,-9,-9,-10,-10,-12,-17,-15,-13,-13,-15,-14][n])});
  if(h.t==='line'){s[c+'line']=true;s[c+'gain']=(-h.s+10)/30}if(h.t==='mic'){s[c+'gain']=(-h.s-2)/68;s[c+'hp']=true;if(h.ph)s[c+'v48']=true}if(n===16)s[c+'m10']=true;
  if(n<15)s[c+'pan']=[0,.5,.5,.5,.6,.5,.5,.35,.65,.25,.75,.3,.7,.2,.8][n]}
 [1,2,3,4].forEach(i=>{s['m.am'+i]=.75;s[`g${i}.gfader`]=dbf(-5);s[`g${i}.gmix`]=true});['c1.a1','c5.a1','c6.a1','c1.a4','c2.a2','c3.a2','c9.a3','c10.a3','c5.a4'].forEach(k=>s[k]=.6);
 s['m.ml']=s['m.mr']=dbf(-3,1);s['m.phones']=.5;return s}
function fmt(k){const c=C[k],v=S[k],n=x=>(x>0?'+':x<0?'−':'')+Math.abs(x).toFixed(Math.abs(x)<10&&x%1?1:0).replace('.',',');
 if(c.t==='bt')return v?'Enfoncé':'Relâché';if(c.t==='fd'){const d=fdb(v,c.m);return d<-70?'Fermé':n(Math.round(d*2)/2)+' dB'}
 if(c.sc==='scE')return n(Math.round((v-.5)*60)/2)+' dB';if(c.sc==='scP'){const p=Math.round((v-.5)*10);return p?(p<0?'Gauche ':'Droite ')+Math.abs(p):'Au centre'}
 if(c.sc==='scG')return n(Math.round(gainDb(S,+k.slice(1).split('.')[0])))+' dB';if(c.sc==='scS')return n(Math.round((v-.5)*20))+' dB';if(c.sc==='scM')return(.5*Math.pow(20,v)).toFixed(1).replace('.',',')+' kHz';if(c.sc==='scL')return Math.round(45*Math.pow(400/45,v))+' Hz';return(v*10).toFixed(1).replace('.',',')+' sur 10'}
let side='top',listen='room',mode='jouer',sel=null,hov=null,on=false,hist=[],ex=null,pan=null,quiz=null,done=[],busy=false;
try{done=JSON.parse(localStorage.getItem('dsr-done'))||[]}catch{}
function paint(k){const c=C[k],e=$(k),v=S[k];if(c.t==='bt'){e.classList.toggle('on',v);e.setAttribute('aria-pressed',v)}else{(c.t==='kn'?e.querySelector('.rot'):e.querySelector('.cp')).setAttribute('transform',c.t==='kn'?`rotate(${(v*310-155).toFixed(1)})`:`translate(0 ${(F1-v*(F1-F0)).toFixed(1)})`);e.setAttribute('aria-valuenow',Math.round(v*100));e.setAttribute('aria-valuetext',fmt(k))}
 const l=$('L'+k);if(l&&k!=='m.phones')l.classList.toggle('on',on&&v)}
function paintAll(){order.forEach(paint);cables()}
const push=()=>{hist.push(JSON.stringify(S));if(hist.length>60)hist.shift();$('un').disabled=false};
function set(k,v){if(C[k].t!=='bt')v=Math.max(0,Math.min(1,v));if(S[k]===v)return;S[k]=v;paint(k);if(k===(hov||sel))info();dirty=true}
let dirty=true;const load=s=>{push();S=s;paintAll();dirty=true;info()};
/* ---------- panneau ---------- */
const chan=k=>k&&k[0]==='c'?+k.slice(1).split('.')[0]:0;
function path(n){const c=`c${n}.`,s=S,p=s[c+(n>14?'bal':'pan')],g=[1,2,3,4].filter(i=>s[c+(i<3?'b12':'b34')]&&(i%2?p<.97:p>.03)&&s[`g${i}.gmix`]&&fdb(s[`g${i}.gfader`])>-35);
 const k=n>14?['L','R','riaa']:['mic','line'],any=k.map(q=>isSrc(occ(s,'@'+c+q))).find(Boolean),d=heard(s,n);
 return[['Câble',!!any],[any?.ph?'Prise et 48V':n>14?'RIAA':'LINE',!!d],['GAIN',!!any&&any.s+gainDb(s,n)>-18],['ON',s[c+'on']],['Fader',fdb(s[c+'fader'])>-35],['MIX',s[c+'mix']||g.length>0],['Master',Math.max(fdb(s['m.ml'],1),fdb(s['m.mr'],1))>-35],['Enceintes',spkOn(s)]]}
function info(){if(side==='rear')return rinfo();const k=hov||sel,e=$('info');if(!k||quiz){e.hidden=true;return}e.hidden=false;const c=C[k],[nm,w,h,p]=I[c.id],[f,iw,ih,x,y]=p,z=112/(iw*({b1:.24,b2:.24,met:.2,m2:.3,m3:.3,gf:.16}[f]||.34)),n=chan(k);
 const st=n&&mode!=='panne'?path(n):null,bad=st?st.findIndex(q=>!q[1]):-1;
 const html=`<div class="top"><div class="pic" role="img" aria-label="Le vrai bouton sur ta photo" style="background-image:url(img/${f}.jpg);background-size:${iw*z}px ${ih*z}px;background-position:${56-x/100*iw*z}px ${56-y/100*ih*z}px"></div><div><h3>${name(k)}</h3>${n?`<div class="soft">${CH[n].n}</div>`:k[0]==='g'&&/^g/.test(c.id)?`<div class="soft">${GR[k[1]]}</div>`:c.i?`<div class="soft">Retour ${AX[c.i]}</div>`:''}<div class="val">${fmt(k)}</div></div></div><p><strong>${w}</strong></p><p>${h}</p>`+(st?`<ul class="path" aria-label="Trajet du son de la voie ${n}">${st.map((q,i)=>`<li class="${q[1]?'y':i===bad?'n':''}">${q[0]}</li>`).join('')}</ul><p class="${bad<0?'good':'bad'}">${bad<0?`La voie ${n} arrive au public.`:`Le son s’arrête à : ${st[bad][0]}.`}</p>`:'');
 if(info.h!==html){info.h=html;e.innerHTML=html}}
const T=[['jouer','Jouer'],['ex','Exercices'],['panne','Pannes'],['quiz','Trouve le bouton']];
$('tabs').innerHTML=T.map(t=>`<button id="t-${t[0]}">${t[1]}</button>`).join('');
const near=(k,d,e=4)=>Math.abs(fdb(S[k],C[k].m)-d)<=e,lev=(n,e=5)=>plugged(S,n)&&Math.abs(level(S,n))<=e;
const mUp=()=>near('m.ml',0,5)&&near('m.mr',0,5);
const EX=[
{n:'Mon premier son',d:'Le micro SM58 de la voie 7',s:zero,t:[
 ['Enfonce PFL sur la voie 7.',['c7.pfl'],()=>S['c7.pfl']],
 ['Écoute au casque : touche « Casque » en haut.',['#ls'],()=>listen==='phones'],
 ['Monte PHONES vers 5.',['m.phones'],()=>S['m.phones']>=.35&&S['m.phones']<=.7],
 ['Monte GAIN jusqu’à 0 sur le vumètre de droite.',['c7.gain'],()=>lev(7)],
 ['Relâche PFL.',['c7.pfl'],()=>!S['c7.pfl']],
 ['Enfonce ON. La lumière verte s’allume.',['c7.on'],()=>S['c7.on']],
 ['Enfonce MIX.',['c7.mix'],()=>S['c7.mix']],
 ['Monte les deux faders jaunes en haut.',['m.ml','m.mr'],mUp],
 ['Écoute la salle : touche « Salle » en haut.',['#ls'],()=>listen==='room'],
 ['Monte doucement le fader 7 vers 0.',['c7.fader'],()=>near('c7.fader',0,6)]],e:'Le public entend le chanteur. C’est le geste de base pour toutes les voies.'},
{n:'Un clavier',d:'Voie 1, branché en jack',s:()=>({...zero(),'m.ml':1,'m.mr':1}),t:[
 ['Enfonce LINE : le clavier est branché en jack.',['c1.line'],()=>S['c1.line']],
 ['Enfonce PFL pour voir son niveau à droite.',['c1.pfl'],()=>S['c1.pfl']],
 ['Règle GAIN pour être autour de 0.',['c1.gain'],()=>lev(1)],
 ['Relâche PFL.',['c1.pfl'],()=>!S['c1.pfl']],
 ['Enfonce ON, puis MIX.',['c1.on','c1.mix'],()=>S['c1.on']&&S['c1.mix']],
 ['Monte le fader 1 vers 0.',['c1.fader'],()=>near('c1.fader',0,6)]],e:'LINE est la seule différence avec un micro.'},
{n:'Un micro AKG',d:'Voie 9, il a besoin du +48V',s:()=>({...zero(),'m.ml':1,'m.mr':1,'c9.gain':(38-2)/68,'c9.mix':true}),t:[
 ['Vérifie que le fader 9 est en bas, puis enfonce +48V.',['c9.v48'],()=>S['c9.v48']],
 ['Enfonce le filtre 100 Hz.',['c9.hp'],()=>S['c9.hp']],
 ['Enfonce ON.',['c9.on'],()=>S['c9.on']],
 ['Monte le fader 9 vers 0.',['c9.fader'],()=>near('c9.fader',0,6)]],e:'Sans +48V, un AKG reste muet. Pense-y pour les voies 9 à 12.'},
{n:'Un retour pour le chanteur',d:'Il veut s’entendre sur scène',s:()=>({...show(),'c5.pre':false,'c5.a1':0,'m.am1':0,'c1.a1':0,'c6.a1':0}),t:[
 ['Enfonce PRE sur la voie 5.',['c5.pre'],()=>S['c5.pre']],
 ['Monte AUX 1 de la voie 5 vers 7.',['c5.a1'],()=>S['c5.a1']>.55&&S['c5.a1']<.85],
 ['Monte AUX 1 général, à droite, vers 7.',['m.am1'],()=>S['m.am1']>.55&&S['m.am1']<.85],
 ['Écoute son retour : touche « Géné » en haut.',['#ls'],()=>listen==='x1'],
 ['Descends le fader 5 tout en bas.',['c5.fader'],()=>fdb(S['c5.fader'])<-50]],e:'Tu entends encore le chanteur dans son retour, alors que le public ne l’entend plus. C’est ça, PRE.'},
{n:'Baisser deux voix d’un seul doigt',d:'Les groupes, faders rouges',s:()=>({...show(),'g2.gfader':0}),t:[
 ['Relâche MIX sur les voies 7 et 8.',['c7.mix','c8.mix'],()=>!S['c7.mix']&&!S['c8.mix']],
 ['Enfonce 1-2 sur les voies 7 et 8.',['c7.b12','c8.b12'],()=>S['c7.b12']&&S['c8.b12']],
 ['Tourne leurs PAN à fond à droite : groupe 2.',['c7.pan','c8.pan'],()=>S['c7.pan']>.93&&S['c8.pan']>.93],
 ['Monte le fader rouge « R Chant » vers 0.',['g2.gfader'],()=>near('g2.gfader',0,6)],
 ['Descends-le tout en bas.',['g2.gfader'],()=>fdb(S['g2.gfader'])<-50]],e:'Les deux voix ont baissé ensemble, sans toucher à leurs faders.'},
{n:'La musique d’attente',d:'Avant le spectacle',s:()=>({...zero(),'m.ml':1,'m.mr':1}),t:[
 ['Enfonce REPLAY.',['m.rp'],()=>S['m.rp']],
 ['Monte REPLAY LEVEL vers 6.',['m.rl'],()=>S['m.rl']>.45&&S['m.rl']<.8],
 ['Descends les faders jaunes : la musique continue.',['m.ml','m.mr'],()=>fdb(S['m.ml'],1)<-50],
 ['Baisse REPLAY LEVEL à 0 pour l’arrêter en douceur.',['m.rl'],()=>S['m.rl']<.04]],e:'Cette musique ne passe pas par les faders jaunes.'},
{n:'Ça siffle !',d:'Arrêter un larsen',s:()=>({...show(),'c8.fader':1,'c8.gain':(45+2)/68}),t:[
 ['Baisse vite le fader 8.',['c8.fader'],()=>fdb(S['c8.fader'])<-3&&Snd.howl[8]<.1]],e:'Réflexe : baisse ce que tu viens de monter. Ensuite, éloigne le micro de l’enceinte.'}];
EX.push(
{n:'Brancher un micro',d:'À l’arrière, puis à l’avant',s:()=>({...show(),'w.d7':'','c7.fader':0}),t:[
 ['Passe derrière la table : touche « Arrière » en haut.',['#rear'],()=>side==='rear'],
 ['Attrape la fiche du SM58 jardin et pose-la sur MIC I/P, voie 7.',['d7','@c7.mic'],()=>S['w.d7']==='@c7.mic'],
 ['Reviens devant : touche « Dessus ».',['#top'],()=>side==='top'],
 ['Monte doucement le fader 7 vers −5.',['c7.fader'],()=>near('c7.fader',-5,6)]],e:'Fader en bas avant de brancher : ça évite un gros « ploc » dans les enceintes.'},
{n:'Brancher les enceintes',d:'Les deux sorties du public',s:()=>({...show(),'w.spL':'','w.spR':'','m.ml':0,'m.mr':0}),t:[
 ['Passe derrière la table : touche « Arrière » en haut.',['#rear'],()=>side==='rear'],
 ['Branche l’enceinte gauche sur MIX LEFT.',['spL','@m.ml'],()=>S['w.spL']==='@m.ml'],
 ['Branche l’enceinte droite sur MIX RIGHT.',['spR','@m.mr'],()=>S['w.spR']==='@m.mr'],
 ['Reviens devant : touche « Dessus ».',['#top'],()=>side==='top'],
 ['Monte les deux faders jaunes.',['m.ml','m.mr'],mUp]],e:'Vu de derrière, MIX RIGHT est à gauche. Lis toujours l’étiquette.'},
{n:'Brancher un retour',d:'L’enceinte des musiciens',s:()=>({...show(),'w.r1':'','m.am1':0}),t:[
 ['Passe derrière la table : touche « Arrière » en haut.',['#rear'],()=>side==='rear'],
 ['Branche le retour Géné sur AUX 1.',['r1','@m.a1'],()=>S['w.r1']==='@m.a1'],
 ['Reviens devant : touche « Dessus ».',['#top'],()=>side==='top'],
 ['Monte AUX 1 général, à droite, vers 7.',['m.am1'],()=>S['m.am1']>.55&&S['m.am1']<.85],
 ['Écoute-le : touche « Géné » en haut.',['#ls'],()=>listen==='x1']],e:'AUX 1 à l’arrière correspond à AUX 1 sur le dessus.'});
const FL=[['on','ON était relâché.',c=>({[c+'on']:false})],['mix','MIX était relâché.',c=>({[c+'mix']:false})],['fader','Le fader était en bas.',c=>({[c+'fader']:0})],['gain','GAIN était au minimum.',c=>({[c+'gain']:0})],
 ['line','LINE était du mauvais côté.',(c,n)=>({[c+'line']:CH[n].t!=='line'})],['v48','+48V était relâché.',c=>({[c+'v48']:false}),9,12],['m','Les faders jaunes étaient en bas.',()=>({'m.ml':0,'m.mr':0})],['w','Le câble était débranché, à l’arrière.',(c,n)=>({['w.d'+n]:''})]];
function newPan(){let f,n;do{f=FL[Math.random()*FL.length|0];n=1+(Math.random()*14|0)}while((f[3]&&(n<f[3]||n>f[4]))||(pan&&pan.f===f));const w=pan?.won||0;pan={f,n,won:w,ok:false,hint:0};load({...show(),...f[2](`c${n}.`,n)});sel=null;info();task()}
const QK=['gain','v48','line','hp','hf','mg','lg','eq','a1','a2','pre','a3','a4','pan','on','pfl','mix','b12','fader'],QM=['m.phones','m.rl','m.rp','m.am1','m.am3','m.aafl2','m.talk','m.ml','g2.gfader','g3.gmix','g1.fx','g4.mtx','c15.bal','c16.m10','c15.fader'];
function newQ(){const s=quiz?.s||0,t=quiz?.t||0;let k;do k=Math.random()<.25?QR[Math.random()*QR.length|0]:Math.random()<.3?QM[Math.random()*QM.length|0]:`c${1+(Math.random()*14|0)}.${QK[Math.random()*QK.length|0]}`;while(k===quiz?.k);quiz={k,s,t,miss:0,ok:false,msg:''};const sd=k[0]==='@'?'rear':'top';if(sd!==side)setSide(sd);info();task()}
const QR=[...Array.from({length:14},(_,i)=>`@c${i+1}.mic`),'@c1.line','@c4.line','@c8.ins','@c16.L','@c15.R','@m.a1','@m.a2','@m.a3','@m.a4','@m.ml','@m.mr','@m.play','@m.pow','@g1.fl','@g2.mtx'];
const qn=k=>{if(k[0]==='@')return'la prise '+rname(k);const n=chan(k);return k==='m.ml'?'Un fader jaune (master)':k==='g2.gfader'?'Le fader rouge « R Chant »':n?`${I[C[k].id][0].split(',')[0]} de la voie ${n}, ${CH[n].n}`:name(k)};
function task(){T.forEach(t=>$('t-'+t[0]).setAttribute('aria-pressed',mode===t[0]));let h='';
 if(mode==='jouer'&&side==='rear')h=`<h2>L’arrière de la table</h2><p><strong style="color:var(--in)">Bleu</strong> : le son entre. <strong style="color:var(--out)">Orange</strong> : le son sort.</p><p>Attrape une fiche et pose-la sur une prise. De ce côté, tout est inversé : la voie 1 est à droite.</p><div class="row"><button data-a="wall">Tout rebrancher</button><button data-a="wno">Tout débrancher</button></div>`+kitPanel();
 else if(mode==='jouer')h=`<h2>${on?'La table est à toi':'Voici ta table, en entier'}</h2>${on?'<p>Glisse un potard ou un fader vers le haut ou le bas. Clique sur un bouton pour l’enfoncer.</p>':'<p>Les musiciens sont prêts. Allume la table et bouge tout ce que tu veux.</p><div class="row"><button class="go" data-a="pw">Allumer la table</button></div>'}<div class="row"><button data-a="show">Réglage spectacle</button><button data-a="zero">Tout à zéro</button></div>`;
 if(mode==='ex'&&!ex)h=`<h2>Choisis un exercice</h2><div class="list">${EX.map((e,i)=>`<button data-x="${i}"><span>${e.n}<br><span class="soft" style="font-weight:400">${e.d}</span></span>${done.includes(i)?'<small>Fait</small>':''}</button>`).join('')}</div>`;
 if(mode==='ex'&&ex){const E=EX[ex.i],fin=ex.p>=E.t.length;h=`<h2>${E.n}</h2>${fin?'':`<p class="soft">Étape ${ex.p+1} sur ${E.t.length}</p>`}<ol>${E.t.map((t,i)=>i<ex.p-1||i>ex.p+1||fin?'':`<li class="${i<ex.p?'ok':i===ex.p?'now':''}">${t[0]}</li>`).join('')}</ol>${fin?`<p class="good">Réussi ! ${E.e}</p>`:''}<div class="row">${fin&&ex.i<EX.length-1?`<button class="go" data-x="${ex.i+1}">Suivant</button>`:''}<button data-x="${ex.i}">Recommencer</button><button data-a="list">Tous les exercices</button></div>`}
 if(mode==='panne'&&pan)h=pan.ok?`<h2>Réparé !</h2><p class="good">${pan.f[1]}</p><p>Pannes réparées : ${pan.won}</p><div class="row"><button class="go" data-a="np">Autre panne</button></div>`:`<h2>${pan.f[0]==='m'?'Plus aucun son dans la salle !':`On n’entend plus la voie ${pan.n}`}</h2><p>${pan.f[0]==='m'?'':`<strong>${CH[pan.n].n}.</strong> `}Suis le son de haut en bas et trouve ce qui bloque.</p>${pan.hint?`<p class="soft">Regarde dans cet ordre : câble à l’arrière, +48V ou LINE, GAIN, ON, MIX, fader, puis faders jaunes.</p>`:''}<div class="row"><button data-a="hint">${pan.hint?'Montre-moi':'Un indice'}</button><button data-a="np">Autre panne</button></div>`;
 if(mode==='quiz'&&quiz)h=`<h2>Clique sur : ${qn(quiz.k)}</h2>${quiz.msg}<p>Trouvés du premier coup : ${quiz.s} sur ${quiz.t}</p><div class="row">${quiz.ok?'<button class="go" data-a="nq">Suivant</button>':'<button data-a="sq">Montre-moi</button>'}</div>`;
 $('task').innerHTML=h;document.querySelector('aside').scrollTop=0;aim()}
let aims='';function aim(){let a=[];if(ex&&mode==='ex'&&ex.p<EX[ex.i].t.length)a=EX[ex.i].t[ex.p][1];if(mode==='panne'&&pan&&!pan.ok&&pan.hint>1)a=pan.f[0]==='m'?['m.ml','m.mr']:pan.f[0]==='w'?['d'+pan.n,DEV['d'+pan.n].def]:[`c${pan.n}.${pan.f[0]}`];if(mode==='quiz'&&quiz&&(quiz.ok||quiz.miss>1))a=[quiz.k];
 $('ls').classList.toggle('ring',a[0]==='#ls');const isR=k=>k[0]==='@'||!!DEV[k],need=a[0]==='#rear'?'rear':a[0]==='#top'?'top':!a.length||a[0]==='#ls'?side:isR(a[0])?'rear':'top';$('vw').classList.toggle('ring',need!==side);raim(side==='rear'?a.filter(isR):[]);const ks=side==='rear'?[]:a.filter(k=>C[k]),box=k=>{const c=C[k];return c.t==='fd'?[c.x-17,F0-26,34,F1-F0+52]:c.t==='bt'?[c.x-14,c.y-12,28,23]:[c.x-22,c.y-22,44,44]};
 const m=ks.map(k=>{const b=box(k);return`<rect class="aim" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="${C[k].t==='kn'?22:6}"/>`}).join('');
 const s=sel&&!quiz?(()=>{const b=box(sel);return`<rect class="sel" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="${C[sel].t==='kn'?22:6}"/>`})():'';$('marks').innerHTML=s+m;
 const id=side+mode+(quiz?quiz.k:'')+a.join();if(id!==aims){aims=id;if(ks.length)see(ks[0])}}
function see(k){const v=$('view'),r=(k.nodeType?k:$(k)).getBoundingClientRect(),q=v.getBoundingClientRect();if(r.top<q.top+10||r.bottom>q.bottom-60||r.left<q.left+10||r.right>q.right-10)v.scrollBy({left:r.left+r.width/2-q.left-q.width/2,top:r.top+r.height/2-q.top-q.height/2,behavior:calm?'auto':'smooth'})}
function go(m){mode=m;ex=null;quiz=null;pan=m==='panne'?pan:null;if(m==='panne')newPan();else if(m==='quiz')newQ();task();info();sheet(m==='ex')}
function startEx(i){mode='ex';if(side==='rear')setSide('top');ex={i,p:0};quiz=null;sel=null;if(i===3||i>3)setListen('room');Snd.howl.fill(0);load(EX[i].s());task();sheet(false);if(!on)power()}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)go(b.id.slice(2))};
$('task').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x)return startEx(+b.dataset.x);const a=b.dataset.a;
 if(a==='pw')power();if(a==='show')load(show());if(a==='zero')load(zero());if(a==='wall')load({...S,...WIRE()});if(a==='wno')load({...S,...Object.fromEntries(Object.keys(DEV).filter(d=>d!=='alim').map(d=>['w.'+d,'']))});if(a==='list'){ex=null;task()}if(a==='np')newPan();if(a==='hint'){pan.hint++;task()}if(a==='nq')newQ();if(a==='sq'){quiz.miss=2;quiz.msg='<p>Il est entouré en jaune.</p>';task()}};
function check(){if(ex&&mode==='ex'){const t=EX[ex.i].t;let m=false;while(ex.p<t.length&&t[ex.p][2]()){ex.p++;m=true;if(ex.p===t.length&&!done.includes(ex.i)){done.push(ex.i);try{localStorage.setItem('dsr-done',JSON.stringify(done))}catch{}}}if(m)task()}
 if(mode==='panne'&&pan&&!pan.ok&&path(pan.n).every(q=>q[1])){pan.ok=true;pan.won++;task()}}
/* ---------- écoute et courant ---------- */
const LS=[['room','Salle'],['phones','Casque'],['x1','Géné'],['x2','Clav'],['x3','Guit'],['x4','Chant']];
$('ls').insertAdjacentHTML('beforeend',LS.map(l=>`${l[0]==='x1'?'<span>Retours</span>':''}<button id="l-${l[0]}">${l[1]}</button>`).join(''));
function setListen(l){listen=l;LS.forEach(x=>$('l-'+x[0]).setAttribute('aria-pressed',x[0]===l));const q=$('lsel');if(q&&q.value!==l)q.value=l;dirty=true}
$('lsel').innerHTML=LS.map(l=>`<option value="${l[0]}">${l[0][0]==='x'?'Retour '+l[1]:l[1]}</option>`).join('');$('lsel').onchange=e=>{setListen(e.target.value);check()};
$('ls').onclick=e=>{const b=e.target.closest('button');if(b){setListen(b.id.slice(2));check()}};
async function power(){if(busy)return;if(!on&&S['w.alim']!=='@m.pow'){if(side!=='rear')setSide('rear');rmsg='<p class="bad">La table n’a pas de courant. Branche le bloc d’alimentation.</p>';rsel='@m.pow';rinfo();return}const s=$('pw').lastChild;if(on){on=false;Snd.stop();s.textContent='Allumer';$('pw').setAttribute('aria-pressed',false);meters();paintAll();task();return}
 busy=true;try{await Snd.start(p=>s.textContent=`Les musiciens s’installent, ${Math.round(p*100)} %`);on=true;s.textContent='Éteindre';$('pw').setAttribute('aria-pressed',true);dirty=true;paintAll()}catch(e){s.textContent='Le son ne marche pas ici';console.error(e)}busy=false;task()}
$('pw').onclick=power;document.addEventListener('visibilitychange',()=>{if(Snd.A)document.hidden?Snd.A.suspend():Snd.A.resume()});
const LV=[15,12,9,6,4,2,0,-2,-4,-6,-9,-12,-15,-18,-21,-24],mem={},lit={};
function bar(id,v){mem[id]=on?Math.max(v,(mem[id]??-60)-1.6):-120;LV.forEach((l,i)=>{const o=mem[id]>=l-.5,k=id+'_'+i;if(lit[k]!==o){lit[k]=o;$(k).classList.toggle('on',o)}})}
const lamp=(id,o)=>{if(lit[id]!==o){lit[id]=o;$(id).classList.toggle('on',o)}};
const hb=document.createElement('div');hb.id='howl';hb.hidden=true;hb.setAttribute('role','alert');document.querySelector('main').append(hb);
function meters(){const ap=anyPfl(S);for(let g=1;g<=4;g++)bar('G'+g,on?Snd.rms(S['m.gm']?'t'+g:`g${g}.`)[0]:-120);bar('ML',on&&!ap?Snd.rms('L')[0]:-120);bar('MR',on?Snd.rms(ap?'pfl':'R')[0]:-120);
 for(let n=1;n<=16;n++)lamp('K'+n,on&&(S[`c${n}.pfl`]||Snd.rms(`c${n}.`)[1]>.72));lamp('Lphones',on&&ap)}
let last=0;function tick(t){requestAnimationFrame(tick);if(t-last<40)return;last=t;paintPeek();let h=0;if(on&&S['w.alim']!=='@m.pow')power();if(on){h=Snd.larsen(S);Snd.apply(S,listen);meters()}
 if(hb.hidden===!!h){hb.hidden=!h;if(h)hb.textContent=`Ça siffle sur la voie ${h}, ${CH[h].n}. Baisse son fader, son GAIN ou son AUX.`}
 if(!drag&&(dirty||ex)){dirty=false;check()}}
/* ---------- gestes ---------- */
let drag=null,last2=[0,''];const view=$('view'),svg=$('svg');
const key=e=>e.target.closest?.('[data-k]')?.dataset.k;
view.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('#lp'))return;if(side==='rear'&&rdown(e))return;const k=key(e);
 if(!k){if(e.pointerType==='mouse'&&e.target.closest('#desk,#view')&&e.offsetX<view.clientWidth+view.scrollWidth){drag={p:1,x:e.clientX,y:e.clientY,l:view.scrollLeft,t:view.scrollTop};view.classList.add('pan');view.setPointerCapture(e.pointerId)}return}
 if(mode==='quiz'){drag={q:k,x:e.clientX,y:e.clientY};return}
 sel=k;hov=null;const c=C[k];if(c.t==='bt'){drag={b:k,x:e.clientX,y:e.clientY}}else{e.preventDefault();$(k).focus({preventScroll:true});const now=performance.now();if(last2[1]===k&&now-last2[0]<320&&c.t==='kn'){push();set(k,c.d);last2=[0,''];info();aim();return}last2=[now,k];push();drag={k,y:e.clientY,v:S[k],o:k==='m.ml'?'m.mr':k==='m.mr'?'m.ml':0};if(drag.o)drag.w=S[drag.o];$(k).setPointerCapture(e.pointerId)}info();aim()});
view.addEventListener('pointermove',e=>{if(side==='rear'&&rmove(e))return;if(!drag){if(e.pointerType==='mouse'&&!quiz){const k=key(e)||null;if(k!==hov){hov=k;info()}}return}
 if(drag.p){view.scrollLeft=drag.l-e.clientX+drag.x;view.scrollTop=drag.t-e.clientY+drag.y;return}if(!drag.k)return;
 const z=svg.getBoundingClientRect().width/(W+104),d=(drag.y-e.clientY)/(C[drag.k].t==='fd'?(F1-F0)*z:170);let v=drag.v+d;if(C[drag.k].d===.5&&Math.abs(v-.5)<.025)v=.5;set(drag.k,v);if(drag.o&&!e.shiftKey)set(drag.o,drag.w+d)});
const press=k=>{if(mode==='quiz'){if(!quiz||quiz.ok)return;const good=k===quiz.k||(quiz.k==='m.ml'&&k==='m.mr');if(good){quiz.ok=true;quiz.t++;if(!quiz.miss)quiz.s++;quiz.msg=`<p class="good">Oui, c’est lui.</p><p>${I[(C[k]||SOCK[k]).id][1]}</p>`}else{quiz.miss++;quiz.msg=`<p class="bad">Non, ça c’est ${qn(k)}.</p>${quiz.miss>1?'<p>Le bon est entouré en jaune.</p>':''}`}task();return}
 push();set(k,!S[k])};
function up(e){if(side==='rear'&&rup(e))return;if(!drag)return;const d=drag;drag=null;view.classList.remove('pan');dirty=true;if(e.type==='pointercancel')return;const k=d.b||d.q;if(k&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<12)press(k)}
view.addEventListener('pointerup',up);view.addEventListener('pointercancel',up);view.addEventListener('pointerleave',()=>{if(!drag&&hov){hov=null;info()}});
view.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();zoom(e.deltaY<0?1.15:1/1.15,e);return}const k=key(e);if(k&&k===sel&&C[k].t!=='bt'&&mode!=='quiz'){e.preventDefault();if(!wheel.t)push();clearTimeout(wheel.t);wheel.t=setTimeout(()=>wheel.t=0,500);const d=e.deltaY<0?.02:-.02;set(k,S[k]+d);if(/m\.m[lr]/.test(k)&&!e.shiftKey)set(k==='m.ml'?'m.mr':'m.ml',S[k])}},{passive:false});const wheel={t:0};
view.addEventListener('focusin',e=>{const k=key(e);if(k&&!drag&&mode!=='quiz'&&e.target.matches(':focus-visible')){sel=k;hov=null;info();aim()}});
view.addEventListener('keydown',e=>{if(side==='rear'&&(e.key==='Enter'||e.key===' ')){const t=rhit(e.target);if(t){e.preventDefault();rclick(t)}return}const k=key(e);if(!k)return;const c=C[k];if(c.t==='bt'||mode==='quiz'){if(e.key==='Enter'||e.key===' '){e.preventDefault();press(k)}return}
 const d={ArrowUp:.02,ArrowRight:.02,ArrowDown:-.02,ArrowLeft:-.02,PageUp:.1,PageDown:-.1}[e.key];let v=d?S[k]+d:e.key==='Home'?0:e.key==='End'?1:null;if(v===null)return;e.preventDefault();if(!e.repeat)push();set(k,v);if(/m\.m[lr]/.test(k)&&!e.shiftKey)set(k==='m.ml'?'m.mr':'m.ml',v)});
const undo=()=>{if(!hist.length)return;S=JSON.parse(hist.pop());$('un').disabled=!hist.length;paintAll();dirty=true;info()};$('un').onclick=undo;
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='z'){e.preventDefault();undo()}});
/* ---------- arrière : câbles ---------- */
let hand=null,rd=null,ptr=[0,0];
const rname=k=>{const s=SOCK[k],b=I[s.id][0];return s.n?`${b}, voie ${s.n}`:s.g?`${b}, groupe ${s.g}`:s.i?`${b} ${s.i}, ${AX[s.i]}`:b},TY={jack:'jack',xlr:'XLR',pow:'d’alimentation'};
function cab(d,x,y,live){const c=d.io==='src'?'#2d7fd6':d.io==='dst'?'#e07a1f':'#c9a91a',X=d.x,Y=d.y,far=Math.abs(X-x)<20?24:0,dx=(d.k.at(-1)==='R'?-1:1)*far,ty=d.ty;
 const p=ty==='jack'?`<circle r="11" fill="#1a1a1c"/><circle r="11" fill="none" stroke="${c}" stroke-width="3"/><circle r="4" fill="#b9b9b4"/>`:`<circle r="${ty==='pow'?15:17}" fill="#55575c"/><circle r="${ty==='pow'?15:17}" fill="none" stroke="${c}" stroke-width="3"/><circle r="6" fill="#1a1a1c"/>`;
 const at=S['w.'+d.k],s=SOCK[at],ln=s?.ty==='jack'&&!live?(d.k.at(-1)==='R'?-1:1)*(s.id==='raux'?21+s.i*4:27):0;
 const pa=ln?`M${x} ${y}C${x+ln} ${y} ${x+ln} ${y+12} ${x+ln} ${y+34}V336C${x+ln} 430 ${X} ${Y-110} ${X} ${Y}V${Y+30}`:`M${x} ${y}C${x+dx} ${y+60} ${X+dx} ${Y-90} ${X} ${Y}V${Y+30}`;
 return`<g ${live?'pointer-events="none"':''}><path d="${pa}" fill="none" stroke="#0005" stroke-width="7" pointer-events="none"/><path d="${pa}" fill="none" stroke="${c}" stroke-width="4" pointer-events="none"/><g class="pl" data-d="${d.k}" ${at?`data-at="${at}"`:''} tabindex="0" role="button" aria-label="Fiche ${d.n}" transform="translate(${x} ${y})"><circle r="19" fill="transparent"/>${p}</g></g>`}
function cables(){const o=[],h=[];for(const d of Object.values(DEV)){const s=SOCK[S['w.'+d.k]];if(d.k===hand)h.push(cab(d,...ptr,1));else o.push(s?cab(d,s.x,s.y):cab(d,d.x,d.y-22))}$('cables').innerHTML=o.concat(h).join('')}
function raim(a){const m=a.map(k=>{const d=DEV[k],s=d?SOCK[S['w.'+k]]||{x:d.x,y:d.y-22}:SOCK[k];return`<circle class="aim" cx="${s.x}" cy="${s.y}" r="27"/>`}).join('');$('rmarks').innerHTML=m;if(a.length&&raim.k!==a.join()){const k=a[0];requestAnimationFrame(()=>{const e=DEV[k]?document.querySelector(`.pl[data-d="${k}"]`):$(k);if(e&&side==='rear')see(e)})}raim.k=a.join()}
let rsel=null,rmsg='',rhov=null;
function rinfo(){const e=$('info');if(quiz){e.hidden=true;return}const k=rhov||rsel;e.hidden=!k&&!rmsg;let h=rhov&&rhov!==rsel&&!hand?'':rmsg;if(k){const s=SOCK[k],[b,w,t,[f,iw,ih,x,y]]=I[s.id],z=112/(iw*(f==='r1'?.2:.34)),d=occ(S,k);h+=`<div class="top"><div class="pic" role="img" aria-label="La vraie prise sur ta photo" style="background-image:url(img/${f}.jpg);background-size:${iw*z}px ${ih*z}px;background-position:${56-x/100*iw*z}px ${56-y/100*ih*z}px"></div><div><h3>${rname(k)}</h3><div class="soft">${{in:'Entrée : le son entre',out:'Sortie : le son sort',ins:'Entrée et sortie',pow:'Courant'}[s.io]}</div><div class="val">${d?d.n:'Rien de branché'}</div></div></div><p><strong>${w}</strong></p><p>${t}</p>`}
 if(rinfo.h!==h){rinfo.h=h;info.h=null;e.innerHTML=h}}
const rhit=t=>{const p=t.closest?.('[data-d]'),j=t.closest?.('[data-j]');return p?{d:p.dataset.d,at:p.dataset.at}:j?{j:j.dataset.j}:null};
function take(d){push();rhov=null;hand=d;S['w.'+d]='';rsel=null;rmsg=`<p><strong>Tu tiens la fiche ${TY[DEV[d].ty]} : ${DEV[d].n}.</strong> Pose-la sur une prise.</p>`;after()}
function drop(m=''){hand=rhov=null;rmsg=m;after()}
function after(){dirty=true;cables();rinfo();aim();paintX()}
function plug(k){const d=DEV[hand],s=SOCK[k],fit=d.ty==='pow'?s.ty==='pow':d.ty==='jack'?s.ty==='jack':s.ty===(d.io==='src'?'xlrF':'xlrM');rsel=k;
 if(occ(S,k))return drop(`<p class="bad">Cette prise est déjà occupée.</p>`);
 if(!fit)return drop(`<p class="bad">Ça ne rentre pas. La fiche ${d.n} est ${d.ty==='jack'?'un petit jack':d.ty==='pow'?'pour le courant':'une grosse XLR'+(s.ty.startsWith('xlr')?', mais de l’autre sens':'')}.</p>`);
 S['w.'+d.k]=k;let m='<p class="good">Branché.</p>';
 if(s.io==='ins')m='<p class="bad">Ça rentre, mais il n’y aura pas de son. INSERT n’est pas fait pour ça.</p>';
 else if(d.io==='src'&&s.io==='out')m='<p class="bad">Ça rentre, mais ici le son sort. Cherche une prise bleue.</p>';
 else if(d.io==='dst'&&s.io==='in')m='<p class="bad">Ça rentre, mais ici le son entre. Cherche une prise orange.</p>';
 else if(s.n&&s.n<15&&s.id==='rline'&&!S[`c${s.n}.line`])m+=`<p>Dessus, pense à enfoncer LINE sur la voie ${s.n}.</p>`;
 else if(s.id==='rmic'&&S[`c${s.n}.line`])m+=`<p>Dessus, pense à relâcher LINE sur la voie ${s.n}.</p>`;
 else if(s.id==='rmic'&&d.ph&&!S[`c${s.n}.v48`])m+=`<p>Ce micro a besoin du +48V sur la voie ${s.n}.</p>`;
 drop(m)}
function rclick(t){const j=t.j||t.at;if(mode==='quiz'){if(j)press(j);return}if(hand){if(j)plug(j);else drop();return}if(t.d)take(t.d);else{rsel=t.j;rmsg='';rinfo()}}
const rpt=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform($('rsvg').getScreenCTM().inverse());ptr=[p.x,p.y]};
function rdown(e){const t=rhit(e.target);rpt(e);if(!t){if(hand){drop();return true}return false}e.preventDefault();rd={t,x:e.clientX,y:e.clientY,had:hand};if(t.d&&!hand&&mode!=='quiz'){if(e.target.hasPointerCapture?.(e.pointerId))e.target.releasePointerCapture(e.pointerId);take(t.d);view.setPointerCapture(e.pointerId)}return true}
function rmove(e){if(hand){rpt(e);cables();return true}if(drag||rd)return !!rd;if(e.pointerType==='mouse'&&!quiz){const t=rhit(e.target),k=t?.j||t?.at||null;if(k!==rhov){rhov=k;rinfo()}}return true}
function rup(e){if(!rd)return false;const q=rd,mv=Math.hypot(e.clientX-q.x,e.clientY-q.y)>12;rd=null;if(e.type==='pointercancel'){if(hand)drop();return true}
 if(hand&&!q.had&&q.t.d){if(!mv)return true;const t=rhit(document.elementFromPoint(e.clientX,e.clientY)||view),j=t?.j||t?.at;if(j)plug(j);else drop();return true}
 if(!mv)rclick(q.t);return true}
function setSide(s){side=s;if($('lp'))$('lp').hidden=s!=='top';hand=null;rhov=hov=null;rmsg='';svg.style.display=s==='top'?'':'none';$('rsvg').style.display=s==='rear'?'':'none';['top','rear'].forEach(x=>$('v-'+x).setAttribute('aria-pressed',x===s));own=false;zf=innerWidth<900?Math.max(whole(),s==='rear'?1700:1500):whole();size();view.scrollTo(0,0);dirty=true;aims='';raim.k='';info.h=rinfo.h=null;cables();task();info()}
$('vw').onclick=e=>{const b=e.target.closest('button');if(b){setSide(b.id.slice(2));check()}};
/* ---------- zoom ---------- */
let zf=1,own=false;const fitW=()=>Math.max(200,view.clientWidth-18),whole=()=>Math.min(fitW(),(view.clientHeight-18)*(W+104)/(side==='rear'?838:1106));
const size=()=>{svg.style.width=$('rsvg').style.width=zf+'px'};
function zoom(f,e){const q=view.getBoundingClientRect(),cx=e?e.clientX-q.left:q.width/2,cy=e?e.clientY-q.top:q.height/2,rx=(view.scrollLeft+cx)/view.scrollWidth,ry=(view.scrollTop+cy)/view.scrollHeight;own=true;zf=Math.max(whole(),Math.min(4200,zf*f));size();view.scrollLeft=rx*view.scrollWidth-cx;view.scrollTop=ry*view.scrollHeight-cy}
$('zi').onclick=()=>zoom(1.35);$('zo').onclick=()=>zoom(1/1.35);$('zf').onclick=()=>{own=false;zf=whole();size()};
const start0=()=>innerWidth<900?Math.max(fitW(),1500):whole();
const ro=new ResizeObserver(()=>{if(!own){zf=zf===1?start0():innerWidth<900?Math.max(whole(),Math.min(zf,1500)):whole();size()}});
/* ---------- matériel ajouté : on le choisit, il arrive par terre derrière la table, on le branche ---------- */
// s = niveau de la source en dB (le bon GAIN vaut -s), ph = a besoin du 48V, mic = capte le son de la salle (peut faire larsen)
const KIT={
sm58:{n:'Micro chant SM58',l:['SM58'],ic:'mic',ty:'xlr',s:-45,mic:1,w:'voix1'},
sm57:{n:'Micro instrument SM57',l:['SM57'],ic:'mic',ty:'xlr',s:-42,mic:1,w:'perc2'},
stat:{n:'Micro statique',l:['Statique'],ic:'mic',ty:'xlr',s:-36,ph:1,mic:1,w:'choeur1'},
hfm:{n:'Micro sans fil (HF)',l:['HF'],ic:'hf',ty:'xlr',s:-28,mic:1,w:'voix2'},
dia:{n:'Guitare et DI active',l:['DI','active'],ic:'box',ty:'xlr',s:-32,ph:1,w:'guitare1'},
dip:{n:'Clavier et DI passive',l:['DI','passive'],ic:'box',ty:'xlr',s:-30,w:'piano'},
kbj:{n:'Clavier en jack',l:['Clavier'],ic:'kb',ty:'jack',s:-8,w:'piano'},
pcs:{n:'Ordinateur, lecteur',l:['PC'],ic:'pc',ty:'jack',s:-12,st:1,w:'pc'},
spk:{n:'Enceinte active',l:['Enceinte'],ic:'sp',ty:'xlr',out:1},
wdg:{n:'Retour de scène',l:['Retour'],ic:'wd',ty:'jack',out:1},
rec:{n:'Enregistreur',l:['Enregis-','treur'],ic:'box',ty:'jack',out:1}};
const WHO=[['voix1','une chanteuse','Chanteuse'],['voix3','un chanteur','Chanteur'],['voix2','une 2e chanteuse','Chanteuse 2'],['voix4','un 2e chanteur','Chanteur 2'],['choeur1','un chœur','Chœur'],
 ['guitare1','une guitare grattée','Guitare'],['guitare2','une guitare en arpèges','Guitare 2'],['piano','un piano','Piano'],['basse','une basse','Basse'],['cordes','des nappes','Nappes'],
 ['cloches','des clochettes','Clochettes'],['perc2','des percussions','Percus'],['perc1','un shaker','Shaker']],PCW=[['pc','une musique qui bouge','Musique'],['attente','une musique douce','Musique']];
let xtra=[],xseq=0,kitSel={k:'sm58',w:'voix1'};
try{const o=JSON.parse(localStorage.getItem('dsr-extra'));if(o&&Array.isArray(o.x)){xtra=o.x.filter(e=>KIT[e.kit]);xseq=o.n||xtra.length}}catch(e){}
const xsave=()=>{try{localStorage.setItem('dsr-extra',JSON.stringify({x:xtra,n:xseq}))}catch(e){}};
const xkeys=o=>KIT[o.kit].st?[o.k+'L',o.k+'R']:[o.k],xX=o=>RX+410+o.slot*82;
function xmake(o){const K=KIT[o.kit],W2=(K.st?PCW:WHO).find(w=>w[0]===o.w)||[o.w,'',''],X=xX(o),b={ic:K.ic,ty:K.ty,io:K.out?'dst':'src',y:690,def:'',x0:1,s:K.s,ph:K.ph,mic:!!K.mic,card:X};
 if(K.st)['L','R'].forEach((q,i)=>DEV[o.k+q]={...b,k:o.k+q,n:`${K.n} (${W2[1]}), ${i?'droite':'gauche'}`,l:i?null:K.l.concat([W2[2]]),x:X+(i?13:-13),a:[o.w+q]});
 else DEV[o.k]={...b,k:o.k,n:K.out?K.n+' '+(xtra.filter(e=>e.kit===o.kit).indexOf(o)+1):`${K.n} (${W2[1]})`,l:K.out?K.l:K.l.concat([W2[2]]),x:X,a:K.out?[]:[o.w]}}
function xdraw(){const g=$('xdev');if(!g)return;g.innerHTML=xtra.map(o=>{const d=DEV[xkeys(o)[0]];return`<g class="dv" data-d="${d.k}" transform="translate(${xX(o)} ${d.y+34})"><rect x="-30" y="-8" width="60" height="78" rx="5" fill="#fff" opacity=".001"/>${ICO[d.ic]}<rect x="-30" y="42" width="60" height="${d.l.length>1?29:17}" fill="#ece2c0"/>${d.l.map((t,i)=>`<text x="0" y="${54+i*13}" class="hand">${t}</text>`).join('')}</g>`}).join('')}
function xadd(){const used=xtra.map(o=>o.slot);let slot=0;while(used.includes(slot))slot++;if(slot>11){rmsg='<p class="bad">Plus de place par terre. Retire un appareil d’abord.</p>';rsel=null;rinfo();return}
 const o={k:'x'+(++xseq),kit:kitSel.k,w:KIT[kitSel.k].out?'':kitSel.w,slot};xtra.push(o);xmake(o);xkeys(o).forEach(k=>{S['w.'+k]='';if(on)Snd.addDev(DEV[k])});xsave();xdraw();cables();task();
 const K=KIT[o.kit];rsel=null;rmsg=`<p class="good">${K.n} posé par terre, derrière la table.</p><p>Attrape sa fiche et branche-la : ${K.out?(K.ty==='xlr'?'une sortie XLR, comme MIX LEFT ou MIX RIGHT.':'une sortie jack, comme AUX.'):K.ty==='xlr'?'une entrée MIC I/P (grosse prise ronde).':'une entrée LINE I/P (jack)'+(K.st?', ou LEFT et RIGHT sur les voies 15 et 16.':'.')}</p>`;rinfo();raim(xkeys(o));sheet(false);
 requestAnimationFrame(()=>{const e=document.querySelector(`.pl[data-d="${xkeys(o)[0]}"]`);if(e)see(e)})}
function xdel(k){const o=xtra.find(e=>e.k===k);if(!o)return;const ks=xkeys(o);if(ks.includes(hand))hand=null;ks.forEach(q=>S['w.'+q]='');if(on){Snd.patch(S);ks.forEach(q=>Snd.delDev(DEV[q]))}
 ks.forEach(q=>{delete DEV[q];delete S['w.'+q]});xtra=xtra.filter(e=>e!==o);xsave();xdraw();rmsg='';rsel=null;after();task()}
function kitPanel(){const K=KIT[kitSel.k],opt=out=>Object.entries(KIT).filter(([,v])=>!!v.out===out).map(([k,v])=>`<option value="${k}"${k===kitSel.k?' selected':''}>${v.n}</option>`).join('');
 return`<h3 class="kh">Ajouter du matériel</h3><p class="soft">Il arrive par terre, derrière la table. Ensuite, attrape sa fiche et branche-la où tu veux.</p>
<label class="kl">Appareil<select id="kk"><optgroup label="Entrées : le son arrive">${opt(false)}</optgroup><optgroup label="Sorties : le son part">${opt(true)}</optgroup></select></label>
${K.out?'':`<label class="kl">Qui joue devant ?<select id="kw">${(K.st?PCW:WHO).map(([v,n])=>`<option value="${v}"${v===kitSel.w?' selected':''}>${n}</option>`).join('')}</select></label>`}
<div class="row"><button class="go" data-m="add">Ajouter</button></div><div id="xl" class="xl">${xlist()}</div>`}
function xlist(){return xtra.length?'<h3 class="kh">Ton matériel ajouté</h3>'+xtra.map(o=>{const ks=xkeys(o),w=ks.map(q=>S['w.'+q]?rname(S['w.'+q]):'pas branché').join(' · ');return`<div class="xi"><span><strong>${DEV[ks[0]].n.replace(/, gauche$/,'')}</strong><br><span class="soft">${w}</span></span><button data-m="del:${o.k}">Retirer</button></div>`}).join(''):''}
function paintX(){const e=$('xl');if(e){const h=xlist();if(e.innerHTML!==h)e.innerHTML=h}}
$('rmarks').insertAdjacentHTML('beforebegin','<g id="xdev"></g>');xtra.forEach(xmake);xdraw();
$('task').addEventListener('click',e=>{const b=e.target.closest('button[data-m]');if(!b)return;const m=b.dataset.m;if(m==='add')xadd();else if(m.startsWith('del:'))xdel(m.slice(4))});
$('task').addEventListener('change',e=>{if(e.target.id==='kk'){kitSel={k:e.target.value,w:KIT[e.target.value].w||''};task()}if(e.target.id==='kw')kitSel.w=e.target.value});
/* ---------- loupe : agrandir une partie de la table (pratique sur tablette) ---------- */
const PARTS=[['Haut','gain et égaliseur',-14,372],['Milieu','aux, pan et boutons',356,738],['Bas','faders',604,1048]];
const COLS=[...CH.slice(1).map((c,i)=>[i*64,64,`Voie ${i+1}`,c.n]),...GR.slice(1).map((g,i)=>[1024+i*66,66,`Groupe ${i+1}`,g]),[1288,112,'Master','']];
const lp={on:false,part:0,col:0};
$('view').insertAdjacentHTML('beforeend',`<div id="lp" role="group" aria-label="Loupe"><button data-lp="prev" aria-label="Voie précédente">◀</button>${PARTS.map((p,i)=>`<button data-lp="${i}" aria-pressed="false" title="${p[1]}">${p[0]}</button>`).join('')}<button data-lp="all">Tout</button><button data-lp="next" aria-label="Voie suivante">▶</button><span id="lpw" aria-live="polite"></span></div>`);
function lpGo(smooth){const vh=view.clientHeight-20,vw=view.clientWidth,K=W+104,k=Math.min(4200/K,Math.max(whole()/K,Math.min(1.8,Math.max(1.25,vh/380)))),vis=vh/k,[,,y0,y1]=PARTS[lp.part];
 let top=lp.part===0?y0:lp.part===2?y1-vis:(y0+y1-vis)/2;top=Math.max(-34,Math.min(1072-vis,top));own=true;lp.on=true;zf=k*K;size();
 const[x,w]=COLS[lp.col];view.scrollTo({left:8+(x+52)*k-(vw-w*k)/2,top:8+(top+34)*k,behavior:smooth&&!calm?'smooth':'auto'});paintLp()}
function paintLp(){document.querySelectorAll('#lp [data-lp]').forEach(b=>{if(/^\d$/.test(b.dataset.lp))b.setAttribute('aria-pressed',lp.on&&+b.dataset.lp===lp.part)});const c=COLS[lp.col];$('lpw').textContent=lp.on?c[2]+(c[3]?' · '+c[3]:''):''}
$('lp').onclick=e=>{const b=e.target.closest('[data-lp]');if(!b)return;const a=b.dataset.lp;
 if(a==='all'){lp.on=false;own=false;zf=whole();size();paintLp();return}
 if(a==='prev'||a==='next'){lp.col=Math.max(0,Math.min(COLS.length-1,lp.col+(a==='next'?1:-1)));lpGo(lp.on);return}
 lp.part=+a;lpGo(lp.on)};
$('zf').addEventListener('click',()=>{lp.on=false;paintLp()});
// en loupe, toucher le fond d'une colonne la centre
let lpDown=[0,0];svg.addEventListener('pointerdown',e=>{lpDown=[e.clientX,e.clientY]});
svg.addEventListener('click',e=>{if(!lp.on||e.target.closest('[data-k]')||Math.hypot(e.clientX-lpDown[0],e.clientY-lpDown[1])>8)return;const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse()),i=COLS.findIndex(([x,w])=>q.x>=x&&q.x<x+w);if(i>=0&&i!==lp.col){lp.col=i;lpGo(true)}});
addEventListener('resize',()=>{if(lp.on)requestAnimationFrame(()=>lpGo(false))});
// Sono Sim coupe le son quand on quitte l'onglet de la table
addEventListener('message',e=>{if(e.data==='sonosim:pause'&&on)power()});
if(window.top!==window)document.documentElement.classList.add('in-frame');
/* ---------- téléphone et tablette : tiroir, pincement, loupe automatique ---------- */
const narrow=()=>innerWidth<900||matchMedia('(pointer:coarse)').matches;
function sheet(open){if(!narrow())return;document.body.classList.toggle('sheet',!!open);if(!open)document.querySelector('aside').scrollTop=0;$('grip').setAttribute('aria-expanded',!!open)}
$('grip').onclick=()=>sheet(!document.body.classList.contains('sheet'));
// la ligne du tiroir : l'étape en cours, la panne, ou le bouton que tu viens de toucher
function peekHtml(){
 if(mode==='ex'&&ex){const E=EX[ex.i];return ex.p>=E.t.length?`<b class="good">Réussi !</b> ${E.n}`:`<span class="soft">Étape ${ex.p+1}/${E.t.length} ·</span> ${E.t[ex.p][0]}`}
 if(mode==='ex')return'Choisis un exercice.';
 if(mode==='quiz'&&quiz)return quiz.ok?'<b class="good">Trouvé !</b> Touche ici pour la suite.':`Trouve : <b>${qn(quiz.k)}</b>`;
 if(mode==='panne'&&pan)return pan.ok?'<b class="good">Réparé !</b> Touche ici pour une autre panne.':`<b>Panne :</b> ${pan.f[0]==='m'?'plus aucun son dans la salle':`on n’entend plus la voie ${pan.n}`}. Trouve ce qui bloque.`;
 if(side==='rear')return hand?`Tu tiens la fiche <b>${DEV[hand].n}</b>. Pose-la sur une prise.`:rsel&&SOCK[rsel]?`<b>${rname(rsel)}</b> · ${occ(S,rsel)?.n||'rien de branché'}`:'Attrape une fiche et pose-la sur une prise.';
 const k=hov||sel;if(k&&C[k])return`<b>${name(k)}</b> · ${fmt(k)}`;
 return on?'Touche un bouton pour savoir à quoi il sert.':'Allume la table pour entendre les musiciens.'}
function paintPeek(){const e=$('peek');if(!e||!narrow())return;const h=peekHtml();if(e.innerHTML!==h)e.innerHTML=h}
// pincer à deux doigts pour zoomer, n'importe où sur la table
let pz=null;
view.addEventListener('touchstart',e=>{if(e.touches.length===2){const[a,b]=e.touches;pz={d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)||1,z:zf};drag=null;view.classList.remove('pan')}},{passive:true});
view.addEventListener('touchmove',e=>{if(!pz||e.touches.length!==2)return;if(e.cancelable)e.preventDefault();const[a,b]=e.touches,d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),z=Math.max(whole(),Math.min(4200,pz.z*d/pz.d));
 if(Math.abs(z-zf)<2)return;if(lp.on){lp.on=false;paintLp()}zoom(z/zf,{clientX:(a.clientX+b.clientX)/2,clientY:(a.clientY+b.clientY)/2})},{passive:false});
view.addEventListener('touchend',e=>{if(e.touches.length<2)pz=null});view.addEventListener('touchcancel',()=>{pz=null});
document.addEventListener('gesturestart',e=>e.preventDefault());
// en loupe, glisser d'une voie à l'autre met à jour le nom de la voie
let lpScroll=0;view.addEventListener('scroll',()=>{if(!lp.on||side!=='top'||lpScroll)return;lpScroll=requestAnimationFrame(()=>{lpScroll=0;const k=zf/(W+104),x=(view.scrollLeft+view.clientWidth/2-8)/k-52,y=(view.scrollTop+view.clientHeight/2-8)/k-34,i=COLS.findIndex(([c,w])=>x>=c&&x<c+w),pt=y<364?0:y<686?1:2;if((i>=0&&i!==lp.col)||pt!==lp.part){if(i>=0)lp.col=i;lp.part=pt;paintLp()}})},{passive:true});
// sur écran tactile, la table s'ouvre déjà agrandie, à une taille faite pour les doigts
if(matchMedia('(pointer:coarse)').matches)setTimeout(()=>{if(side==='top'&&!lp.on)lpGo(false)},80);
/* ---------- démarrage ---------- */
const H=window.claude?.hot;H?.snapshot?.(()=>({S,mode:mode==='ex'||mode==='jouer'?mode:'jouer',listen,ex}));
function boot(d){S={...show(),...(d?.S||{})};mode=d?.mode||'jouer';ex=d?.ex||null;setListen(d?.listen||'room');paintAll();$('rsvg').style.display='none';task();info();ro.observe(view);requestAnimationFrame(tick)}
H?.ready?H.ready(boot):boot(H?.data);
window.__t={get S(){return S},set,Snd,C,meters};
}

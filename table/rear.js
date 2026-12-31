// L'arrière de la table : prises (SOCK), matériel et câbles (DEV), dessin.
// Chaque câble est tenu par un appareil ; S['w.'+appareil] = prise où il est branché, ou ''.
Object.assign(I,{
rline:['LINE I/P','Entrée pour un clavier, en jack.','Dessus, enfonce LINE sur la même voie.',['r2',760,935,15.5,12.3]],
rins:['INSERT','Pour ajouter un appareil sur la voie, comme un compresseur.','N’y branche ni micro ni clavier.',['r2',760,935,15.5,32.1]],
rdir:['DIRECT O/P','Sortie de cette voie toute seule.','Pour un enregistreur. Laisse vide au début.',['r2',760,935,15.8,50]],
rmic:['MIC I/P','Entrée micro, grosse prise ronde XLR.','Pousse jusqu’au clic. Pour retirer, appuie sur PUSH.',['r2',760,935,17.1,87.4]],
rL:['LEFT','Entrée gauche, en jack.','PC, lecteur CD, instrument amplifié.',['r3',600,1014,16.2,13.1]],
rR:['RIGHT','Entrée droite, en jack.','Le deuxième câble du même appareil.',['r3',600,1014,22.8,33.5]],
rriaa:['RIAA','Entrée pour une platine vinyle.','Laisse vide.',['r3',600,1014,28.3,51.5]],
raux:['AUX','Sortie vers un retour, l’enceinte des musiciens.','Le volume se règle dessus, avec AUX à droite.',['r1',1100,1097,14,12.8]],
rrec:['TAPE RECORD','Sortie pour enregistrer le spectacle.','Laisse vide si tu n’enregistres pas.',['r1',1100,1097,35,17.3]],
rplay:['TAPE REPLAY','Entrée de la musique d’attente.','Dessus, c’est REPLAY LEVEL qui la règle.',['r1',1100,1097,34.4,31.7]],
rmi:['INSERT du master','Pour ajouter un appareil sur tout le son.','Laisse vide au début.',['r1',1100,1097,33.6,44.9]],
rmixr:['MIX RIGHT','Sortie vers l’enceinte droite du public.','Vu de derrière, droite est à gauche. Lis bien l’étiquette.',['r1',1100,1097,15,69.5]],
rmixl:['MIX LEFT','Sortie vers l’enceinte gauche du public.','Lis bien l’étiquette, tout est inversé de ce côté.',['r1',1100,1097,34,70]],
rfl:['FX-LEFT','Entrée d’un effet, côté gauche.','La réverb revient ici.',['r1',1100,1097,56.4,22.2]],
rfr:['FX-RIGHT','Entrée d’un effet, côté droit.','Le deuxième câble de la réverb.',['r1',1100,1097,54.6,35.5]],
rgi:['INSERT du groupe','Pour ajouter un appareil sur tout le groupe.','Laisse vide au début.',['r1',1100,1097,53,47]],
rgo:['GROUP','Sortie du groupe tout seul.','Pour un enregistreur ou un retour.',['r1',1100,1097,51.6,58.3]],
rmtx:['MTX','Sortie en plus, vers une autre salle.','Laisse vide au début.',['r1',1100,1097,50.5,70.8]],
rpow:['Alimentation','Le courant de la table arrive ici.','Branche-la toujours avec le bloc éteint, puis visse la bague.',['r1',1100,1097,30.2,92.8]]});
const SOCK={},DEV={},RX=-19,cx=n=>RX+150+264+(16-n)*64+31,gx=g=>RX+150+(4-g)*66+32;
{const s=(k,id,io,ty,x,y,l,o)=>SOCK['@'+k]=Object.assign({k:'@'+k,id,io,ty,x,y,l},o);
[1,2,3,4].forEach(i=>s('m.a'+i,'raux','out','jack',RX+40,[0,44,104,164,224][i],'AUX '+i,{i}));
s('m.rec','rrec','out','jack',RX+110,52,'TAPE RECORD');s('m.play','rplay','in','jack',RX+110,112,'TAPE REPLAY');s('m.il','rmi','ins','jack',RX+110,172,'INSERT LEFT');s('m.ir','rmi','ins','jack',RX+110,232,'INSERT RIGHT');
s('m.mr','rmixr','out','xlrM',RX+40,300,'MIX RIGHT');s('m.ml','rmixl','out','xlrM',RX+110,300,'MIX LEFT');s('m.pow','rpow','pow','pow',RX+112,388,'');
for(let g=1;g<5;g++){const x=gx(g),o={g};s(`g${g}.fl`,'rfl','in','jack',x,44,'FX-LEFT',o);s(`g${g}.fr`,'rfr','in','jack',x,104,'FX-RIGHT',o);s(`g${g}.ins`,'rgi','ins','jack',x,164,'INSERT',o);s(`g${g}.out`,'rgo','out','jack',x,224,'GROUP',o);s(`g${g}.mtx`,'rmtx','out','xlrM',x,300,'MTX '+g,o)}
for(let n=1;n<=16;n++){const x=cx(n),o={n};if(n>14){s(`c${n}.L`,'rL','in','jack',x,44,'LEFT',o);s(`c${n}.R`,'rR','in','jack',x,104,'RIGHT',o);s(`c${n}.riaa`,'rriaa','in','jack',x,164,'RIAA',o)}else{s(`c${n}.line`,'rline','in','jack',x,44,'LINE I/P',o);s(`c${n}.ins`,'rins','ins','jack',x,104,'INSERT',o);s(`c${n}.dir`,'rdir','out','jack',x,164,'DIRECT O/P',o);s(`c${n}.mic`,'rmic','in','xlrF',x,300,'MIC I/P',o)}}
const d=(k,n,l,ic,ty,io,x,y,def,o)=>DEV[k]=Object.assign({k,n,l,ic,ty,io,x,y,def:'@'+def},o);
for(let n=1;n<=14;n++){const c=CH[n],m=c.t==='mic';d('d'+n,c.n,c.l,m?(n<7?'hf':'mic'):'kb',m?'xlr':'jack','src',cx(n),560,`c${n}.${m?'mic':'line'}`,{s:c.s,ph:c.ph,mic:m,a:[c.src]})}
[15,16].forEach(n=>['L','R'].forEach((q,i)=>d('d'+n+q,CH[n].n+(i?', droite':', gauche'),i?null:CH[n].l,n>15?'pc':'amp','jack','src',cx(n)+(i?13:-13),560,`c${n}.${q}`,{s:CH[n].s,a:[CH[n].src+q],card:cx(n)})));
const X=i=>RX+38+i*82;
d('spR','Enceinte droite du public',['Enceinte','droite'],'sp','xlr','dst',X(0),560,'m.mr');d('spL','Enceinte gauche du public',['Enceinte','gauche'],'sp','xlr','dst',X(1),560,'m.ml');
d('play','Lecteur de musique',['Lecteur','musique'],'pc','jack','src',X(2),560,'m.play',{s:0,a:['attenteL','attenteR']});
d('rvR','Réverb, droite',['Réverb'],'box','jack','src',X(3)-13,560,'g1.fr',{s:0,a:['rvR'],card:X(3)});d('rvL','Réverb, gauche',null,'box','jack','src',X(3)+13,560,'g1.fl',{s:0,a:['rvL'],card:X(3)});
d('alim','Bloc d’alimentation',['Bloc','d’alim.'],'box','pow','pow',X(4),560,'m.pow');
[1,2,3,4].forEach(i=>d('r'+i,'Retour '+AX[i],['Retour',AX[i]],'wd','jack','dst',X(i-1)+41,690,'m.a'+i))}
const WIRE=()=>Object.fromEntries(Object.values(DEV).map(d=>['w.'+d.k,d.def]));
const occ=(S,s)=>{for(const k in DEV)if(S['w.'+k]===s)return DEV[k];return null};
const srcOf=(S,n,side='L')=>{const c=`c${n}.`;return n>14?occ(S,'@'+c+(S[c+'riaa']?'riaa':side)):occ(S,'@'+c+(S[c+'line']?'line':'mic'))};
const isSrc=d=>d&&d.io==='src'?d:null;
const ICO={kb:'<rect x="-24" y="4" width="48" height="19" rx="2" fill="#f4f0e4"/><path d="M-17 4v19M-10 4v19M-3 4v19M4 4v19M11 4v19M18 4v19" stroke="#222"/><path d="M-19 4h4v11h-4zM-12 4h4v11h-4zM2 4h4v11H2zM9 4h4v11H9zM16 4h4v11h-4z" fill="#1c1c1e"/>',
mic:'<circle cx="0" cy="7" r="8" fill="#a7a9ae"/><path d="M-8 7h16M-6 2h12M-6 12h12M0 -1v16" stroke="#5d5f64"/><path d="M-6 15h12L3.500 33h-7z" fill="#26272a"/>',
hf:'<rect x="-24" y="8" width="48" height="16" rx="2" fill="#26272a"/><path d="M-19 8L-24 -4M19 8L24 -4" stroke="#26272a" stroke-width="2"/><circle cx="15" cy="16" r="2" fill="#3df07a"/><rect x="-18" y="12" width="16" height="8" fill="#8fc7a0"/>',
amp:'<rect x="-22" y="0" width="44" height="32" rx="3" fill="#26272a"/><rect x="-18" y="9" width="36" height="19" fill="#6a5c48"/><circle cx="-14" cy="5" r="1.600" fill="#ddd"/><circle cx="-8" cy="5" r="1.600" fill="#ddd"/>',
pc:'<rect x="-19" y="0" width="38" height="23" rx="2" fill="#26272a"/><rect x="-16" y="3" width="32" height="17" fill="#8db7d8"/><path d="M-24 24h48l-3 5h-42z" fill="#8c8e93"/>',
sp:'<rect x="-15" y="-2" width="30" height="42" rx="3" fill="#26272a"/><circle cy="7" r="5" fill="#77797e"/><circle cy="25" r="10" fill="#55575c"/><circle cy="25" r="4" fill="#26272a"/>',
wd:'<path d="M-26 28L-17 2H20L26 28z" fill="#26272a"/><circle cx="0" cy="16" r="9" fill="#55575c"/><circle cx="0" cy="16" r="3.500" fill="#26272a"/>',
box:'<rect x="-25" y="5" width="50" height="19" rx="2" fill="#26272a"/><circle cx="-16" cy="14" r="4" fill="#77797e"/><circle cx="-5" cy="14" r="4" fill="#77797e"/><circle cx="17" cy="14" r="2" fill="#3df07a"/>'};
const IOC={in:'#4aa3ff',out:'#ff9a3c',ins:'#8b8d92',pow:'#ffd23f'};
function rearSvg(){const T=(x,y,s,c='pr',e='')=>`<text x="${x}" y="${y}" class="${c}" ${e}>${s}</text>`,R=(x,w)=>`<rect x="${x}" y="8" width="${w}" height="336" fill="url(#rp)"/>`;let o='',lb='';
o+=R(RX,149)+T(RX+75,22,'MADE IN ENGLAND');for(let g=1;g<5;g++)o+=R(gx(g)-32,66)+`<path d="M${gx(g)-32.5} 24V336" stroke="#c9c9c3"/>`+T(gx(g),0,'GP '+g,'hand','style="fill:#23303f"');
for(let n=1;n<=16;n++)o+=R(cx(n)-31,62.4)+T(cx(n),0,n,'hand');o+=T(RX+75,0,'MASTER','hand');
const hex=[0,1,2,3,4,5].map(i=>(12*Math.cos(i*Math.PI/3)).toFixed(1)+','+(12*Math.sin(i*Math.PI/3)).toFixed(1)).join(' ');
for(const s of Object.values(SOCK)){const lab=s.l.length>9?s.l.replace(' ','|').split('|'):[s.l];
 let b=s.ty==='jack'?`<circle r="14.500" fill="#0c0c0d"/><polygon points="${hex}" fill="url(#chr)"/><circle r="5.600" fill="#050506"/>`:s.ty==='pow'?`<circle r="17" fill="#77736a"/><circle r="13" fill="#111"/>${[0,1,2,3,4,5,6].map(i=>`<circle cx="${7.500*Math.cos(i*.9)}" cy="${7.500*Math.sin(i*.9)}" r="1.300" fill="#cfc9bb"/>`).join('')}`:
 `<circle cx="-17" cy="-17" r="3.500" fill="#09090a"/><circle cx="17" cy="17" r="3.500" fill="#09090a"/><circle r="20" fill="#8d877b"/><circle r="17" fill="#0d0d0f"/>${[[-7,-1],[7,-1],[0,8]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="${s.ty==='xlrM'?'#e6dfc9':'#000'}" stroke="#55565a" stroke-width=".7"/>`).join('')}`+(s.ty==='xlrF'?'<rect x="-10" y="-25" width="20" height="9" rx="4" fill="#a39c8d"/><text y="-18.500" class="cap">PUSH</text>':'');
 o+=`<g class="jk" id="${s.k}" data-j="${s.k}" tabindex="0" role="button" transform="translate(${s.x} ${s.y})"><circle r="${s.ty==='jack'?19:25}" fill="transparent"/>${b}<circle r="${s.ty==='jack'?16.500:s.ty==='pow'?19.500:22.500}" fill="none" stroke="${IOC[s.io]}" stroke-width="2.200"/></g>`;lb+=lab.map((t,i)=>T(s.x,s.y+(s.ty==='jack'?25:33)+i*7,t)).join('')}
let dv='';for(const d of Object.values(DEV)){const x=d.card??d.x;if(d.l)dv+=`<g class="dv" data-d="${d.k}" transform="translate(${x} ${d.y+34})"><rect x="-30" y="-8" width="60" height="78" rx="5" fill="#fff" opacity=".001"/>${ICO[d.ic]}<rect x="-30" y="42" width="60" height="${d.l.length>1?29:17}" fill="#ece2c0"/>${d.l.map((t,i)=>T(0,54+i*13,t,'hand')).join('')}</g>`}
return`<svg id="rsvg" viewBox="-52 -34 1504 838" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="rp" x2="0" y2="1"><stop stop-color="#3b3a3c"/><stop offset="1" stop-color="#2b2a2c"/></linearGradient><linearGradient id="rf" x2="0" y2="1"><stop stop-color="#77797e"/><stop offset="1" stop-color="#4a4b50"/></linearGradient><linearGradient id="chr" x2="1" y2="1"><stop stop-color="#f4f4f2"/><stop offset=".5" stop-color="#8e9094"/><stop offset="1" stop-color="#d9d9d6"/></linearGradient></defs>
<rect x="-52" y="-34" width="1504" height="488" rx="8" fill="url(#rf)"/><rect x="${RX-6}" y="-15" width="${1438+12}" height="19" fill="#ece2c0"/><rect x="${RX-6}" y="4" width="1450" height="344" fill="#111113"/>${'' }
<rect x="${RX-6}" y="352" width="1450" height="78" fill="#343437"/><rect x="${RX+50}" y="360" width="124" height="60" fill="#29292c"/><rect x="${RX+260}" y="362" width="170" height="54" fill="#0b0b0c"/><rect x="${RX+640}" y="362" width="170" height="54" fill="#0b0b0c"/><text x="${RX+345}" y="396" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="#3b3b3e">Soundcraft</text>
${o}${dv}<g id="rmarks"></g><g id="cables"></g><g class="lb">${lb}</g></svg>`}

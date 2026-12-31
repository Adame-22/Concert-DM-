// Le moteur son suit le vrai trajet : prise > GAIN > filtre > EQ > (PFL, AUX pré) > ON > fader > PAN > MIX ou groupes > master.
// Repère : 0 au vumètre = 0,1 en valeur efficace. La table sature vers +20.
const db=d=>d<=-100?0:Math.pow(10,d/20),pot=v=>v*v*1.41;
const potdb=v=>v<=.01?-120:20*Math.log10(pot(v));
/* --- les musiciens : une boucle de 9,6 s calculée dans la page --- */
const SR=44100,LEN=Math.round(9.6*SR),BEAT=.6;
const mf=m=>440*Math.pow(2,(m-69)/12);
const CHORD=[[60,64,67],[59,62,67],[57,60,64],[57,60,65]],ROOT=[48,43,45,41];
function table(amps){const t=new Float32Array(2049);amps.forEach((a,k)=>{if(a>.001)for(let i=0;i<2049;i++)t[i]+=a*Math.sin(i*(k+1)*Math.PI/1024+k*k*.7)});return t}
const VOW={a:[700,1200,2700],o:[430,800,2600],e:[420,2000,2700],i:[290,2200,3000],m:[250,900,2200]};
function vowel(f,v){const a=[];for(let k=1;k*f<6500&&k<60;k++){let g=.02;VOW[v].forEach((c,i)=>{const w=[90,120,180][i]*1.3;g+=[1,.6,.3][i]/(1+Math.pow((k*f-c)/w,2))});a.push(g/Math.sqrt(k))}return a}
// joue une note : table, début, durée, volume, attaque, déclin (0 = tenue), vibrato
function note(o,t,f,at,d,v,A=.01,dec=0,vib=0){const n=Math.floor((d+(dec?0:.12))*SR),s=Math.floor(at*SR);let p=0;for(let i=0;i<n;i++){const x=i/SR;let e=Math.min(1,x/A);if(dec)e*=Math.exp(-x/dec)*Math.min(1,(n-i)/800);else if(x>d)e*=Math.max(0,1-(x-d)/.12);
 p+=f/SR*(vib?1+vib*Math.sin(x*34)*Math.min(1,x*2):1);p-=p|0;const q=p*2048,j=q|0;o[(s+i)%LEN]+=v*e*(t[j]+(t[j+1]-t[j])*(q-j))}}
function noise(o,at,d,v,hp){let l=0;const n=d*SR|0,s=at*SR|0;for(let i=0;i<n;i++){const w=Math.random()*2-1,h=w-l;l+=hp*(w-l);o[(s+i)%LEN]+=v*h*Math.exp(-i/n*5)}}
function drum(o,at,f0,f1,d,v){let p=0;const n=d*SR|0,s=at*SR|0;for(let i=0;i<n;i++){const x=i/n;p+=(f1+(f0-f1)*Math.exp(-x*14))/SR;o[(s+i)%LEN]+=v*Math.sin(p*6.2832)*Math.exp(-x*5)}}
function pluck(o,f,at,d,v){const L=Math.round(SR/f),b=new Float32Array(L);let l=0;for(let i=0;i<L;i++){l=.5*l+.5*(Math.random()*2-1);b[i]=l}const n=d*SR|0,s=at*SR|0;let j=0;for(let i=0;i<n;i++){const k=(j+1)%L,y=b[j];b[j]=.4985*(b[j]+b[k]);o[(s+i)%LEN]+=v*y*Math.min(1,(n-i)/900);j=k}}
const MEL=[[0,1.5,72],[1.5,.5,71],[2,1,67],[3,1,64],[4,1.5,71],[5.5,.5,69],[6,2,67],[8,1,69],[9,1,72],[10,1.5,76],[11.5,.5,74],[12,1.5,72],[13.5,.5,69],[14,2,65]];
const sing=(o,off,vows,v,vib)=>MEL.forEach(([b,d,m],i)=>{const f=mf(m+off);note(o,table(vowel(f,vows[i%vows.length])),f,b*BEAT,d*BEAT-.06,v,.05,0,vib)});
const HOLD=(o,off,vw,v,A)=>CHORD.forEach((c,b)=>c.forEach((m,i)=>[.997,1.004].forEach((q,j)=>{const f=mf(m+off)*q;note(o,table(vowel(f,vw)),f,b*4*BEAT+i*.03,4*BEAT-.15,v,A,0,.004+j*.002)})));
const saw=n=>Array.from({length:n},(_,k)=>1/(k+1));
const MAKE={
piano(o){const t=table([1,.5,.3,.12,.1,.05,.03]);CHORD.forEach((c,b)=>[0,1.5,2,3].forEach((q,i)=>{c.forEach(m=>note(o,t,mf(m),(b*4+q)*BEAT,1.6,i?.6:.9,.004,.5))}))},
basse(o){const t=table([1,.45,.2,.08]);ROOT.forEach((m,b)=>[0,1.5,2.5].forEach(q=>note(o,t,mf(m-12),(b*4+q)*BEAT,.8,1,.008,.45)))},
cordes(o){const t=table(saw(9));CHORD.forEach((c,b)=>c.forEach(m=>[.996,1.004].forEach(q=>note(o,t,mf(m)*q,b*4*BEAT,4*BEAT-.1,.4,.25,0,.003))))},
cloches(o){const t=table([1,0,.35,0,.12,0,0,.06]);CHORD.forEach((c,b)=>{for(let i=0;i<8;i++)note(o,t,mf(c[[0,1,2,1][i%4]]+24),(b*4+i*.5)*BEAT,1,.7,.003,.35)})},
voix1(o){sing(o,0,['a','a','o','e'],1,.012)},voix2(o){sing(o,-5,['o','a','o'],1,.01)},
voix3(o){sing(o,-12,['a','o','a','e'],1,.008)},voix4(o){sing(o,-8,['e','a','i'],1,.01)},
guitare1(o){CHORD.forEach((c,b)=>[0,1,1.5,2.5,3,3.5].forEach((q,k)=>[ROOT[b],...c].forEach((m,i)=>pluck(o,mf(m),(b*4+q)*BEAT+(k%2?3-i:i)*.012,1.1,.8))))},
guitare2(o){CHORD.forEach((c,b)=>{for(let i=0;i<8;i++)pluck(o,mf([c[0],c[1],c[2],c[1]+12][i%4]),(b*4+i*.5)*BEAT,1.4,1)})},
perc1(o){for(let i=0;i<32;i++)noise(o,i*.5*BEAT,.09,i%2?.5:.9,.5)},
perc2(o){for(let i=0;i<16;i++){if(i%2)noise(o,i*BEAT,.16,1,.2);else drum(o,i*BEAT,180,90,.25,1)}},
choeur1(o){HOLD(o,0,'a',.3,.3)},choeur2(o){HOLD(o,12,'o',.3,.3)},
elecL(o){ROOT.forEach((m,b)=>{for(let i=0;i<8;i++)note(o,table(saw(14)),mf(m+12),(b*4+i*.5)*BEAT,.22,.6,.004,.2)})},
elecR(o){CHORD.forEach((c,b)=>[1,3].forEach(q=>c.forEach(m=>note(o,table(saw(16)),mf(m),(b*4+q)*BEAT,.3,.5,.004,.15))))},
pcL(o){for(let i=0;i<16;i++){drum(o,i*BEAT,150,48,.3,1.2);noise(o,(i+.5)*BEAT,.07,.35,.3);if(i%2)noise(o,i*BEAT,.2,.6,.6)}},
pcR(o){for(let i=0;i<16;i++){drum(o,i*BEAT,150,48,.3,1.2);noise(o,(i+.5)*BEAT,.07,.5,.3);if(i%2)noise(o,i*BEAT,.2,.6,.6);noise(o,(i+.25)*BEAT,.04,.25,.2)}},
attenteL(o){const t=table([1,.2,.1]);CHORD.forEach((c,b)=>[0,.66,1,1.66,2,2.66,3,3.66].forEach((q,i)=>note(o,t,mf(c[i%3]+12),(b*4+q)*BEAT,.7,.6,.01,.4)));ROOT.forEach((m,b)=>[0,1,2,3].forEach(q=>note(o,t,mf(m+[0,4,7,9][q]),(b*4+q)*BEAT,.5,.9,.01,.3)))},
attenteR(o){MAKE.attenteL(o);for(let i=0;i<16;i++)noise(o,(i+(i%2?.66:0))*BEAT,.1,.3,.2)},
ordres(o){[[0,'a',.25],[.35,'o',.3],[1.2,'e',.18],[1.45,'a',.35],[2.4,'o',.2],[2.7,'i',.2],[3,'a',.4]].forEach(([t,v,d],i)=>[0,4.8].forEach(s=>note(o,table(vowel(118-i*3,v)),118-i*3,t+s,d,1,.03,0,.02)))}};
const NAMES=['piano','basse','cordes','cloches','voix1','voix2','voix3','voix4','guitare1','guitare2','perc1','perc2','choeur1','choeur2','elecL','elecR','pcL','pcR','attenteL','attenteR','ordres'];
const Snd={A:null,ready:false,howl:new Float32Array(17),cur:{}};
Snd.start=async function(step){
 const X=window.AudioContext||window.webkitAudioContext;if(!X)throw Error('Ce navigateur ne sait pas jouer le son.');
 const A=Snd.A=new X();A.resume();const B=Snd.B={};Snd.srcs={};Snd.xv={};
 for(let i=0;i<NAMES.length;i++){const k=NAMES[i],o=new Float32Array(LEN);MAKE[k](o);let s=0;for(const x of o)s+=x*x;let g=.1/Math.sqrt(s/LEN||1);if(/perc/.test(k))g*=.4;else if(/pc|ordres/.test(k))g*=.7;
  if(/voix|choeur|guitare|perc/.test(k)){let r=0;for(let j=0;j<LEN;j++){o[j]=o[j]*g+.018*Math.sin(j*6.2832*50/SR)+.0012*(Math.random()-.5)}}else for(let j=0;j<LEN;j++)o[j]*=g;
  const b=A.createBuffer(1,LEN,SR);b.copyToChannel(o,0);B[k]=b;step((i+1)/NAMES.length);await new Promise(r=>setTimeout(r))}
 const P=Snd.P={},all=[];
 const g=(id,v=0)=>{const n=A.createGain();n.gain.value=v;if(id)P[id]=n.gain;return n};
 const mono=id=>{const n=g(id,1);n.channelCount=1;n.channelCountMode='explicit';return n};
 const bq=(id,type,f,q)=>{const n=A.createBiquadFilter();n.type=type;n.frequency.value=f;if(q)n.Q.value=q;P[id+'.f']=n.frequency;P[id+'.g']=n.gain;return n};
 const curve=new Float32Array(2049);for(let i=0;i<2049;i++){const x=(i-1024)/1024*4;curve[i]=Math.abs(x)<.6?x:Math.sign(x)*(.6+.4*Math.tanh((Math.abs(x)-.6)/.4))}
 const sat=()=>{const p=g(0,.25),w=A.createWaveShaper();w.curve=curve;p.connect(w);return[p,w]};
 const an=(id,n,sz=2048)=>{const a=A.createAnalyser();a.fftSize=sz;n.connect(a);Snd.an[id]=a};Snd.an={};
 const play=k=>{const s=A.createBufferSource();s.buffer=B[k];s.loop=true;all.push(s);return s};
 // prises et appareils : les câbles relient srcN (appareil) -> inN (prise), et outN (prise) -> dstN (appareil)
 const srcN=Snd.srcN={},inN=Snd.inN={},outN=Snd.outN={},dstN=Snd.dstN={};Snd.cur={};
 for(const d of Object.values(DEV)){if(d.io==='src'&&!/^rv/.test(d.k))srcN[d.k]=d.a.map(k=>{const x=g(0,1),s=play(k);s.connect(x);(Snd.srcs[d.k]=Snd.srcs[d.k]||[]).push(s);return x});if(d.io==='dst')dstN[d.k]=[mono()]}
 const to=(n,id,d)=>{const x=g(id);n.connect(x);x.connect(d);return x};
 const mixL=mono(),mixR=mono(),pfl=mono(),G=[0,1,2,3].map(()=>mono()),X4=[0,1,2,3].map(()=>mono()),TX=[0,1,2,3].map(()=>mono()),talk=g('talk');
 play('ordres').connect(talk);
 for(let n=1;n<=16;n++){const c='c'+n+'.',st=n>14,[p,w]=sat();
  if(st){const m=A.createChannelMerger(2),l=g(c+'inL'),r=g(c+'inR'),ri=g(c+'inA'),x=g(c+'inv',1);l.connect(x);ri.connect(x);x.connect(m,0,0);r.connect(m,0,1);ri.connect(m,0,1);m.connect(p);inN['@'+c+'L']=[l];inN['@'+c+'R']=[r];inN['@'+c+'riaa']=[ri]}
  else{const a=g(c+'inM'),b=g(c+'inL');a.connect(p);b.connect(p);inN['@'+c+'mic']=[a];inN['@'+c+'line']=[b]}
  const hp=bq(c+'hp','highpass',5,.7);w.connect(hp);
  const hf=bq(c+'hf','highshelf',8000),mg=bq(c+'mg','peaking',2000,.9),lg=bq(c+'lg',st?'lowshelf':'peaking',st?120:120,.8);
  hp.connect(hf);hf.connect(mg);mg.connect(lg);an(c,lg,1024);
  if(!st){const o=A.createOscillator(),h=g(c+'howl');o.frequency.value=[2350,1870,2900,1240,2050,3100,1600,2600,1430,2210,1750,2480,1320,2750][n-1];o.connect(h);h.connect(hp);all.push(o)}
  to(lg,c+'pfl',pfl);const post=g(c+'post');lg.connect(post);if(!st)outN['@'+c+'dir']=[post];
  const pre=g(c+'selpre'),pos=g(c+'selpost'),sel=g(0,1);lg.connect(pre);post.connect(pos);pre.connect(sel);pos.connect(sel);
  to(sel,c+'a1',X4[0]);to(sel,c+'a2',X4[1]);to(post,c+'a3',X4[2]);to(post,c+'a4',X4[3]);
  const L=g(c+'L'),R=g(c+'R');if(st){const sp=A.createChannelSplitter(2);post.connect(sp);sp.connect(L,0);sp.connect(R,1)}else{post.connect(L);post.connect(R)}
  to(L,c+'mL',mixL);to(R,c+'mR',mixR);to(L,c+'g1',G[0]);to(R,c+'g2',G[1]);to(L,c+'g3',G[2]);to(R,c+'g4',G[3])}
 // réverb : AUX 4 vers FX 1
 const ir=A.createBuffer(2,SR*1.8,SR);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let l=0;for(let i=0;i<d.length;i++){l+=.45*(Math.random()*2-1-l);d[i]=l*Math.exp(-i/SR*3.2)}}
 const rv=A.createConvolver();rv.buffer=ir;const rin=g(0,1);
 const AO=X4.map((b,i)=>{const o=g('am'+(i+1));b.connect(o);an('x'+(i+1),o);to(o,'xafl'+(i+1),pfl);outN['@m.a'+(i+1)]=[o];return o});dstN.r4[0].connect(rin);rin.connect(rv);
 const rs=A.createChannelSplitter(2);rv.connect(rs);['rvL','rvR'].forEach((k,i)=>{const x=g(0,1);rs.connect(x,i);srcN[k]=[x]});
 for(let q=1;q<5;q++){const f='f'+q,m=A.createChannelMerger(2),l=g(f+'iL'),r=g(f+'iR'),nm=g(f+'nm');l.connect(m,0,0);l.connect(nm);nm.connect(m,0,1);r.connect(m,0,1);inN[`@g${q}.fl`]=[l];inN[`@g${q}.fr`]=[r];
  to(m,f+'a1',X4[0]);to(m,f+'a2',X4[1]);to(m,f+'pfl',pfl);const fs=A.createChannelSplitter(2);m.connect(fs);const fl=g(f+'L'),fr=g(f+'R');fs.connect(fl,0);fs.connect(fr,1);fl.connect(mixL);fr.connect(mixR)}
 G.forEach((b,i)=>{const k='g'+(i+1)+'.';to(b,k+'pfl',pfl);const f=g(k+'post');b.connect(f);an(k,f);outN['@'+k+'out']=[f];to(f,k+'L',mixL);to(f,k+'R',mixR);
  TX.forEach((m,j)=>to(f,'t'+(j+1)+'x'+(i+1),m))});
 TX.forEach((m,j)=>{const o=g('t'+(j+1)+'out');to(talk,'t'+(j+1)+'tb',o);m.connect(o);outN[`@g${j+1}.mtx`]=[o];an('t'+(j+1),o);to(o,'t'+(j+1)+'afl',pfl)});
 to(talk,'taux',X4[0]);to(talk,'taux2',X4[1]);to(talk,'tmix',mixL);to(talk,'tmix2',mixR);
 const oL=g('mL'),oR=g('mR');mixL.connect(oL);mixR.connect(oR);
 const rm=A.createChannelMerger(2),rl=g('rpL'),rr=g('rpR'),rlg=g('replay'),rrg=g('replay2');rl.connect(rlg);rr.connect(rrg);to(rl,'rpfl',pfl);to(rr,'rpfl2',pfl);
 const sL=g(0,1),sR=g(0,1);oL.connect(sL);oR.connect(sR);rlg.connect(sL);rrg.connect(sR);an('L',sL);an('R',sR);sL.connect(rm,0,0);sR.connect(rm,0,1);inN['@m.play']=[rl,rr];outN['@m.ml']=[sL];outN['@m.mr']=[sR];outN['@m.rec']=[mixL,mixR];const spk=A.createChannelMerger(2);dstN.spL[0].connect(spk,0,0);dstN.spR[0].connect(spk,0,1);an('pfl',pfl);
 // ce que tu entends
 const out=g('out',0),cp=A.createDynamicsCompressor();cp.threshold.value=-12;cp.ratio.value=8;const hr=Snd.hr=g('h.room');spk.connect(hr);hr.connect(out);for(const d of Object.values(DEV))if(d.x0&&d.io==='dst')Snd.outExtra(d);AO.forEach((a,i)=>to(dstN['r'+(i+1)][0],'h.x'+(i+1),out));
 to(rm,'h.phmix',out);to(pfl,'h.phpfl',out);const fin=A.createWaveShaper();fin.curve=Float32Array.from({length:1025},(_,i)=>Math.tanh((i-512)/512)*.8);out.connect(cp);cp.connect(fin);fin.connect(A.destination);
 const t=A.currentTime+.08;all.forEach(s=>s.start(t));Snd.t0=t;Snd.last={};Snd.ready=true};
Snd.stop=function(){Snd.ready=false;Snd.A?.close();Snd.A=null;Snd.howl.fill(0)};
const gainDb=(S,n)=>{const c='c'+n+'.';return n>14?S[c+'sgain']*20-10+(S[c+'m10']?12:0):S[c+'line']?S[c+'gain']*30-10:2+S[c+'gain']*68};
// l'appareil qu'on entend vraiment sur la voie n (bonne prise, bouton LINE, 48V), ou null
const heard=(S,n)=>{const d=isSrc(srcOf(S,n))||(n>14?isSrc(srcOf(S,n,'R')):null);return d&&(!d.ph||S[`c${n}.v48`])?d:null};
const plugged=(S,n)=>!!heard(S,n),level=(S,n)=>{const d=heard(S,n);return d?d.s+gainDb(S,n):-120};
const spkOn=S=>Object.values(DEV).some(d=>d.ic==='sp'&&d.io==='dst'&&/^@m\.m[lr]$/.test(S['w.'+d.k]));
// (dé)branche les câbles qui ont bougé
Snd.patch=function(S){const{cur,srcN,inN,outN,dstN}=Snd,ends=(d,s)=>DEV[d].io==='src'?[srcN[d],inN[s]]:DEV[d].io==='dst'?[outN[s],dstN[d]]:[];
 const link=(d,s,f)=>{const[a,b]=ends(d,s);if(!a||!b)return;if(a.length>1&&b.length>1)a.forEach((x,i)=>x[f](b[i]));else a.forEach(x=>b.forEach(y=>x[f](y)))};
 for(const d in DEV){const s=S['w.'+d]||'';if(cur[d]===s)continue;if(cur[d])link(d,cur[d],'disconnect');if(s)link(d,s,'connect');cur[d]=s}};
const anyPfl=S=>Object.keys(S).some(k=>S[k]===true&&/\.(pfl|xafl|fpfl|gpfl|aafl|rpfl)/.test(k));
Snd.apply=function(S,listen){if(!Snd.ready)return;Snd.patch(S);const t=Snd.A.currentTime,{P,last}=Snd,set=(k,v)=>{if(last[k]===v)return;last[k]=v;P[k].setTargetAtTime(v,t,.02)};
 for(let n=1;n<=16;n++){const c='c'+n+'.',st=n>14,q=S[c+'eq'],lv=level(S,n);
  if(st){const ri=S[c+'riaa'],G=gainDb(S,n),l=isSrc(occ(S,'@'+c+'L')),r=isSrc(occ(S,'@'+c+'R')),a=isSrc(occ(S,'@'+c+'riaa'));set(c+'inL',l&&!ri?db(l.s+G):0);set(c+'inR',r&&!ri?db(r.s+G):0);set(c+'inA',a&&ri?db(a.s+G+25):0);set(c+'inv',S[c+'slo']?-1:1)}
  else{const v=lv<-100?0:db(lv)*(S[c+'ph']?-1:1);set(c+'inM',S[c+'line']?0:v);set(c+'inL',S[c+'line']?v:0)}
  set(c+'hp.f',S[c+(st?'shp':'hp')]?(st?50:100):5);const e=k=>q?(S[c+k]-.5)*30:0;
  set(c+'hf.g',e(st?'shf':'hf'));set(c+'mg.g',e(st?'smg':'mg'));set(c+'lg.g',e(st?'slg':'lg'));if(!st){set(c+'mg.f',.5e3*Math.pow(20,S[c+'mf']));set(c+'lg.f',45*Math.pow(400/45,S[c+'lf']))}
  set(c+'pfl',S[c+'pfl']?1:0);set(c+'post',S[c+'on']?db(fdb(S[c+'fader'])):0);set(c+'selpre',S[c+'pre']?1:0);set(c+'selpost',S[c+'pre']?0:1);
  for(let i=1;i<5;i++)set(c+'a'+i,pot(S[c+'a'+i]));
  const p=S[c+(st?'bal':'pan')];if(st){set(c+'L',Math.min(1,2-2*p));set(c+'R',Math.min(1,2*p))}else{set(c+'L',Math.cos(p*Math.PI/2));set(c+'R',Math.sin(p*Math.PI/2))}
  const m=S[c+'mix']?1:0,a=S[c+'b12']?1:0,b=S[c+'b34']?1:0;set(c+'mL',m);set(c+'mR',m);set(c+'g1',a);set(c+'g2',a);set(c+'g3',b);set(c+'g4',b);
  if(!st)set(c+'howl',Snd.howl[n]<.002?0:Snd.howl[n]*.35)}
 for(let i=1;i<5;i++){const g='g'+i+'.',p=S[g+'gpan'],m=S[g+'gmix']?1.41:0;set('am'+i,pot(S['m.am'+i]));set('xafl'+i,S['m.aafl'+i]?1:0);
  set(g+'pfl',S[g+'gpfl']?1:0);set(g+'post',db(fdb(S[g+'gfader'])));set(g+'L',m*Math.cos(p*Math.PI/2));set(g+'R',m*Math.sin(p*Math.PI/2));
  const tb=S[g+'tb'];for(let j=1;j<5;j++)set('t'+i+'x'+j,tb?0:pot(S[g+'x'+j]));set('t'+i+'tb',tb?1:0);set('t'+i+'out',pot(S[g+'mtx']));set('t'+i+'afl',S[g+'xafl']?1:0)}
 for(let q=1;q<5;q++){const k=`g${q}.`,F='f'+q,l=isSrc(occ(S,'@'+k+'fl')),r=isSrc(occ(S,'@'+k+'fr')),f=S[k+'fmix']?pot(S[k+'fx']):0,b=S[k+'fbal'];set(F+'iL',l?db(l.s):0);set(F+'iR',r?db(r.s):0);set(F+'nm',occ(S,'@'+k+'fr')?0:1);
  set(F+'a1',pot(S[k+'fa1']));set(F+'a2',pot(S[k+'fa2']));set(F+'pfl',S[k+'fpfl']?1:0);set(F+'L',f*Math.min(1,2-2*b));set(F+'R',f*Math.min(1,2*b))}
 {const d=isSrc(occ(S,'@m.play')),v=d?db(d.s):0;set('rpL',v);set('rpR',v)}
 set('mL',db(fdb(S['m.ml'],1)));set('mR',db(fdb(S['m.mr'],1)));
 set('talk',pot(S['m.talk']));set('taux',S['m.taux']?1:0);set('taux2',S['m.taux']?1:0);set('tmix',S['m.tmix']?.7:0);set('tmix2',S['m.tmix']?.7:0);
 const r=S['m.rp']?pot(S['m.rl']):0;set('replay',r);set('replay2',r);set('rpfl',S['m.rpfl']?.7:0);set('rpfl2',S['m.rpfl']?.7:0);
 const ph=pot(S['m.phones'])*2,ap=anyPfl(S);set('h.room',listen==='room'?1:0);for(let i=1;i<5;i++)set('h.x'+i,listen==='x'+i?1.4:0);set('h.phmix',listen==='phones'&&!ap?ph:0);set('h.phpfl',listen==='phones'&&ap?ph:0);set('out',2)};
const buf=new Float32Array(2048);
Snd.rms=function(id){const a=Snd.an[id];if(!a)return[-120,0];a.getFloatTimeDomainData(buf);let s=0,p=0;const n=a.fftSize;for(let i=0;i<n;i++){const x=buf[i];s+=x*x;if(x>p)p=x;else if(-x>p)p=-x}return[s?20*Math.log10(Math.sqrt(s/n)/.1):-120,p]};
// Larsen : le son du micro ressort trop fort dans la salle ou un retour, et revient dans le micro.
Snd.larsen=function(S){let any=0;const sp=spkOn(S)?0:-120,mon=[0,1,2,3,4].map(i=>i&&Object.values(DEV).some(d=>d.ic==='wd'&&d.io==='dst'&&S['w.'+d.k]==='@m.a'+i));for(let n=1;n<=14;n++){const c='c'+n+'.',lv=level(S,n);let m=-120;if(lv>-100&&heard(S,n).mic){const ms=Math.max(fdb(S['m.ml'],1),fdb(S['m.mr'],1)),p=S[c+'pan'],f=S[c+'on']?fdb(S[c+'fader']):-120;let d=S[c+'mix']?0:-120;
  [1,2,3,4].forEach(i=>{const g='g'+i+'.';if(S[c+(i<3?'b12':'b34')]&&S[g+'gmix'])d=Math.max(d,fdb(S[g+'gfader'])+20*Math.log10(Math.max(1e-6,i%2?1-p:p)*1.41))});
  m=f+d+ms+sp;for(let i=1;i<5;i++)if(mon[i])m=Math.max(m,(i<3&&S[c+'pre']?0:f)+potdb(S[c+'a'+i])+potdb(S['m.am'+i]));m+=lv+(S[c+'eq']?Math.max(0,(S[c+'mg']-.5)*15,(S[c+'hf']-.5)*12):0)}
  const h=Snd.howl;h[n]=m>8?Math.min(1,Math.max(.01,h[n])*1.12):h[n]*.8<.002?0:h[n]*.8;if(h[n]>.25&&h[n]>=(any?h[any]:0))any=n}return any};

// Matériel ajouté (bac à matériel) : appareils créés ou retirés pendant que la table tourne.
// Une enceinte ajoutée s'entend dans la salle ; un retour ajouté s'y entend un peu (il est sur scène) ; un enregistreur ne fait pas de bruit.
Snd.outExtra=function(d){const A=Snd.A,n=Snd.dstN[d.k][0],v=A.createGain();v.gain.value=d.ic==='sp'?.8:d.ic==='wd'?.3:0;n.connect(v);v.connect(Snd.hr);Snd.xv[d.k]=v};
Snd.addDev=function(d){if(!Snd.ready)return;const A=Snd.A,now=A.currentTime,T=LEN/SR,off=(((now-Snd.t0)%T)+T)%T;
 if(d.io==='src')Snd.srcN[d.k]=d.a.map(k=>{const x=A.createGain(),s=A.createBufferSource();s.buffer=Snd.B[k];s.loop=true;s.connect(x);s.start(now,off);(Snd.srcs[d.k]=Snd.srcs[d.k]||[]).push(s);return x});
 else if(d.io==='dst'){const n=A.createGain();n.channelCount=1;n.channelCountMode='explicit';Snd.dstN[d.k]=[n];Snd.outExtra(d)}};
Snd.delDev=function(d){if(!Snd.ready)return;const k=d.k;(Snd.srcs[k]||[]).forEach(s=>{try{s.stop()}catch(e){}});[...(Snd.srcN[k]||[]),...(Snd.dstN[k]||[])].forEach(n=>n.disconnect());Snd.xv[k]?.disconnect();
 delete Snd.srcs[k];delete Snd.srcN[k];delete Snd.dstN[k];delete Snd.xv[k];delete Snd.cur[k]};

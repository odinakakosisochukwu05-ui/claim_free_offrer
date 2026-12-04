const $=id=>document.getElementById(id),cv=$('c'),cx=cv.getContext('2d');
var Z=1,hs=1;let W,H;function rs(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;const m=Math.min(W,H);Z=Math.max(.72,Math.min(1.1,m/560));hs=Math.max(.9,Math.min(1.4,m/600));cv.style.width=W+'px';cv.style.height=H+'px';cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',rs);rs();

const LV=[
{n:'Neon Forest',bg:'#0b1f17',gr:'#123628',en:['#7dff9b','#ffe066','#ff8fab'],bo:'#ff3d7f',dur:75,bh:500,sh:8,bs:3},
{n:'Crystal Caves',bg:'#0f1230',gr:'#1b2160',en:['#7fd8ff','#c4a1ff','#ffffff'],bo:'#7a6cff',dur:90,bh:1000,sh:10,bs:2.8},
{n:'Lava Ruins',bg:'#2a0d0a',gr:'#4a1a12',en:['#ff9a3c','#ffd23c','#ff4d4d'],bo:'#ffcc00',dur:105,bh:1600,sh:12,bs:2.6},
{n:'Frozen Wastes',bg:'#0c2230',gr:'#17405a',en:['#bdf4ff','#8ecbff','#ffffff'],bo:'#00e5ff',dur:120,bh:2300,sh:14,bs:2.4},const $=id=>document.getElementById(id),cv=$('c'),cx=cv.getContext('2d');
var Z=1,hs=1;let W,H;function rs(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;const m=Math.min(W,H);Z=Math.max(.72,Math.min(1.1,m/560));hs=Math.max(.9,Math.min(1.4,m/600));cv.style.width=W+'px';cv.style.height=H+'px';cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',rs);rs();
const LV=[
{n:'Neon Forest',bg:'#0b1f17',gr:'#123628',en:['#7dff9b','#ffe066','#ff8fab'],bo:'#ff3d7f',dur:75,bh:500,sh:8,bs:3},
{n:'Crystal Caves',bg:'#0f1230',gr:'#1b2160',en:['#7fd8ff','#c4a1ff','#ffffff'],bo:'#7a6cff',dur:90,bh:1000,sh:10,bs:2.8},
{n:'Lava Ruins',bg:'#2a0d0a',gr:'#4a1a12',en:['#ff9a3c','#ffd23c','#ff4d4d'],bo:'#ffcc00',dur:105,bh:1600,sh:12,bs:2.6},
{n:'Frozen Wastes',bg:'#0c2230',gr:'#17405a',en:['#bdf4ff','#8ecbff','#ffffff'],bo:'#00e5ff',dur:120,bh:2300,sh:14,bs:2.4},
{n:'Void Citadel',bg:'#120818',gr:'#2a1238',en:['#d36bff','#ff5ec8','#9a7bff'],bo:'#ff2e63',dur:135,bh:3200,sh:16,bs:2.2}];
const LX=[
{k:['w','r','t'],sd:0,sr:0,tw:'Classic. The Slime King charges you.'},
{k:['b','w','t'],sd:4,sr:.785,tw:'Darkness. Bats swarm. Golem fires fans.'},
{k:['d','w','t'],sd:4,sr:0,hz:2.2,tw:'Erupting lava. Chargers. Titan floods lava.'},
{k:['s','w','t'],sd:6,sr:0,tw:'Slippery ice. Snow archers. Queen spirals.'},
{k:['p','s','d'],sd:3,sr:-1.57,tw:'Blinkers and shooters. The Lord teleports.'}];
const CH=[{n:'Ranger',c:'#35e0ff',sd:0,r:0,t:'balanced'},{n:'Crystal Mage',c:'#c4a1ff',sd:4,r:.785,t:'piercing shots, wide pickup',pr:2,mg:1.4},{n:'Fire Knight',c:'#ff8a3c',sd:4,r:0,t:'big fireballs, +damage, +HP',dm:1.3,hp:30,br:13,bc:'#ffb347'},{n:'Frost Archer',c:'#a8f0ff',sd:6,r:0,t:'slowing shots, fast fire',rt:1.25,sl:1,bc:'#bdf4ff'},{n:'Void Walker',c:'#ff5ec8',sd:3,r:-1.57,t:'homing shots, +speed',sp:1.2,hm:1},{n:'Shadow Ninja',c:'#9aa0ff',sd:5,r:-1.57,t:'+30% speed, +20% fire rate',sp:1.3,rt:1.2,bc:'#c9ccff'},{n:'Storm Mage',c:'#ffe14d',sd:8,r:.39,t:'huge piercing lightning shots',pr:3,br:11,dm:1.15,bc:'#fff27a'},{n:'Golden Guardian',c:'#ffd54f',sd:6,r:.52,t:'+80 HP, +10% damage, huge pickup range',hp:80,mg:1.5,dm:1.1,bc:'#ffe9a0'}];
const BN=['Slime King','Crystal Golem','Magma Titan','Frost Queen','Void Lord'];
function shp(x,y,r,n,rot){cx.beginPath();if(!n)cx.arc(x,y,r,0,7);else{for(let i=0;i<n;i++){const a=rot+i*6.283/n,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;i?cx.lineTo(px,py):cx.moveTo(px,py)}cx.closePath()}cx.fill()}
function nearN(n){return E.map(e=>[(e.x-P.x)**2+(e.y-P.y)**2,e]).filter(a=>a[0]<450*450).sort((a,b)=>a[0]-b[0]).slice(0,n).map(a=>a[1])}
function mv(e,dt,ex,ey,d){let s=e.s*(e.sl>0?.5:1),ux=ex/d,uy=ey/d;e.sl=(e.sl||0)-dt;const k=e.k;
 if(k=='b'){e.w=(e.w||0)+dt*5;const a=Math.sin(e.w)*.9,c=Math.cos(a),n=Math.sin(a),vx=ux*c-uy*n;uy=ux*n+uy*c;ux=vx;s*=1.3}
 else if(k=='d'){e.dt=(e.dt||2)-dt;if(e.dt<0){e.dt=e.ty==9?3:2+Math.random();e.ds=.5;e.dx=ux;e.dy=uy}if(e.ds>0){e.ds-=dt;ux=e.dx;uy=e.dy;s*=3.2}else s*=.4}
 else if(k=='s'){e.sc=(e.sc||1.5)-dt;if(e.sc<=0&&d<450){e.sc=2.2;EB.push({x:e.x,y:e.y,vx:ux*170,vy:uy*170,l:4})}if(d<230){ux=-ux;uy=-uy}else if(d<300)s=0}
 // Purple blinkers no longer teleport beside the player; they approach normally.
 e.x+=ux*s*dt;e.y+=uy*s*dt}
function ring(e,n,s,o){for(let i=0;i<n;i++){const a=o+i*6.283/n;EB.push({x:e.x,y:e.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:6})}}
function fan(e,n,sp,s){const a0=Math.atan2(P.y-e.y,P.x-e.x);for(let i=0;i<n;i++){const a=a0+(n>1?(i/(n-1)-.5)*sp:0);EB.push({x:e.x,y:e.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:6})}}
function bossAI(e,dt,lv){const en=e.ph==2,r=en?1.8:1;
 if(L==3){e.sa=(e.sa||0)+dt*2.4;e.sc=(e.sc||0)-dt;if(e.sc<=0){e.sc=en?.07:.11;const n=en?3:2;for(let j=0;j<n;j++){const a=e.sa+j*6.283/n;EB.push({x:e.x,y:e.y,vx:Math.cos(a)*150,vy:Math.sin(a)*150,l:6})}}return}
 // Void Lord no longer teleports or summons surprise blinkers.
 e.cd-=dt;if(e.cd>0)return;e.cd=lv.bs/r;
 if(L==0)ring(e,lv.sh+(en?6:0),140,Math.random()*6);
 else if(L==1){fan(e,en?9:7,1.5,200);ring(e,10,110,0)}
 else if(L==2)ring(e,lv.sh+10,120,Math.random()*6);
 else{fan(e,en?7:5,1.2,210);ring(e,lv.sh,130,Math.random()*6)}}
let mT=null,mi=0,SR='home',rc=0;
function tone(f,d,v,ty){try{const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0005,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function mus(on){if(mT){clearInterval(mT);mT=null}if(!on||!S.set.music)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){return}
 const N=[0,3,7,10,12,10,7,3],B=[0,0,-2,-2,-4,-4,-2,-2],f=n=>110*Math.pow(2,n/12);
 mT=setInterval(()=>{if(!S.set.music||document.hidden)return;const v=S.set.vol*(st=='play'?.3:1)*.16,i=mi++;tone(f(24+N[i%8]+(Math.floor(i/16)%2?5:0)),.2,v,'square');if(i%2==0)tone(f(B[(i>>1)%8]),.36,v*1.6,'triangle')},220)}
function bg(ts){const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a0f2e');g.addColorStop(1,'#0b1f3a');cx.fillStyle=g;cx.fillRect(0,0,W,H);for(let i=0;i<46;i++){const x=((i*173)%W+Math.sin(ts/2000+i)*30+W)%W,y=H+20-((i*97+ts/(14+i%5*6))%(H+40));cx.fillStyle='hsla('+(i*47)%360+',80%,65%,.5)';cx.beginPath();cx.arc(x,y,2+i%4,0,7);cx.fill()}}
function msg(t,c){MS={t,c,l:2.4}}
function bonus(k){const a=Math.random()*6.283,d=k=='b'?140:90;BP.push({x:P.x+Math.cos(a)*d,y:P.y+Math.sin(a)*d,k,l:k=='b'?18:14});msg(k=='b'?'BOSS BLAST appeared! Grab it!':'SURVIVAL BONUS! Grab it: +50% HP',k=='b'?'#ffd54f':'#6dff9c');sfx(900,.3)}
function splash(){st='menu';ui('<div class="pnl" onclick="mus(1);home()" style="cursor:pointer"><div class="lg">\u2694\ufe0f</div><h1 class="tt">SURVIVOR RUSH</h1><p>Tap anywhere to start</p></div>')}
function homeOld(){st='menu';ui('<div class="pnl"><div class="lg">\u2694\ufe0f</div><h1 class="tt">SURVIVOR RUSH</h1><p>Survive the horde. Defeat 5 bosses.</p><button class="big" onclick="menu()">\u25b6 PLAY</button><br><button onclick="help()">How to play</button><button onclick="lbd()">Leaderboard</button><button onclick="SR=\'home\';settings()">Settings</button><small>v1.0 \u00b7 Progress saves on this device</small></div>')}
function help(){ui('<div class="pnl hp"><h1>How to play</h1><ul><li><b>Goal:</b> survive each level, then defeat its boss. Clear all 5 levels.</li><li><b>Move:</b> drag anywhere on the screen (phone/tablet) or use WASD / arrow keys. You shoot automatically.</li><li><b>Level up:</b> collect cyan gems, then pick 1 of 3 upgrades. Weapons and perks stack into your build.</li><li><b>Boss time:</b> in the last 30s before the boss you get 3 guns. When the boss arrives you get 5.</li><li><b>Boss Blast \u26a1</b> (levels 2-5): appears during boss fights. Grab it to take 50% off the boss health.</li><li><b>Survival Bonus +:</b> when you are low and swarmed during a boss fight, a green bonus appears: +50% HP.</li><li><b>Coins:</b> earned every run. Spend them on permanent upgrades in the Play menu.</li><li><b>Each level is different:</b> darkness, lava, ice and wind, each with its own enemies, boss and look. 30 levels in all.</li><li><b>Heroes and Hard mode:</b> buy extra heroes with coins. Beat level 5 to unlock Hard mode: tougher enemies and bosses, double coins.</li><li><b>Leaderboard:</b> set your name and your best scores are ranked online when available.</li><li><b>Pause:</b> tap the pause button or press P / Esc.</li></ul><button onclick="home()">Back</button></div>')}
function settings(){const r=(k,n)=>'<div class="sr"><span>'+n+'</span><button onclick="tg(\''+k+'\')">'+(S.set[k]?'ON':'OFF')+'</button></div>';
 ui('<div class="pnl"><h1>Settings</h1>'+r('music','Background music')+'<div class="sr"><span>Music volume</span><input type="range" min="0" max="100" value="'+S.set.vol*100+'" oninput="S.set.vol=this.value/100;sv()"></div>'+'<div class="sr"><span>Move speed <b id="sn">'+(S.set.sens||1).toFixed(1)+'x</b></span><input type="range" min="50" max="300" value="'+(S.set.sens||1)*100+'" oninput="sens(this.value)"></div>'+r('sfx','Sound effects')+r('shake','Screen shake')+r('vib','Vibration')+'<div class="sr"><span>Reset progress</span><button id="rst" onclick="rst()">Reset</button></div><button onclick="back()">Back</button></div>')}
function tg(k){S.set[k]=S.set[k]?0:1;sv();if(k=='music')mus(1);settings()}
function rst(){if(!rc){rc=1;$('rst').textContent='Tap to confirm';return}rc=0;S.coins=0;S.max=1;S.clr={};S.up={pow:0,vit:0,spd:0,grd:0};S.seen=0;S.hero=-1;S.own={};S.hclr={};S.best=[];sv();settings()}
function back(){rc=0;if(SR=='pause')pause();else home()}
function pause(){if(st=='play')st='pause';if(st!='pause')return;ui('<div class="pnl"><h1>Paused</h1><button class="big" onclick="resume()">Resume</button><br><button onclick="SR=\'pause\';settings()">Settings</button><button onclick="home()">Quit to menu</button></div>')}
function resume(){hide();st='play'}
addEventListener('keydown',e=>{if(e.key=='Escape'||e.key=='p'){if(st=='play')pause();else if(st=='pause')resume()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
const PR=[200,400,700];function sens(v){S.set.sens=v/100;sv();if(P)stats();$('sn').textContent=(v/100).toFixed(1)+'x'+(v>=280?' EXTRA FAST':'')}let DB=null,UID=null;
try{if(window.claude)(async()=>{DB=await claude.use('db');const u=await claude.use('user');if(u)UID=await u.id()})().catch(()=>{})}catch(e){}
function hm(){HD=HD?0:1;menu()}
function hero(k){if(k<5)S.hero=-1;else if(S.own[k])S.hero=k;else if(S.coins>=PR[k-5]){S.coins-=PR[k-5];S.own[k]=1;S.hero=k;sfx(600)}sv();menu()}
function tot(){return S.best.reduce((a,b)=>a+(b||0),0)}
function sub(){try{if(DB&&UID&&S.nick)DB.collection('lb').doc(UID).set({n:S.nick,tot:tot(),u:Date.now()}).catch(()=>{})}catch(e){}}
function setNick(v){S.nick=v.replace(/[^\w ]/g,'').slice(0,14);sv()}
async function lbd(){ui('<div class="pnl"><h1>Leaderboard</h1><div class="sr"><span>Your name</span><input type="text" maxlength="14" value="'+S.nick+'" placeholder="Enter name" oninput="setNick(this.value)"></div><div id="lbl" class="hp"></div><h3>Your best scores</h3><div class="hp" id="mine"></div><button onclick="sub();lbd()">Save &amp; refresh</button><button onclick="menu()">Back</button></div>');
 $('mine').textContent='Total score '+tot()+' | Levels cleared '+Object.keys(S.clr).length+'/30';const _x=LV.map((l,i)=>l.n+': '+(S.best[i]||0)+(S.clr[4]?' | Hard: '+(S.best[i+5]||0):'')).join('  \u2022  ');
 const el=$('lbl');if(!DB){el.textContent='Online ranking is not available in this view. Your scores are saved on this device.';return}
 el.textContent='Loading...';
 try{const sn=await Promise.race([DB.collection('lb').orderBy('tot','desc').limit(20).get(),new Promise((_,r)=>setTimeout(()=>r(),8000))]);el.textContent='';if(sn.empty){el.textContent='No scores yet. Be the first!';return}
  const ol=document.createElement('ol');sn.docs.forEach(d=>{const x=d.data(),li=document.createElement('li');li.textContent=(x.n||'Player')+' - '+(x.tot||0);if(d.id===UID)li.style.fontWeight='900';ol.appendChild(li)});el.appendChild(ol)}
 catch(e){el.textContent='Could not load the leaderboard. Try again later.'}}
(()=>{const NM=['Mushroom Mire','Sunken Temple','Clockwork Foundry','Candy Canyon','Storm Peaks','Bone Desert','Mirror Maze','Toxic Swamp','Sky Islands','Neon Metropolis','Haunted Manor','Coral Abyss','Obsidian Fortress','Cyber Grid','Meteor Fields','Jade Gardens','Shadow Forest','Arctic Station','Ruby Mines','Ghost Ship','Thunder Plains','Dream Realm','Blood Moon','Starlight Gate','Final Throne'],BM=['Spore Mother','Tide Warden','Gear Tyrant','Gumdrop Giant','Thunder Roc','Bone Pharaoh','Mirror Twin','Bog Hydra','Cloud Serpent','Neon Samurai','Phantom Butler','Kraken Spawn','Obsidian Knight','Rogue Core','Meteor Colossus','Jade Dragon','Night Stalker','Frost Engine','Ruby Wyrm','Captain Specter','Storm Titan','Dream Weaver','Blood Moon Witch','Star Guardian','The Eternal King'],K=['w','b','d','s','p','r','t'],FX=['','dark','lava','ice','wind'],FN={'':'Open field',dark:'Darkness',lava:'Erupting lava',ice:'Slippery ice',wind:'Strong winds'},PN=['Bullet rings','Fans and rings','Dense rings','Spirals','Teleports and summons','Twin spirals','Bullet rain','Dash and rings','Sweeping fire','Cross streams'];
[0,1,2,3,4].forEach(i=>{LX[i].bp=i;LX[i].fx=['','dark','lava','ice',''][i]});LX[0].mv=1;
 for(let j=0;j<25;j++){const i=j+5,h=(i*53)%360,fx=FX[(i*3)%5],bp=(i*7)%10;
  LV.push({n:NM[j],bg:`hsl(${h},55%,8%)`,gr:`hsl(${h},45%,17%)`,en:[`hsl(${h},90%,65%)`,`hsl(${(h+60)%360},90%,65%)`,`hsl(${(h+120)%360},85%,72%)`],bo:`hsl(${(h+180)%360},100%,62%)`,dur:100+Math.min(j*2,40),bh:3300+j*150,sh:10+Math.floor(j*.4),bs:Math.max(1.8,2.2-j*.012)});
  LX.push({k:[K[i%5],K[(i+2)%6],i%3?'t':'d'],sd:[3,4,5,6,7,8,0][i%7],sr:i*.3,hz:fx=='lava'?Math.max(1.6,2.6-j*.03):0,fx,bp,mv:Math.floor(j/9)%3,tw:FN[fx]+'. '+PN[bp]+'.'});BN.push(BM[j])}})();
function bossAI2(e,dt,lv){const bp=LX[L].bp,en=e.ph==2,n=lv.sh+(en?4:0),sp=140+Math.min(L,20)*3;
 if(bp==3||bp==5||bp==8){e.sa=(e.sa||0)+dt*(bp==5?-2.4:2.4);e.sc=(e.sc||0)-dt;if(e.sc<=0){e.sc=en?.08:.12;const m=bp==5?4:bp==8?1:en?3:2,b0=bp==8?Math.atan2(P.y-e.y,P.x-e.x)+Math.sin(t*1.6)*.9:e.sa;for(let j=0;j<m;j++){const a=b0+j*6.283/m;EB.push({x:e.x,y:e.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:6})}}return}
 // Later teleport/summon boss pattern removed: no surprise blinkers.
 e.cd-=dt;if(e.cd>0)return;e.cd=lv.bs/(en?1.8:1);const o=Math.random()*6;
 if(bp==0||bp==7)ring(e,n,sp,o);
 else if(bp==1){fan(e,en?9:7,1.5,sp+60);ring(e,10,sp-30,0)}
 else if(bp==2)ring(e,n+10,sp-20,o);
 else if(bp==4){fan(e,en?7:5,1.2,sp+70);ring(e,n,sp-10,o)}
 else if(bp==6){for(let i=0;i<(en?14:10);i++)EB.push({x:P.x+(Math.random()-.5)*600,y:P.y-380,vx:0,vy:sp+40,l:5})}
 else if(bp==9){e.sa=(e.sa||0)+.5;for(let j=0;j<4;j++)for(let q=0;q<3;q++){const a=e.sa+j*1.5708;EB.push({x:e.x,y:e.y,vx:Math.cos(a)*(sp+q*25),vy:Math.sin(a)*(sp+q*25),l:6})}}}
let sel=0;
function tile(i,ok){return '<button class="tile'+(i==sel?' on':'')+'" '+(ok?'':'disabled')+' onclick="sel='+i+';menu()">'+(ok?i+1:'🔒')+(S.clr[i]?'<i>'+'★'.repeat(S.stars[i]||1)+(S.hclr[i]?'🔥':'')+'</i>':'')+'</button>'}
function det(){return '<div class="det"><b>'+(sel+1)+'. '+LV[sel].n+'</b><small>'+LX[sel].tw+'</small><small>Boss: '+BN[sel]+'</small></div><button class="big" onclick="go(sel)">▶ Play level '+(sel+1)+'</button>'}
function gift(){const y=new Date(Date.now()-864e5).toDateString();S.streak=S.day==y?S.streak+1:1;S.day=new Date().toDateString();S.coins+=40+Math.min(S.streak,7)*20;sv();sfx(900,.3);home()}
function home(){st='menu';const y=new Date(Date.now()-864e5).toDateString(),can=S.day!=new Date().toDateString(),nx=S.day==y?S.streak+1:1,cl=Object.keys(S.clr).length;
 ui('<div class="pnl"><div class="lg">⚔️</div><h1 class="tt">SURVIVOR RUSH</h1><p class="tag">30 levels · 30 bosses · endless fun</p>'+(can?'<button class="gift" onclick="gift()">🎁 Daily gift: +'+(40+Math.min(nx,7)*20)+' coins</button>':'<small>🔥 Day streak: '+S.streak+'. Come back tomorrow for a bigger gift!</small>')+'<button class="big" onclick="go(Math.min(S.max-1,29))">▶ '+(cl?'CONTINUE · Level '+Math.min(S.max,30):'PLAY')+'</button><br><button onclick="menu()">Levels &amp; Upgrades</button><button onclick="lbd()">Leaderboard</button><br><button onclick="help()">How to play</button><button onclick="SR=\'home\';settings()">Settings</button><div class="stats"><span>🪙 '+S.coins+'</span><span>✔ '+cl+'/30</span><span>🏆 '+tot()+'</span></div><small>v2.0</small></div>')}
const TY=[{r:10,hp:10,s:55,dm:8,x:1},{r:8,hp:6,s:95,dm:6,x:1},{r:17,hp:45,s:36,dm:14,x:4}];
const WP={bolt:['Bolt','Fires at the nearest enemy'],blade:['Spin Blades','Blades orbit around you'],nova:['Nova','Pulses damage all around you']};
const PS={might:['Might','+15% damage'],haste:['Haste','+12% attack speed'],magnet:['Magnet','+40% pickup range'],swift:['Swift','+8% move speed'],vigor:['Vigor','+30 max HP and heal']};
const UP={pow:['Power','+10% damage'],vit:['Vitality','+20 max HP'],spd:['Swiftness','+6% move speed'],grd:['Greed','+15% coins']};
let S={coins:0,max:1,clr:{},hclr:{},hero:-1,own:{},best:[],nick:'',day:'',streak:0,stars:{},up:{pow:0,vit:0,spd:0,grd:0}};
try{Object.assign(S,JSON.parse(localStorage.getItem('sr1')||'{}'))}catch(e){}
S.set=Object.assign({music:1,vol:.5,sfx:1,shake:1,vib:1,sens:1},S.set);function sv(){try{localStorage.setItem('sr1',JSON.stringify(S))}catch(e){}}
let ac;function sfx(f,t=.1,ty='triangle'){if(!S.set.sfx)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),v=ac.createGain();o.type=ty;o.frequency.value=f;v.gain.setValueAtTime(.12,ac.currentTime);v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t);o.connect(v);v.connect(ac.destination);o.start();o.stop(ac.currentTime+t)}catch(e){}}
function ui(h){const u=$('ui');u.innerHTML=h;u.style.display='flex'}
function hide(){$('ui').style.display='none'}
const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
function menu(){st='menu';sel=Math.min(sel,S.max-1);
 let h=`<div class="pnl"><h1>Survivor Rush</h1><p>Drag to move (or WASD). You attack automatically.</p><div class="co">🪙 ${S.coins}</div><h3>Levels</h3><div class="lv">`;
 LV.forEach((l,i)=>{const ok=i<S.max;if(1){h+=tile(i,ok);return}h+=`<button class="lc" ${ok?'':'disabled'} onclick="go(${i})">${i+1}. ${l.n}${S.clr[i]?' ✔':''}${ok?'':' 🔒'}<small>${LX[i].tw}<br>${CH[i].n}: ${CH[i].t}</small></button>`});
 h+='</div>'+det()+(S.clr[4]?'<button onclick="hm()">🔥 Hard mode: '+(HD?'ON':'OFF')+'<small>Tougher enemies and bosses, double coins</small></button>':'')+'<h3>Hero</h3><button class="lc" onclick="hero(-1)">'+(S.hero<5?'✔ ':'')+'Level hero (auto)</button>';
 for(let k=5;k<8;k++){const c=CH[k];h+='<button class="lc" onclick="hero('+k+')">'+(S.hero==k?'✔ ':'')+c.n+(S.own[k]?'':' 🪙 '+PR[k-5])+'<small>'+c.t+'</small></button>'}
 h+='<h3>Permanent upgrades</h3>';
 for(const k in UP){const n=S.up[k],c=30+n*30;h+=`<div class="sr"><span>${UP[k][0]} Lv${n}<small>${UP[k][1]}</small></span><button onclick="buy('${k}')" ${n>=15||S.coins<c?'disabled':''}>${n>=15?'MAX':'🪙 '+c}</button></div>`}
 ui(h+'<button onclick="home()">\u2190 Home</button></div>')}
function buy(k){const c=30+S.up[k]*30;if(S.coins>=c&&S.up[k]<15){S.coins-=c;S.up[k]++;sv();sfx(600);menu()}}
let P,E,G,BU,EB,PA,NV,HZ=[],hzt=2,BP=[],bt=0,bn=0,hn=0,hc=0,MS=null,HD=0,HI=0,DL=0,stars=0,t,kills,L,st='menu',boss,sh=0,sp=0,OPT=[],jt=null;
const keys={};addEventListener('keydown',e=>keys[e.key.toLowerCase()]=1);addEventListener('keyup',e=>delete keys[e.key.toLowerCase()]);
cv.addEventListener('pointerdown',e=>{if(st=='play'&&e.clientX>W-56&&e.clientY<52){pause();return}jt={sx:e.clientX,sy:e.clientY,x:e.clientX,y:e.clientY,id:e.pointerId}});
cv.addEventListener('pointermove',e=>{if(jt&&e.pointerId===jt.id){jt.x=e.clientX;jt.y=e.clientY}});
addEventListener('pointerup',()=>jt=null);addEventListener('pointercancel',()=>jt=null);
function stats(){const p=P.ps,u=S.up;P.mhp=100+u.vit*20+(p.vigor||0)*30;P.spd=150*(1+.06*u.spd+.08*(p.swift||0));P.dm=(1+.1*u.pow)*(1+.15*(p.might||0));P.rt=1+.12*(p.haste||0);P.mg=70*(1+.4*(p.magnet||0));const c=CH[HI];P.mg*=c.mg||1;P.dm*=c.dm||1;P.mhp+=c.hp||0;P.rt*=c.rt||1;P.spd*=c.sp||1;P.spd*=S.set.sens||1}
function go(i){L=i;HI=S.hero>=5&&S.own[S.hero]?S.hero:i%5;DL=i<5?i:4+(i-4)*.22;P={x:0,y:0,hp:100,xp:0,lv:1,need:8,w:{bolt:1},ps:{},inv:0,cd:{bolt:0,nova:1},ang:0};stats();P.hp=P.mhp;
 E=[];G=[];BU=[];EB=[];PA=[];NV=[];HZ=[];hzt=2;BP=[];bt=0;bn=0;hn=0;hc=0;MS=HD?{t:'HARD MODE',c:'#ff5252',l:2.4}:null;t=0;kills=0;boss=null;sp=0;sh=0;hide();st='play'}
function spawn(){const lv=LV[L],a=Math.random()*6.283,d=Math.max(W,H)/Z*.6+40,r=Math.random();
 const ty=(r<.1+Math.min(L,10)*.02&&t>25)?2:r<.45?1:0,T=TY[ty],k=(1+DL*.5+t/110)*(HD?1.6:1);
 E.push({x:P.x+Math.cos(a)*d,y:P.y+Math.sin(a)*d,r:T.r,hp:T.hp*k,mh:T.hp*k,s:T.s*(1+DL*.04),dm:(T.dm+DL*1.5)*(HD?1.3:1),c:lv.en[ty],f:0,bh:0,sl:0,ty,k:LX[L].k[ty]})}
function spawnBoss(){const lv=LV[L];boss={x:P.x+Math.min(W,H)/Z*.7,y:P.y,r:38+(L%5)*5,hp:lv.bh*(HD?1.8:1),mh:lv.bh*(HD?1.8:1),s:48+Math.min(L,12)*5,dm:18,c:lv.bo,f:0,bh:0,ty:9,cd:2,sm:5,ph:1,tp:4,sl:0,k:['','d','p'][LX[L].mv|0]};E.push(boss);msg('BOSS: '+BN[L],'#ff5252');bt=0;sfx(80,.6,'sawtooth');sh=14}
function near(){let b=null,bd=450*450;for(const e of E){const d=(e.x-P.x)**2+(e.y-P.y)**2;if(d<bd){bd=d;b=e}}return b}
function hurt(d){if(P.inv>0)return;P.hp-=d;P.inv=.45;sh=8;if(S.set.vib&&navigator.vibrate)navigator.vibrate(30);sfx(140,.12,'square');if(P.hp<=0)fin(false)}
function die(e){kills++;for(let i=0;i<(e.ty==9?40:6);i++)PA.push({x:e.x,y:e.y,vx:(Math.random()-.5)*260,vy:(Math.random()-.5)*260,l:.5,c:e.c});
 if(e.ty==9){fin(true);return}G.push({x:e.x,y:e.y,v:TY[e.ty].x});sfx(220+Math.random()*80,.05)}
function upd(dt){const lv=LV[L];t+=dt;
 let dx=0,dy=0;if(keys.a||keys.arrowleft)dx--;if(keys.d||keys.arrowright)dx++;if(keys.w||keys.arrowup)dy--;if(keys.s||keys.arrowdown)dy++;
 if(jt){const ax=jt.x-jt.sx,ay=jt.y-jt.sy,m=Math.hypot(ax,ay);if(m>6){const f=Math.min(1,m/50);dx=ax/m*f;dy=ay/m*f}}
 const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}
 const kk=LX[L].fx=='ice'?2.2:30;P.vx=(P.vx||0)+(dx*P.spd-(P.vx||0))*Math.min(1,kk*dt);P.vy=(P.vy||0)+(dy*P.spd-(P.vy||0))*Math.min(1,kk*dt);P.x+=P.vx*dt;P.y+=P.vy*dt;if(LX[L].fx=='wind'){P.x+=Math.cos(t*.5)*45*dt;P.y+=Math.sin(t*.5)*45*dt}P.inv-=dt;sh*=S.set.shake?.88:0;
 sp-=dt;if(sp<=0){sp=Math.max(.14,.75-t/160-DL*.04)*(boss?2:1)*(HD?.8:1);const n=1+(t>45)+(L>1)+(t>90);for(let i=0;i<n&&E.length<(window.MAX_ENEMIES||190);i++)spawn()}
 if(!boss&&t>=lv.dur)spawnBoss();
 if(LX[L].hz){hzt-=dt;if(hzt<=0){const lava=1;hzt=LX[L].hz/(boss&&lava?2:1);const a=Math.random()*6.283,r=Math.random()*200;HZ.push({x:P.x+Math.cos(a)*r,y:P.y+Math.sin(a)*r,r:lava?65:130,l:lava?1.3:4,m:lava?1.3:4})}}
 for(const z of HZ){z.l-=dt;const d=Math.hypot(P.x-z.x,P.y-z.y)||1;if(1){if(z.l<=0&&d<z.r){hurt(16);z.r=0}}else if(d<z.r){P.x+=(z.x-P.x)/d*85*dt;P.y+=(z.y-P.y)/d*85*dt;if(d<26)hurt(8)}}
 HZ=HZ.filter(z=>z.l>0&&z.r>0);
 if(MS){MS.l-=dt;if(MS.l<=0)MS=null}
 if(boss&&boss.hp>0){bt+=dt;hc-=dt;if(L>=1&&bn<3&&bt>[6,30,60][bn]){bn++;bonus('b')}let sw=0;for(const e of E)if(e.ty!=9&&(e.x-P.x)**2+(e.y-P.y)**2<170*170)sw++;if(hn<3&&hc<=0&&P.hp<P.mhp*.45&&sw>=5){hn++;hc=25;bonus('h')}}
 for(const b of BP){b.l-=dt;if(Math.hypot(b.x-P.x,b.y-P.y)<36){b.l=0;if(b.k=='b'){if(boss&&boss.hp>0){boss.hp-=boss.mh*.5;boss.f=.4;sh=18;msg('BOSS BLAST! -50% boss health','#ffd54f');sfx(60,.6,'sawtooth');for(let i=0;i<40;i++)PA.push({x:boss.x,y:boss.y,vx:(Math.random()-.5)*420,vy:(Math.random()-.5)*420,l:.6,c:'#ffd54f'})}}else{P.hp=Math.min(P.mhp,P.hp+P.mhp*.5);msg('+50% HP','#6dff9c');sfx(1000,.3)}}}
 BP=BP.filter(b=>b.l>0);
 const w=P.w;
 if(w.bolt){P.cd.bolt-=dt*P.rt;if(P.cd.bolt<=0){const tg=near();if(tg){const l=w.bolt;P.cd.bolt=Math.max(.2,.7-l*.07);const n=Math.max(1+(l>=3)+(l>=5),boss?5:t>=lv.dur-30?3:1),tl=nearN(n);
  for(let i=0;i<n;i++){const q=tl[i%tl.length],aa=Math.atan2(q.y-P.y,q.x-P.x)+(i>=tl.length?(i%2?.07:-.07):0);BU.push({x:P.x,y:P.y,vx:Math.cos(aa)*430,vy:Math.sin(aa)*430,d:(8+l*3.5)*P.dm,l:1.4,p:(l>=4?3:2)+(CH[HI].pr||0),r:CH[HI].br||9,sl:!!CH[HI].sl,hm:!!CH[HI].hm,h:new Set()})}}}}
 const bp=[];if(w.blade){const l=w.blade,n=Math.min(7,1+l);P.ang+=dt*3.2*P.rt;for(let i=0;i<n;i++){const a=P.ang+i*6.283/n;bp.push({x:P.x+Math.cos(a)*(55+l*4),y:P.y+Math.sin(a)*(55+l*4)})}}
 if(w.nova){P.cd.nova-=dt*P.rt;if(P.cd.nova<=0){const l=w.nova,R=80+l*18;P.cd.nova=Math.max(1,3-l*.35);NV.push({x:P.x,y:P.y,R,l:.3});sfx(160,.2);
  for(const e of E)if((e.x-P.x)**2+(e.y-P.y)**2<(R+e.r)**2){e.hp-=(14+l*6)*P.dm;e.f=.08}}}
 for(const b of BU){if(b.hm){const q=near();if(q){const a=Math.atan2(q.y-b.y,q.x-b.x),c=Math.atan2(b.vy,b.vx),df=Math.atan2(Math.sin(a-c),Math.cos(a-c))*Math.min(1,dt*6);b.vx=Math.cos(c+df)*430;b.vy=Math.sin(c+df)*430}}b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;for(const e of E){if(b.p>0&&!b.h.has(e)&&(e.x-b.x)**2+(e.y-b.y)**2<(e.r+b.r)**2){e.hp-=b.d;e.f=.08;if(b.sl)e.sl=1.5;b.h.add(e);b.p--}}}
 BU=BU.filter(b=>b.l>0&&b.p>0);
 const bd=w.blade?(5+w.blade*2.5)*P.dm:0;
 for(const e of E){e.f-=dt;e.bh-=dt;const ex=P.x-e.x,ey=P.y-e.y,d=Math.hypot(ex,ey)||1;mv(e,dt,ex,ey,d);
  if(e.bh<=0)for(const q of bp)if((e.x-q.x)**2+(e.y-q.y)**2<(e.r+9)**2){e.hp-=bd;e.f=.08;e.bh=.35;break}
  if(d<e.r+16)hurt(e.dm);
  if(e.ty==9){if(e.ph==1&&e.hp<e.mh/2){e.ph=2;e.s*=1.4;msg('BOSS ENRAGED!','#ff5252');sh=14;sfx(70,.5,'sawtooth')}
   bossAI2(e,dt,lv);
   }}
 for(const b of EB){b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;if((b.x-P.x)**2+(b.y-P.y)**2<22*22){hurt(12);b.l=0}}
 EB=EB.filter(b=>b.l>0);
 for(const g of G){const ex=P.x-g.x,ey=P.y-g.y,d=Math.hypot(ex,ey)||1;if(d<P.mg){g.x+=ex/d*320*dt;g.y+=ey/d*320*dt}if(d<20){P.xp+=g.v;g.v=0;sfx(700,.04)}}
 G=G.filter(g=>g.v>0);
 for(const p of PA){p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt}PA=PA.filter(p=>p.l>0).slice(-(window.MAX_PARTICLES||260));
 for(const n of NV)n.l-=dt;NV=NV.filter(n=>n.l>0);
 const al=[];for(const e of E){if(e.hp>0)al.push(e);else die(e)}E=al;
 if(st=='play')chk()}
function chk(){if(P.xp<P.need)return;P.xp-=P.need;P.lv++;P.need=4+P.lv*4;sfx(880,.25);
 const o=[];for(const k in WP){const l=P.w[k]||0;if(l<5)o.push({t:'w',k,n:(l?WP[k][0]+' Lv'+(l+1):'NEW: '+WP[k][0]),d:WP[k][1]})}
 for(const k in PS){const l=P.ps[k]||0;if(l<5)o.push({t:'p',k,n:PS[k][0]+' Lv'+(l+1),d:PS[k][1]})}
 o.push({t:'h',k:'h',n:'Heal',d:'Restore 40% of your HP'});
 o.sort(()=>Math.random()-.5);OPT=o.slice(0,3);st='pick';
 ui(`<div class="pnl"><h1>Level up!</h1><p>Choose an upgrade</p>${OPT.map((x,i)=>`<button class="cd" onclick="pick(${i})">${x.n}<small>${x.d}</small></button>`).join('')}</div>`)}
function pick(i){const o=OPT[i];if(o.t=='w')P.w[o.k]=(P.w[o.k]||0)+1;else if(o.t=='p')P.ps[o.k]=(P.ps[o.k]||0)+1;else P.hp=Math.min(P.mhp,P.hp+P.mhp*.4);
 stats();if(o.k=='vigor')P.hp=Math.min(P.mhp,P.hp+30);hide();st='play';chk()}
function fin(win){if(st=='end')return;st='end';const g=Math.floor((kills*.35*(1+.15*S.up.grd)+(win?30+L*20:0))*(HD?2:1)),sc=kills*10+(win?500*(L+1)*(HD?2:1):0),bi=L+(HD?30:0),nb=sc>(S.best[bi]||0);S.coins+=g;if(win){const sr=P.hp>P.mhp*.66?3:P.hp>P.mhp*.33?2:1;stars=sr;S.stars[L]=Math.max(S.stars[L]||0,sr)}else stars=0;sel=Math.min(win?L+1:L,29);if(nb){S.best[bi]=sc;sub()}
 if(win){S.clr[L]=1;if(HD)S.hclr[L]=1;S.max=Math.max(S.max,Math.min(30,L+2))}sv();sfx(win?1000:100,.6);
 ui(`<div class="pnl"><h1>${win?'Level cleared!':'You fell'}</h1><p>Kills ${kills} · Time ${fmt(t)}${HD?' - HARD':''}</p><p>${win?'★'.repeat(stars)+'☆'.repeat(3-stars):''}</p><p>Score <b>${sc}</b>${nb?' - New best!':''}</p><div class="co">+🪙 ${g}</div>${win&&L<29?`<button onclick="go(${L+1})">Next level</button>`:''}${win&&L==29?'<p>You beat all 30 levels! Legend!</p>':''}<button onclick="go(${L})">${win?'Replay':'Retry'}</button><button onclick="lbd()">Leaderboard</button><button onclick="menu()">Menu</button></div>`)}
function draw(){const lv=LV[L],ox=W/2-P.x*Z+(Math.random()-.5)*sh,oy=H/2-P.y*Z+(Math.random()-.5)*sh;
 cx.fillStyle=lv.bg;cx.fillRect(0,0,W,H);cx.strokeStyle=lv.gr;cx.lineWidth=1;cx.beginPath();
 const gz=70*Z;for(let x=ox%gz;x<W;x+=gz){cx.moveTo(x,0);cx.lineTo(x,H)}for(let y=oy%gz;y<H;y+=gz){cx.moveTo(0,y);cx.lineTo(W,y)}cx.stroke();
 cx.save();cx.translate(ox,oy);cx.scale(Z,Z);
 for(const z of HZ){if(1){cx.fillStyle='rgba(255,90,0,'+(.2+(1-z.l/z.m)*.45)+')';cx.beginPath();cx.arc(z.x,z.y,z.r,0,7);cx.fill()}else{cx.strokeStyle='#d36bff';cx.lineWidth=4;cx.beginPath();cx.arc(z.x,z.y,z.r*(.6+.4*Math.sin(t*6)),0,7);cx.stroke();cx.fillStyle='#000';cx.beginPath();cx.arc(z.x,z.y,22,0,7);cx.fill()}}
 for(const b of BP){const p=1+.15*Math.sin(t*8),c=b.k=='b'?'#ffd54f':'#6dff9c';cx.globalAlpha=b.l<4&&Math.floor(t*8)%2?.4:1;cx.fillStyle=c;cx.beginPath();cx.arc(b.x,b.y,22*p,0,7);cx.fill();cx.fillStyle='#000';cx.font='bold 22px sans-serif';cx.textAlign='center';cx.fillText(b.k=='b'?'\u26a1':'+',b.x,b.y+8);cx.strokeStyle=c;cx.lineWidth=3;cx.beginPath();cx.arc(b.x,b.y,34*p,0,7);cx.stroke();cx.globalAlpha=1}
 cx.fillStyle='#5ef0ff';for(const g of G){cx.beginPath();cx.arc(g.x,g.y,4,0,7);cx.fill()}
 for(const n of NV){const k=1-n.l/.3;cx.strokeStyle=`rgba(255,255,255,${n.l/.3})`;cx.lineWidth=5;cx.beginPath();cx.arc(n.x,n.y,n.R*k,0,7);cx.stroke()}
 for(const e of E){cx.fillStyle=e.f>0?'#fff':e.c;shp(e.x,e.y,e.r,LX[L].sd,LX[L].sr);
  const a=Math.atan2(P.y-e.y,P.x-e.x);cx.fillStyle='#000a';cx.beginPath();cx.arc(e.x+Math.cos(a)*e.r*.35,e.y+Math.sin(a)*e.r*.35,e.r*.33,0,7);cx.fill();
  if(e.ty==9){cx.strokeStyle=e.ph==2?'#ff2e2e':'#fff';cx.lineWidth=4;cx.beginPath();cx.arc(e.x,e.y,e.r+5,0,7);cx.stroke()}}
 cx.fillStyle='#ff5252';for(const b of EB){cx.beginPath();cx.arc(b.x,b.y,6,0,7);cx.fill()}
 cx.fillStyle=CH[HI].bc||'#fff';for(const b of BU){cx.beginPath();cx.arc(b.x,b.y,b.r,0,7);cx.fill()}
 if(P.w.blade){const l=P.w.blade,n=Math.min(7,1+l);cx.fillStyle='#ffd54f';for(let i=0;i<n;i++){const a=P.ang+i*6.283/n;cx.beginPath();cx.arc(P.x+Math.cos(a)*(55+l*4),P.y+Math.sin(a)*(55+l*4),9,0,7);cx.fill()}}
 for(const p of PA){cx.globalAlpha=Math.max(0,p.l*2);cx.fillStyle=p.c;cx.fillRect(p.x-2,p.y-2,4,4)}cx.globalAlpha=1;
 cx.globalAlpha=P.inv>0&&Math.floor(t*20)%2?.4:1;cx.fillStyle=CH[HI].c;shp(P.x,P.y,19,CH[HI].sd,CH[HI].r);cx.fillStyle='#fff';shp(P.x,P.y,8,CH[HI].sd,CH[HI].r);cx.globalAlpha=1;
 cx.restore();
 if(LX[L].fx=='dark'){const g=cx.createRadialGradient(W/2,H/2,170*Z,W/2,H/2,330*Z);g.addColorStop(0,'rgba(5,6,25,0)');g.addColorStop(1,'rgba(5,6,25,.94)');cx.fillStyle=g;cx.fillRect(0,0,W,H)}
 cx.save();cx.scale(hs,hs);const w_=W,h_=H;{const W=w_/hs,H=h_/hs;const T=46;cx.fillStyle='#0008';cx.fillRect(14,T,140,12);cx.fillStyle='#ff4f7b';cx.fillRect(14,T,140*Math.max(0,P.hp/P.mhp),12);
 cx.fillStyle='#fff';cx.font='bold 14px sans-serif';cx.textAlign='left';cx.fillText('Lv '+P.lv+'  ·  Stage '+(L+1),14,T+30);
 cx.textAlign='right';cx.fillText('Kills '+kills,W-14,T+10);cx.textAlign='center';cx.font='bold 20px sans-serif';
 if(boss&&boss.hp>0){cx.fillStyle='#0008';cx.fillRect(W/2-120,T+36,240,12);cx.fillStyle=boss.ph==2?'#ff2e2e':lv.bo;cx.fillRect(W/2-120,T+36,240*boss.hp/boss.mh,12);cx.fillStyle='#fff';cx.font='bold 14px sans-serif';cx.fillText(BN[L]+(boss.ph==2?' (ENRAGED)':''),W/2,T+30)}
 else cx.fillText(boss?'':fmt(Math.max(0,lv.dur-t))+' until boss',W/2,T+10);
 if(boss||t>=lv.dur-30){cx.fillStyle='#ffd54f';cx.font='bold 15px sans-serif';cx.fillText(boss?'5 GUNS':'3 GUNS',W/2,T+66)}
 if(MS){cx.globalAlpha=Math.min(1,MS.l);cx.fillStyle=MS.c;cx.font='bold 22px sans-serif';cx.textAlign='center';cx.fillText(MS.t,W/2,H*.3);cx.globalAlpha=1}
 if(!S.seen){cx.fillStyle='#fff';cx.font='bold 16px sans-serif';cx.textAlign='center';cx.fillText('Drag or use WASD to move. You shoot automatically!',W/2,H*.7);if(t>6){S.seen=1;sv()}}
 cx.fillStyle='#0008';cx.fillRect(0,H-10,W,10);cx.fillStyle='#5ef0ff';cx.fillRect(0,H-10,W*P.xp/P.need,10);
 }cx.restore();cx.fillStyle='#0008';cx.fillRect(W-50,8,38,38);cx.fillStyle='#fff';cx.fillRect(W-40,17,6,20);cx.fillRect(W-28,17,6,20);if(jt){cx.strokeStyle='#fff6';cx.lineWidth=3;cx.beginPath();cx.arc(jt.sx,jt.sy,50,0,7);cx.stroke();cx.fillStyle='#fff6';cx.beginPath();cx.arc(jt.sx+Math.max(-50,Math.min(50,jt.x-jt.sx)),jt.sy+Math.max(-50,Math.min(50,jt.y-jt.sy)),20,0,7);cx.fill()}}
let lt=0;function lp(ts){const dt=Math.min(.05,(ts-lt)/1000||0);lt=ts;if(st=='play')upd(dt);
 if(P&&st!='menu')draw();else bg(ts);requestAnimationFrame(lp)}
splash();requestAnimationFrame(lp);
{n:'Void Citadel',bg:'#120818',gr:'#2a1238',en:['#d36bff','#ff5ec8','#9a7bff'],bo:'#ff2e63',dur:135,bh:3200,sh:16,bs:2.2}];

const LX=[
{k:['w','r','t'],sd:0,sr:0,tw:'Classic. The Slime King charges you.'},
{k:['b','w','t'],sd:4,sr:.785,tw:'Darkness. Bats swarm. Golem fires fans.'},
{k:['d','w','t'],sd:4,sr:0,hz:2.2,tw:'Erupting lava. Chargers. Titan floods lava.'},
{k:['s','w','t'],sd:6,sr:0,tw:'Slippery ice. Snow archers. Queen spirals.'},
{k:['p','s','d'],sd:3,sr:-1.57,tw:'Blinkers and shooters. The Lord teleports.'}];

const CH=[
{n:'Ranger',c:'#35e0ff',sd:0,r:0,t:'balanced'},
{n:'Crystal Mage',c:'#c4a1ff',sd:4,r:.785,t:'piercing shots, wide pickup',pr:2,mg:1.4},
{n:'Fire Knight',c:'#ff8a3c',sd:4,r:0,t:'big fireballs, +damage, +HP',dm:1.3,hp:30,br:13,bc:'#ffb347'},
{n:'Frost Archer',c:'#a8f0ff',sd:6,r:0,t:'slowing shots, fast fire',rt:1.25,sl:1,bc:'#bdf4ff'},
{n:'Void Walker',c:'#ff5ec8',sd:3,r:-1.57,t:'homing shots, +speed',sp:1.2,hm:1},
{n:'Shadow Ninja',c:'#9aa0ff',sd:5,r:-1.57,t:'+30% speed, +20% fire rate',sp:1.3,rt:1.2,bc:'#c9ccff'},
{n:'Storm Mage',c:'#ffe14d',sd:8,r:.39,t:'huge piercing lightning shots',pr:3,br:11,dm:1.15,bc:'#fff27a'},
{n:'Golden Guardian',c:'#ffd54f',sd:6,r:.52,t:'+80 HP, +10% damage, huge pickup range',hp:80,mg:1.5,dm:1.1,bc:'#ffe9a0'}];

const BN=['Slime King','Crystal Golem','Magma Titan','Frost Queen','Void Lord'];

function shp(x,y,r,n,rot){cx.beginPath();if(!n)cx.arc(x,y,r,0,7);else{for(let i=0;i<n;i++){const a=rot+i*6.283/n,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;i?cx.lineTo(px,py):cx.moveTo(px,py)}cx.closePath()}cx.fill()}
function nearN(n){return E.map(e=>[(e.x-P.x)**2+(e.y-P.y)**2,e]).filter(a=>a[0]<450*450).sort((a,b)=>a[0]-b[0]).slice(0,n).map(a=>a[1])}

function mv(e,dt,ex,ey,d){let s=e.s*(e.sl>0?.5:1),ux=ex/d,uy=ey/d;e.sl=(e.sl||0)-dt;const k=e.k;
 if(k=='b'){e.w=(e.w||0)+dt*5;const a=Math.sin(e.w)*.9,c=Math.cos(a),n=Math.sin(a),vx=ux*c-uy*n;uy=ux*n+uy*c;ux=vx;s*=1.3}
 else if(k=='d'){e.dt=(e.dt||2)-dt;if(e.dt<0){e.dt=e.ty==9?3:2+Math.random();e.ds=.5;e.dx=ux;e.dy=uy}if(e.ds>0){e.ds-=dt;ux=e.dx;uy=e.dy;s*=3.2}else s*=.4}
 else if(k=='s'){e.sc=(e.sc||1.5)-dt;if(e.sc<=0&&d<450){e.sc=2.2;EB.push({x:e.x,y:e.y,vx:ux*170,vy:uy*170,l:4})}if(d<230){ux=-ux;uy=-uy}else if(d<300)s=0}
 else if(k=='p'){e.dt=(e.dt||2)-dt;if(e.dt<0){e.dt=2.5;const a=Math.random()*6.283;e.x=P.x+Math.cos(a)*170;e.y=P.y+Math.sin(a)*170;sfx(500,.05)}s*=.5}
 e.x+=ux*s*dt;e.y+=uy*s*dt}

function ring(e,n,s,o){for(let i=0;i<n;i++){const a=o+i*6.283/n;EB.push({x:e.x,y:e.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:6})}}
function fan(e,n,sp,s){const a0=Math.atan2(P.y-e.y,P.x-e.x);for(let i=0;i<n;i++){const a=a0+(n>1?(i/(n-1)-.5)*sp:0);EB.push({x:e.x,y:e.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:6})}}

function bossAI(e,dt,lv){const en=e.ph==2,r=en?1.8:1;
 if(L==3){e.sa=(e.sa||0)+dt*2.4;e.sc=(e.sc||0)-dt;if(e.sc<=0){e.sc=en?.07:.11;const n=en?3:2;for(let j=0;j<n;j++){const a=e.sa+j*6.283/n;EB.push({x:e.x,y:e.y,vx:Math.cos(a)*150,vy:Math.sin(a)*150,l:6})}}return}
 if(L==4){e.tp-=dt;if(e.tp<=0){e.tp=en?2.5:4;const a=Math.random()*6.283;e.x=P.x+Math.cos(a)*230;e.y=P.y+Math.sin(a)*230;sh=6;sfx(300,.1);for(let i=0;i<2;i++)E.push({x:e.x+i*30,y:e.y,r:9,hp:14,mh:14,s:55,dm:10,c:lv.en[0],f:0,bh:0,sl:0,ty:0,k:'p'})}}
 e.cd-=dt;if(e.cd>0)return;e.cd=lv.bs/r;
 if(L==0)ring(e,lv.sh+(en?6:0),140,Math.random()*6);
 else if(L==1){fan(e,en?9:7,1.5,200);ring(e,10,110,0)}
 else if(L==2)ring(e,lv.sh+10,120,Math.random()*6);
 else{fan(e,en?7:5,1.2,210);ring(e,lv.sh,130,Math.random()*6)}}

let mT=null,mi=0,SR='home',rc=0;

function tone(f,d,v,ty){try{const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0005,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}

function mus(on){if(mT){clearInterval(mT);mT=null}if(!on||!S.set.music)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){return}
 const N=[0,3,7,10,12,10,7,3],B=[0,0,-2,-2,-4,-4,-2,-2],f=n=>110*Math.pow(2,n/12);
 mT=setInterval(()=>{if(!S.set.music||document.hidden)return;const v=S.set.vol*(st=='play'?.3:1)*.16,i=mi++;tone(f(24+N[i%8]+(Math.floor(i/16)%2?5:0)),.2,v,'square');if(i%2==0)tone(f(B[(i>>1)%8]),.36,v*1.6,'triangle')},220)}

function bg(ts){const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a0f2e');g.addColorStop(1,'#0b1f3a');cx.fillStyle=g;cx.fillRect(0,0,W,H);for(let i=0;i<46;i++){const x=((i*173)%W+Math.sin(ts/2000+i)*30+W)%W,y=H+20-((i*97+ts/(14+i%5*6))%(H+40));cx.fillStyle='hsla('+(i*47)%360+',80%,65%,.5)';cx.beginPath();cx.arc(x,y,2+i%4,0,7);cx.fill()}}

function msg(t,c){MS={t,c,l:2.4}}
function bonus(k){const a=Math.random()*6.283,d=k=='b'?140:90;BP.push({x:P.x+Math.cos(a)*d,y:P.y+Math.sin(a)*d,k,l:k=='b'?18:14});msg(k=='b'?'BOSS BLAST appeared! Grab it!':'SURVIVAL BONUS! Grab it: +50% HP',k=='b'?'#ffd54f':'#6dff9c');sfx(900,.3)}

function splash(){st='menu';ui('<div class="pnl" onclick="mus(1);home()" style="cursor:pointer"><div class="lg">\u2694\ufe0f</div><h1 class="tt">SURVIVOR RUSH</h1><p>Tap anywhere to start</p></div>')}

function homeOld(){st='menu';ui('<div class="pnl"><div class="lg">\u2694\ufe0f</div><h1 class="tt">SURVIVOR RUSH</h1><p>Survive the horde. Defeat 5 bosses.</p><button class="big" onclick="menu()">\u25b6 PLAY</button><br><button onclick="help()">How to play</button><button onclick="lbd()">Leaderboard</button><button onclick="SR=\'home\';settings()">Settings</button><small>v1.0 \u00b7 Progress saves on this device</small></div>')}

function help(){ui('<div class="pnl hp"><h1>How to play</h1><ul><li><b>Goal:</b> survive each level, then defeat its boss. Clear all 5 levels.</li><li><b>Move:</b> drag anywhere on the screen (phone/tablet) or use WASD / arrow keys. You shoot automatically.</li><li><b>Level up:</b> collect cyan gems, then pick 1 of 3 upgrades. Weapons and perks stack into your build.</li><li><b>Boss time:</b> in the last 30s before the boss you get 3 guns. When the boss arrives you get 5.</li><li><b>Boss Blast \u26a1</b> (levels 2-5): appears during boss fights. Grab it to take 50% off the boss health.</li><li><b>Survival Bonus +:</b> when you are low and swarmed during a boss fight, a green bonus appears: +50% HP.</li><li><b>Coins:</b> earned every run. Spend them on permanent upgrades in the Play menu.</li><li><b>Each level is different:</b> darkness, lava, ice and wind, each with its own enemies, boss and look. 30 levels in all.</li><li><b>Heroes and Hard mode:</b> buy extra heroes with coins. Beat level 5 to unlock Hard mode: tougher enemies and bosses, double coins.</li><li><b>Leaderboard:</b> set your name and your best scores are ranked online when available.</li><li><b>Pause:</b> tap the pause button or press P / Esc.</li></ul><button onclick="home()">Back</button></div>')}

function settings(){const r=(k,n)=>'<div class="sr"><span>'+n+'</span><button onclick="tg(\''+k+'\')">'+(S.set[k]?'ON':'OFF')+'</button></div>';
 ui('<div class="pnl"><h1>Settings</h1>'+r('music','Background music')+'<div class="sr"><span>Music volume</span><input type="range" min="0" max="100" value="'+S.set.vol*100+'" oninput="S.set.vol=this.value/100;sv()"></div>'+'<div class="sr"><span>Move speed <b id="sn">'+(S.set.sens||1).toFixed(1)+'x</b></span><input type="range" min="50" max="300" value="'+(S.set.sens||1)*100+'" oninput="sens(this.value)"></div>'+r('sfx','Sound effects')+r('shake','Screen shake')+r('vib','Vibration')+'<div class="sr"><span>Reset progress</span><button id="rst" onclick="rst()">Reset</button></div><button onclick="back()">Back</button></div>')}

function tg(k){S.set[k]=S.set[k]?0:1;sv();if(k=='music')mus(1);settings()}
function rst(){if(!rc){rc=1;$('rst').textContent='Tap to confirm';return}rc=0;S.coins=0;S.max=1;S.clr={};S.up={pow:0,vit:0,spd:0,grd:0};S.seen=0;S.hero=-1;S.own={};S.hclr={};S.best=[];sv();settings()}
function back(){rc=0;if(SR=='pause')pause();else home()}
function pause(){if(st=='play')st='pause';if(st!='pause')return;ui('<div class="pnl"><h1>Paused</h1><button class="big" onclick="resume()">Resume</button><br><button onclick="SR=\'pause\';settings()">Settings</button><button onclick="home()">Quit to menu</button></div>')}
function resume(){hide();st='play'}

addEventListener('keydown',e=>{if(e.key=='Escape'||e.key=='p'){if(st=='play')pause();else if(st=='pause')resume()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});

const PR=[200,400,700];function sens(v){S.set.sens=v/100;sv();if(P)stats();$('sn').textContent=(v/100).toFixed(1)+'x'+(v>=280?' EXTRA FAST':'')}let DB=null,UID=null;

try{if(window.claude)(async()=>{DB=await claude.use('db');const u=await claude.use('user');if(u)UID=await u.id()})().catch(()=>{})}catch(e){}

function hm(){HD=HD?0:1;menu()}
function hero(k){if(k<5)S.hero=-1;else if(S.own[k])S.hero=k;else if(S.coins>=PR[k-5]){S.coins-=PR[k-5];S.own[k]=1;S.hero=k;sfx(600)}sv();menu()}
function tot(){return S.best.reduce((a,b)=>a+(b||0),0)}
function sub(){try{if(DB&&UID&&S.nick)DB.collection('lb').doc(UID).set({n:S.nick,tot:tot(),u:Date.now()}).catch(()=>{})}catch(e){}}
function setNick(v){S.nick=v.replace(/[^\w ]/g,'').slice(0,14);sv()}

async function lbd(){ui('<div class="pnl"><h1>Leaderboard</h1><div class="sr"><span>Your name</span><input type="text" maxlength="14" value="'+S.nick+'" placeholder="Enter name" oninput="setNick(this.value)"></div><div id="lbl" class="hp"></div><h3>Your best scores</h3><div class="hp" id="mine"></div><button onclick="sub();lbd()">Save &amp; refresh</button><button onclick="menu()">Back</button></div>');
 $('mine').textContent='Total score '+tot()+' | Levels cleared '+Object.keys(S.clr).length+'/30';const _x=LV.map((l,i)=>l.n+': '+(S.best[i]||0)+(S.clr[4]?' | Hard: '+(S.best[i+5]||0):'')).join('  \u2022  ');
 const el=$('lbl');if(!DB){el.textContent='Online ranking is not available in this view. Your scores are saved on this device.';return}
 el.textContent='Loading...';
 try{const sn=await Promise.race([DB.collection('lb').orderBy('tot','desc').limit(20).get(),new Promise((_,r)=>setTimeout(r,8000))]);el.textContent='';if(sn.empty){el.textContent='No scores yet. Be the first!';return}
  const ol=document.createElement('ol');sn.docs.forEach(d=>{const x=d.data(),li=document.createElement('li');li.textContent=(x.n||'Player')+' - '+(x.tot||0);if(d.id===UID)li.style.fontWeight='900';ol.appendChild(li)});el.appendChild(ol)}
 catch(e){el.textContent='Could not load the leaderboard. Try again later.'}}

(()=>{const NM=['Mushroom Mire','Sunken Temple','Clockwork Foundry','Candy Canyon','Storm Peaks','Bone Desert','Mirror Maze','Toxic Swamp','Sky Islands','Neon Metropolis','Haunted Manor','Coral Abyss','Obsidian Fortress','Cyber Grid','Meteor Fields','Jade Gardens','Shadow Forest','Arctic Station','Ruby Mines','Ghost Ship','Thunder Plains','Dream Realm','Blood Moon','Starlight Gate','Final Throne'],BM=['Spore Mother','Tide Warden','Gear Tyrant','Gumdrop Giant','Thunder Roc','Bone Pharaoh','Mirror Twin','Bog Hydra','Cloud Serpent','Neon Samurai','Phantom Butler','Kraken Spawn','Obsidian Knight','Rogue Core','Meteor Colossus','Jade Dragon','Night Stalker','Frost Engine','Ruby Wyrm','Captain Specter','Storm Titan','Dream Weaver','Blood Moon Witch','Star Guardian','The Eternal King'],K=['w','b','d','s','p','r','t'],FX=['','dark','lava','ice','wind'],FN={'':'Open field',dark:'Darkness',lava:'Erupting lava',ice:'Slippery ice',wind:'Strong winds'},PN=['Bullet rings','Fans and rings','Dense rings','Spirals','Teleports and summons','Twin spirals','Bullet rain','Dash and rings','Sweeping fire','Cross streams'];
[0,1,2,3,4].forEach(i=>{LX[i].bp=i;LX[i].fx=['','dark','lava','ice',''][i]});LX[0].mv=1;
 for(let j=0;j<25;j++){const i=j+5,h=(i*53)%360,fx=FX[(i*3)%5],bp=(i*7)%10;
  LV.push({n:NM[j],bg:`hsl(${h},55%,8%)`,gr:`hsl(${h},45%,17%)`,en:[`hsl(${h},90%,65%)`,`hsl(${(h+60)%360},90%,65%)`,`hsl(${(h+120)%360},85%,72%)`],bo:`hsl(${(h+180)%360},100%,62%)`,dur:100+Math.min(j*2,40),bh:3300+j*150,sh:10+Math.floor(j*.4),bs:Math.max(1.8,2.2-j*.012)});
  LX.push({k:[K[i%5],K[(i+2)%6],i%3?'t':'d'],sd:[3,4,5,6,7,8,0][i%7],sr:i*.3,hz:fx=='lava'?Math.max(1.6,2.6-j*.03):0,fx,bp,mv:Math.floor(j/9)%3,tw:FN[fx]+'. '+PN[bp]+'.'});BN.push(BM[j])}})();

function bossAI2(e,dt,lv){const bp=LX[L].bp,en=e.ph==2,n=lv.sh+(en?4:0),sp=140+Math.min(L,20)*3;
 if(bp==3||bp==5||bp==8){e.sa=(e.sa||0)+dt*(bp==5?-2.4:2.4);e.sc=(e.sc||0)-dt;if(e.sc<=0){e.sc=en?.08:.12;const m=bp==5?4:bp==8?1:en?3:2,b0=bp==8?Math.atan2(P.y-e.y,P.x-e.x)+Math.sin(t*1.6)*.9:e.sa;for(let j=0;j<m;j++){const a=b0+j*6.283/m;EB.push({x:e.x,y:e.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,l:6})}}return}
 if(bp==4){e.tp=(e.tp||4)-dt;if(e.tp<=0){e.tp=en?2.8:4.2;const a=Math.random()*6.283;e.x=P.x+Math.cos(a)*230;e.y=P.y+Math.sin(a)*230;sh=6;sfx(300,.1);for(let i=0;i<2;i++)E.push({x:e.x+i*30,y:e.y,r:9,hp:14*(1+DL*.3),mh:14,s:55,dm:10,c:lv.en[0],f:0,bh:0,sl:0,ty:0,k:'p'})}}
 e.cd-=dt;if(e.cd>0)return;e.cd=lv.bs/(en?1.8:1);const o=Math.random()*6;
 if(bp==0||bp==7)ring(e,n,sp,o);
 else if(bp==1){fan(e,en?9:7,1.5,sp+60);ring(e,10,sp-30,0)}
 else if(bp==2)ring(e,n+10,sp-20,o);
 else if(bp==4){fan(e,en?7:5,1.2,sp+70);ring(e,n,sp-10,o)}
 else if(bp==6){for(let i=0;i<(en?14:10);i++)EB.push({x:P.x+(Math.random()-.5)*600,y:P.y-380,vx:0,vy:sp+40,l:5})}
 else if(bp==9){e.sa=(e.sa||0)+.5;for(let j=0;j<4;j++)for(let q=0;q<3;q++){const a=e.sa+j*1.5708;EB.push({x:e.x,y:e.y,vx:Math.cos(a)*(sp+q*25),vy:Math.sin(a)*(sp+q*25),l:6})}}}

let sel=0;
function tile(i,ok){return '<button class="tile'+(i==sel?' on':'')+'" '+(ok?'':'disabled')+' onclick="sel='+i+';menu()">'+(ok?i+1:'🔒')+(S.clr[i]?'<i>'+'★'.repeat(S.stars[i]||1)+(S.hclr[i]?'🔥':'')+'</i>':'')+'</button>'}
function det(){return '<div class="det"><b>'+(sel+1)+'. '+LV[sel].n+'</b><small>'+LX[sel].tw+'</small><small>Boss: '+BN[sel]+'</small></div><button class="big" onclick="go(sel)">▶ Play level '+(sel+1)+'</button>'}
function gift(){const y=new Date(Date.now()-864e5).toDateString();S.streak=S.day==y?S.streak+1:1;S.day=new Date().toDateString();S.coins+=40+Math.min(S.streak,7)*20;sv();sfx(900,.3);home()}

function home(){st='menu';const y=new Date(Date.now()-864e5).toDateString(),can=S.day!=new Date().toDateString(),nx=S.day==y?S.streak+1:1,cl=Object.keys(S.clr).length;
 ui('<div class="pnl"><div class="lg">⚔️</div><h1 class="tt">SURVIVOR RUSH</h1><p class="tag">30 levels · 30 bosses · endless fun</p>'+(can?'<button class="gift" onclick="gift()">🎁 Daily gift: +'+(40+Math.min(nx,7)*20)+' coins</button>':'<small>🔥 Day streak: '+S.streak+'. Come back tomorrow for a bigger gift!</small>')+'<button class="big" onclick="go(Math.min(S.max-1,29))">▶ '+(cl?'CONTINUE · Level '+Math.min(S.max,30):'PLAY')+'</button><br><button onclick="menu()">Levels &amp; Upgrades</button><button onclick="lbd()">Leaderboard</button><br><button onclick="help()">How to play</button><button onclick="SR=\'home\';settings()">Settings</button><div class="stats"><span>🪙 '+S.coins+'</span><span>✔ '+cl+'/30</span><span>🏆 '+tot()+'</span></div><small>v2.0</small></div>')}

const TY=[{r:10,hp:10,s:55,dm:8,x:1},{r:8,hp:6,s:95,dm:6,x:1},{r:17,hp:45,s:36,dm:14,x:4}];
const WP={bolt:['Bolt','Fires at the nearest enemy'],blade:['Spin Blades','Blades orbit around you'],nova:['Nova','Pulses damage all around you']};
const PS={might:['Might','+15% damage'],haste:['Haste','+12% attack speed'],magnet:['Magnet','+40% pickup range'],swift:['Swift','+8% move speed'],vigor:['Vigor','+30 max HP and heal']};
const UP={pow:['Power','+10% damage'],vit:['Vitality','+20 max HP'],spd:['Swiftness','+6% move speed'],grd:['Greed','+15% coins']};

let S={coins:0,max:1,clr:{},hclr:{},hero:-1,own:{},best:[],nick:'',day:'',streak:0,stars:{},up:{pow:0,vit:0,spd:0,grd:0}};
try{Object.assign(S,JSON.parse(localStorage.getItem('sr1')||'{}'))}catch(e){}
S.set=Object.assign({music:1,vol:.5,sfx:1,shake:1,vib:1,sens:1},S.set);function sv(){try{localStorage.setItem('sr1',JSON.stringify(S))}catch(e){}}

let ac;function sfx(f,t=.1,ty='triangle'){if(!S.set.sfx)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),v=ac.createGain();o.type=ty;o.frequency.value=f;v.gain.setValueAtTime(.12,ac.currentTime);v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+t);o.connect(v);v.connect(ac.destination);o.start();o.stop(ac.currentTime+t)}catch(e){}}

function ui(h){const u=$('ui');u.innerHTML=h;u.style.display='flex'}
function hide(){$('ui').style.display='none'}
const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');

function menu(){st='menu';sel=Math.min(sel,S.max-1);
 let h=`<div class="pnl"><h1>Survivor Rush</h1><p>Drag to move (or WASD). You attack automatically.</p><div class="co">🪙 ${S.coins}</div><h3>Levels</h3><div class="lv">`;
 LV.forEach((l,i)=>{const ok=i<S.max;if(1){h+=tile(i,ok);return}h+=`<button class="lc" ${ok?'':'disabled'} onclick="go(${i})">${i+1}. ${l.n}${S.clr[i]?' ✔':''}${ok?'':' 🔒'}<small>${LX[i].tw}<br>${CH[i].n}: ${CH[i].t}</small></button>`});
 h+='</div>'+det()+(S.clr[4]?'<button onclick="hm()">🔥 Hard mode: '+(HD?'ON':'OFF')+'<small>Tougher enemies and bosses, double coins</small></button>':'')+'<h3>Hero</h3><button class="lc" onclick="hero(-1)">'+(S.hero<5?'✔ ':'')+'Level hero (auto)</button>';
 for(let k=5;k<8;k++){const c=CH[k];h+='<button class="lc" onclick="hero('+k+')">'+(S.hero==k?'✔ ':'')+c.n+(S.own[k]?'':' 🪙 '+PR[k-5])+'<small>'+c.t+'</small></button>'}
 h+='<h3>Permanent upgrades</h3>';
 for(const k in UP){const n=S.up[k],c=30+n*30;h+=`<div class="sr"><span>${UP[k][0]} Lv${n}<small>${UP[k][1]}</small></span><button onclick="buy('${k}')" ${n>=15||S.coins<c?'disabled':''}>${n>=15?'MAX':'🪙 '+c}</button></div>`}
 ui(h+'<button onclick="home()">\u2190 Home</button></div>')}

function buy(k){const c=30+S.up[k]*30;if(S.coins>=c&&S.up[k]<15){S.coins-=c;S.up[k]++;sv();sfx(600);menu()}}

let P,E,G,BU,EB,PA,NV,HZ=[],hzt=2,BP=[],bt=0,bn=0,hn=0,hc=0,MS=null,HD=0,HI=0,DL=0,stars=0,t,kills,L,st='menu',boss,sh=0,sp=0,OPT=[],jt=null;

const keys={};addEventListener('keydown',e=>keys[e.key.toLowerCase()]=1);addEventListener('keyup',e=>delete keys[e.key.toLowerCase()]);

cv.addEventListener('pointerdown',e=>{if(st=='play'&&e.clientX>W-56&&e.clientY<52){pause();return}jt={sx:e.clientX,sy:e.clientY,x:e.clientX,y:e.clientY,id:e.pointerId}});
cv.addEventListener('pointermove',e=>{if(jt&&e.pointerId===jt.id){jt.x=e.clientX;jt.y=e.clientY}});
addEventListener('pointerup',()=>jt=null);addEventListener('pointercancel',()=>jt=null);

function stats(){const p=P.ps,u=S.up;P.mhp=100+u.vit*20+(p.vigor||0)*30;P.spd=150*(1+.06*u.spd+.08*(p.swift||0));P.dm=(1+.1*u.pow)*(1+.15*(p.might||0));P.rt=1+.12*(p.haste||0);P.mg=70*(1+.4*(p.magnet||0));const c=CH[HI];P.mg*=c.mg||1;P.dm*=c.dm||1;P.mhp+=c.hp||0;P.rt*=c.rt||1;P.spd*=c.sp||1;P.spd*=S.set.sens||1}

function go(i){L=i;HI=S.hero>=5&&S.own[S.hero]?S.hero:i%5;DL=i<5?i:4+(i-4)*.22;P={x:0,y:0,hp:100,xp:0,lv:1,need:8,w:{bolt:1},ps:{},inv:0,cd:{bolt:0,nova:1},ang:0};stats();P.hp=P.mhp;
 E=[];G=[];BU=[];EB=[];PA=[];NV=[];HZ=[];hzt=2;BP=[];bt=0;bn=0;hn=0;hc=0;MS=HD?{t:'HARD MODE',c:'#ff5252',l:2.4}:null;t=0;kills=0;boss=null;sp=0;sh=0;hide();st='play'}

function spawn(){const lv=LV[L],a=Math.random()*6.283,d=Math.max(W,H)/Z*.6+40,r=Math.random();
 const ty=(r<.1+Math.min(L,10)*.02&&t>25)?2:r<.45?1:0,T=TY[ty],k=(1+DL*.5+t/110)*(HD?1.6:1);
 E.push({x:P.x+Math.cos(a)*d,y:P.y+Math.sin(a)*d,r:T.r,hp:T.hp*k,mh:T.hp*k,s:T.s*(1+DL*.04),dm:(T.dm+DL*1.5)*(HD?1.3:1),c:lv.en[ty],f:0,bh:0,sl:0,ty,k:LX[L].k[ty]})}

function spawnBoss(){const lv=LV[L];boss={x:P.x+Math.min(W,H)/Z*.7,y:P.y,r:38+(L%5)*5,hp:lv.bh*(HD?1.8:1),mh:lv.bh*(HD?1.8:1),s:48+Math.min(L,12)*5,dm:18,c:lv.bo,f:0,bh:0,ty:9,cd:2,sm:5,ph:1,tp:4,sl:0,k:['','d','p'][LX[L].mv|0]};E.push(boss);msg('BOSS: '+BN[L],'#ff5252');bt=0;sfx(80,.6,'sawtooth');sh=14}

function near(){let b=null,bd=450*450;for(const e of E){const d=(e.x-P.x)**2+(e.y-P.y)**2;if(d<bd){bd=d;b=e}}return b}

function hurt(d){if(P.inv>0)return;P.hp-=d;P.inv=.45;sh=8;if(S.set.vib&&navigator.vibrate)navigator.vibrate(30);sfx(140,.12,'square');if(P.hp<=0)fin(false)}

function die(e){kills++;for(let i=0;i<(e.ty==9?40:6);i++)PA.push({x:e.x,y:e.y,vx:(Math.random()-.5)*260,vy:(Math.random()-.5)*260,l:.5,c:e.c});
 if(e.ty==9){fin(true);return}G.push({x:e.x,y:e.y,v:TY[e.ty].x});sfx(220+Math.random()*80,.05)}

function upd(dt){const lv=LV[L];t+=dt;
 let dx=0,dy=0;if(keys.a||keys.arrowleft)dx--;if(keys.d||keys.arrowright)dx++;if(keys.w||keys.arrowup)dy--;if(keys.s||keys.arrowdown)dy++;
 if(jt){const ax=jt.x-jt.sx,ay=jt.y-jt.sy,m=Math.hypot(ax,ay);if(m>6){const f=Math.min(1,m/50);dx=ax/m*f;dy=ay/m*f}}
 const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}
 const kk=LX[L].fx=='ice'?2.2:30;P.vx=(P.vx||0)+(dx*P.spd-(P.vx||0))*Math.min(1,kk*dt);P.vy=(P.vy||0)+(dy*P.spd-(P.vy||0))*Math.min(1,kk*dt);P.x+=P.vx*dt;P.y+=P.vy*dt;if(LX[L].fx=='wind'){P.x+=Math.cos(t*.5)*45*dt;P.y+=Math.sin(t*.5)*45*dt}P.inv-=dt;sh*=S.set.shake?.88:0;
 sp-=dt;if(sp<=0){sp=Math.max(.14,.75-t/160-DL*.04)*(boss?2:1)*(HD?.8:1);const n=1+(t>45)+(L>1)+(t>90);for(let i=0;i<n&&E.length<230;i++)spawn()}
 if(!boss&&t>=lv.dur)spawnBoss();
 if(LX[L].hz){hzt-=dt;if(hzt<=0){const lava=1;hzt=LX[L].hz/(boss&&lava?2:1);const a=Math.random()*6.283,r=Math.random()*200;HZ.push({x:P.x+Math.cos(a)*r,y:P.y+Math.sin(a)*r,r:lava?65:130,l:lava?1.3:4,m:lava?1.3:4})}}
 for(const z of HZ){z.l-=dt;const d=Math.hypot(P.x-z.x,P.y-z.y)||1;if(1){if(z.l<=0&&d<z.r){hurt(16);z.r=0}}else if(d<z.r){P.x+=(z.x-P.x)/d*85*dt;P.y+=(z.y-P.y)/d*85*dt;if(d<26)hurt(8)}}
 HZ=HZ.filter(z=>z.l>0&&z.r>0);
 if(MS){MS.l-=dt;if(MS.l<=0)MS=null}
 if(boss&&boss.hp>0){bt+=dt;hc-=dt;if(L>=1&&bn<3&&bt>[6,30,60][bn]){bn++;bonus('b')}let sw=0;for(const e of E)if(e.ty!=9&&(e.x-P.x)**2+(e.y-P.y)**2<170*170)sw++;if(hn<3&&hc<=0&&P.hp<P.mhp*.45&&sw>=5){hn++;hc=25;bonus('h')}}
 for(const b of BP){b.l-=dt;if(Math.hypot(b.x-P.x,b.y-P.y)<36){b.l=0;if(b.k=='b'){if(boss&&boss.hp>0){boss.hp-=boss.mh*.5;boss.f=.4;sh=18;msg('BOSS BLAST! -50% boss health','#ffd54f');sfx(60,.6,'sawtooth');for(let i=0;i<40;i++)PA.push({x:boss.x,y:boss.y,vx:(Math.random()-.5)*420,vy:(Math.random()-.5)*420,l:.6,c:'#ffd54f'})}}else{P.hp=Math.min(P.mhp,P.hp+P.mhp*.5);msg('+50% HP','#6dff9c');sfx(1000,.3)}}}
 BP=BP.filter(b=>b.l>0);
 const w=P.w;
 if(w.bolt){P.cd.bolt-=dt*P.rt;if(P.cd.bolt<=0){const tg=near();if(tg){const l=w.bolt;P.cd.bolt=Math.max(.2,.7-l*.07);const n=Math.max(1+(l>=3)+(l>=5),boss?5:t>=lv.dur-30?3:1),tl=nearN(n);
  for(let i=0;i<n;i++){const q=tl[i%tl.length],aa=Math.atan2(q.y-P.y,q.x-P.x)+(i>=tl.length?(i%2?.07:-.07):0);BU.push({x:P.x,y:P.y,vx:Math.cos(aa)*430,vy:Math.sin(aa)*430,d:(8+l*3.5)*P.dm,l:1.4,p:(l>=4?3:2)+(CH[HI].pr||0),r:CH[HI].br||9,sl:!!CH[HI].sl,hm:!!CH[HI].hm,h:new Set()})}}}}
 const bp=[];if(w.blade){const l=w.blade,n=Math.min(7,1+l);P.ang+=dt*3.2*P.rt;for(let i=0;i<n;i++){const a=P.ang+i*6.283/n;bp.push({x:P.x+Math.cos(a)*(55+l*4),y:P.y+Math.sin(a)*(55+l*4)})}}
 if(w.nova){P.cd.nova-=dt*P.rt;if(P.cd.nova<=0){const l=w.nova,R=80+l*18;P.cd.nova=Math.max(1,3-l*.35);NV.push({x:P.x,y:P.y,R,l:.3});sfx(160,.2);
  for(const e of E)if((e.x-P.x)**2+(e.y-P.y)**2<(R+e.r)**2){e.hp-=(14+l*6)*P.dm;e.f=.08}}}
 for(const b of BU){if(b.hm){const q=near();if(q){const a=Math.atan2(q.y-b.y,q.x-b.x),c=Math.atan2(b.vy,b.vx),df=Math.atan2(Math.sin(a-c),Math.cos(a-c))*Math.min(1,dt*6);b.vx=Math.cos(c+df)*430;b.vy=Math.sin(c+df)*430}}b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;for(const e of E){if(b.p>0&&!b.h.has(e)&&(e.x-b.x)**2+(e.y-b.y)**2<(e.r+b.r)**2){e.hp-=b.d;e.f=.08;if(b.sl)e.sl=1.5;b.h.add(e);b.p--}}}
 BU=BU.filter(b=>b.l>0&&b.p>0);
 const bd=w.blade?(5+w.blade*2.5)*P.dm:0;
 for(const e of E){e.f-=dt;e.bh-=dt;const ex=P.x-e.x,ey=P.y-e.y,d=Math.hypot(ex,ey)||1;mv(e,dt,ex,ey,d);
  if(e.bh<=0)for(const q of bp)if((e.x-q.x)**2+(e.y-q.y)**2<(e.r+9)**2){e.hp-=bd;e.f=.08;e.bh=.35;break}
  if(d<e.r+16)hurt(e.dm);
  if(e.ty==9){if(e.ph==1&&e.hp<e.mh/2){e.ph=2;e.s*=1.4;msg('BOSS ENRAGED!','#ff5252');sh=14;sfx(70,.5,'sawtooth')}
   bossAI2(e,dt,lv);
   }}
 for(const b of EB){b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;if((b.x-P.x)**2+(b.y-P.y)**2<22*22){hurt(12);b.l=0}}
 EB=EB.filter(b=>b.l>0);
 for(const g of G){const ex=P.x-g.x,ey=P.y-g.y,d=Math.hypot(ex,ey)||1;if(d<P.mg){g.x+=ex/d*320*dt;g.y+=ey/d*320*dt}if(d<20){P.xp+=g.v;g.v=0;sfx(700,.04)}}
 G=G.filter(g=>g.v>0);
 for(const p of PA){p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt}PA=PA.filter(p=>p.l>0).slice(-300);
 for(const n of NV)n.l-=dt;NV=NV.filter(n=>n.l>0);
 const al=[];for(const e of E){if(e.hp>0)al.push(e);else die(e)}E=al;
 if(st=='play')chk()}

function chk(){if(P.xp<P.need)return;P.xp-=P.need;P.lv++;P.need=4+P.lv*4;sfx(880,.25);
 const o=[];for(const k in WP){const l=P.w[k]||0;if(l<5)o.push({t:'w',k,n:(l?WP[k][0]+' Lv'+(l+1):'NEW: '+WP[k][0]),d:WP[k][1]})}
 for(const k in PS){const l=P.ps[k]||0;if(l<5)o.push({t:'p',k,n:PS[k][0]+' Lv'+(l+1),d:PS[k][1]})}
 o.push({t:'h',k:'h',n:'Heal',d:'Restore 40% of your HP'});
 o.sort(()=>Math.random()-.5);OPT=o.slice(0,3);st='pick';
 ui(`<div class="pnl"><h1>Level up!</h1><p>Choose an upgrade</p>${OPT.map((x,i)=>`<button class="cd" onclick="pick(${i})">${x.n}<small>${x.d}</small></button>`).join('')}</div>`)}

function pick(i){const o=OPT[i];if(o.t=='w')P.w[o.k]=(P.w[o.k]||0)+1;else if(o.t=='p')P.ps[o.k]=(P.ps[o.k]||0)+1;else P.hp=Math.min(P.mhp,P.hp+P.mhp*.4);
 stats();if(o.k=='vigor')P.hp=Math.min(P.mhp,P.hp+30);hide();st='play';chk()}

function fin(win){if(st=='end')return;st='end';const g=Math.floor((kills*.35*(1+.15*S.up.grd)+(win?30+L*20:0))*(HD?2:1)),sc=kills*10+(win?500*(L+1)*(HD?2:1):0),bi=L+(HD?30:0),nb=sc>(S.best[bi]||0);S.coins+=g;if(win){const sr=P.hp>P.mhp*.66?3:P.hp>P.mhp*.33?2:1;stars=sr;S.stars[L]=Math.max(S.stars[L]||0,sr)}else stars=0;sel=Math.min(win?L+1:L,29);if(nb){S.best[bi]=sc;sub()}
 if(win){S.clr[L]=1;if(HD)S.hclr[L]=1;S.max=Math.max(S.max,Math.min(30,L+2))}sv();sfx(win?1000:100,.6);
 ui(`<div class="pnl"><h1>${win?'Level cleared!':'You fell'}</h1><p>Kills ${kills} · Time ${fmt(t)}${HD?' - HARD':''}</p><p>${win?'★'.repeat(stars)+'☆'.repeat(3-stars):''}</p><p>Score <b>${sc}</b>${nb?' - New best!':''}</p><div class="co">+🪙 ${g}</div>${win&&L<29?`<button onclick="go(${L+1})">Next level</button>`:''}${win&&L==29?'<p>You beat all 30 levels! Legend!</p>':''}<button onclick="go(${L})">${win?'Replay':'Retry'}</button><button onclick="lbd()">Leaderboard</button><button onclick="menu()">Menu</button></div>`)}

function draw(){const lv=LV[L],ox=W/2-P.x*Z+(Math.random()-.5)*sh,oy=H/2-P.y*Z+(Math.random()-.5)*sh;
 cx.fillStyle=lv.bg;cx.fillRect(0,0,W,H);cx.strokeStyle=lv.gr;cx.lineWidth=1;cx.beginPath();
 const gz=70*Z;for(let x=ox%gz;x<W;x+=gz){cx.moveTo(x,0);cx.lineTo(x,H)}for(let y=oy%gz;y<H;y+=gz){cx.moveTo(0,y);cx.lineTo(W,y)}cx.stroke();
 cx.save();cx.translate(ox,oy);cx.scale(Z,Z);
 for(const z of HZ){if(1){cx.fillStyle='rgba(255,90,0,'+(.2+(1-z.l/z.m)*.45)+')';cx.beginPath();cx.arc(z.x,z.y,z.r,0,7);cx.fill()}else{cx.strokeStyle='#d36bff';cx.lineWidth=4;cx.beginPath();cx.arc(z.x,z.y,z.r*(.6+.4*Math.sin(t*6)),0,7);cx.stroke();cx.fillStyle='#000';cx.beginPath();cx.arc(z.x,z.y,22,0,7);cx.fill()}}
 for(const b of BP){const p=1+.15*Math.sin(t*8),c=b.k=='b'?'#ffd54f':'#6dff9c';cx.globalAlpha=b.l<4&&Math.floor(t*8)%2?.4:1;cx.fillStyle=c;cx.beginPath();cx.arc(b.x,b.y,22*p,0,7);cx.fill();cx.fillStyle='#000';cx.font='bold 22px sans-serif';cx.textAlign='center';cx.fillText(b.k=='b'?'\u26a1':'+',b.x,b.y+8);cx.strokeStyle=c;cx.lineWidth=3;cx.beginPath();cx.arc(b.x,b.y,34*p,0,7);cx.stroke();cx.globalAlpha=1}
 cx.fillStyle='#5ef0ff';for(const g of G){cx.beginPath();cx.arc(g.x,g.y,4,0,7);cx.fill()}
 for(const n of NV){const k=1-n.l/.3;cx.strokeStyle=`rgba(255,255,255,${n.l/.3})`;cx.lineWidth=5;cx.beginPath();cx.arc(n.x,n.y,n.R*k,0,7);cx.stroke()}
 for(const e of E){cx.fillStyle=e.f>0?'#fff':e.c;shp(e.x,e.y,e.r,LX[L].sd,LX[L].sr);
  const a=Math.atan2(P.y-e.y,P.x-e.x);cx.fillStyle='#000a';cx.beginPath();cx.arc(e.x+Math.cos(a)*e.r*.35,e.y+Math.sin(a)*e.r*.35,e.r*.33,0,7);cx.fill();
  if(e.ty==9){cx.strokeStyle=e.ph==2?'#ff2e2e':'#fff';cx.lineWidth=4;cx.beginPath();cx.arc(e.x,e.y,e.r+5,0,7);cx.stroke()}}
 cx.fillStyle='#ff5252';for(const b of EB){cx.beginPath();cx.arc(b.x,b.y,6,0,7);cx.fill()}
 cx.fillStyle=CH[HI].bc||'#fff';for(const b of BU){cx.beginPath();cx.arc(b.x,b.y,b.r,0,7);cx.fill()}
 if(P.w.blade){const l=P.w.blade,n=Math.min(7,1+l);cx.fillStyle='#ffd54f';for(let i=0;i<n;i++){const a=P.ang+i*6.283/n;cx.beginPath();cx.arc(P.x+Math.cos(a)*(55+l*4),P.y+Math.sin(a)*(55+l*4),9,0,7);cx.fill()}}
 for(const p of PA){cx.globalAlpha=Math.max(0,p.l*2);cx.fillStyle=p.c;cx.fillRect(p.x-2,p.y-2,4,4)}cx.globalAlpha=1;
 cx.globalAlpha=P.inv>0&&Math.floor(t*20)%2?.4:1;cx.fillStyle=CH[HI].c;shp(P.x,P.y,19,CH[HI].sd,CH[HI].r);cx.fillStyle='#fff';shp(P.x,P.y,8,CH[HI].sd,CH[HI].r);cx.globalAlpha=1;
 cx.restore();
 if(LX[L].fx=='dark'){const g=cx.createRadialGradient(W/2,H/2,170*Z,W/2,H/2,330*Z);g.addColorStop(0,'rgba(5,6,25,0)');g.addColorStop(1,'rgba(5,6,25,.94)');cx.fillStyle=g;cx.fillRect(0,0,W,H)}
 cx.save();cx.scale(hs,hs);const w_=W,h_=H;{const W=w_/hs,H=h_/hs;const T=46;cx.fillStyle='#0008';cx.fillRect(14,T,140,12);cx.fillStyle='#ff4f7b';cx.fillRect(14,T,140*Math.max(0,P.hp/P.mhp),12);
 cx.fillStyle='#fff';cx.font='bold 14px sans-serif';cx.textAlign='left';cx.fillText('Lv '+P.lv+'  ·  Stage '+(L+1),14,T+30);
 cx.textAlign='right';cx.fillText('Kills '+kills,W-14,T+10);cx.textAlign='center';cx.font='bold 20px sans-serif';
 if(boss&&boss.hp>0){cx.fillStyle='#0008';cx.fillRect(W/2-120,T+36,240,12);cx.fillStyle=boss.ph==2?'#ff2e2e':lv.bo;cx.fillRect(W/2-120,T+36,240*boss.hp/boss.mh,12);cx.fillStyle='#fff';cx.font='bold 14px sans-serif';cx.fillText(BN[L]+(boss.ph==2?' (ENRAGED)':''),W/2,T+30)}
 else cx.fillText(boss?'':fmt(Math.max(0,lv.dur-t))+' until boss',W/2,T+10);
 if(boss||t>=lv.dur-30){cx.fillStyle='#ffd54f';cx.font='bold 15px sans-serif';cx.fillText(boss?'5 GUNS':'3 GUNS',W/2,T+66)}
 if(MS){cx.globalAlpha=Math.min(1,MS.l);cx.fillStyle=MS.c;cx.font='bold 22px sans-serif';cx.textAlign='center';cx.fillText(MS.t,W/2,H*.3);cx.globalAlpha=1}
 if(!S.seen){cx.fillStyle='#fff';cx.font='bold 16px sans-serif';cx.textAlign='center';cx.fillText('Drag or use WASD to move. You shoot automatically!',W/2,H*.7);if(t>6){S.seen=1;sv()}}
 cx.fillStyle='#0008';cx.fillRect(0,H-10,W,10);cx.fillStyle='#5ef0ff';cx.fillRect(0,H-10,W*P.xp/P.need,10);
 }cx.restore();cx.fillStyle='#0008';cx.fillRect(W-50,8,38,38);cx.fillStyle='#fff';cx.fillRect(W-40,17,6,20);cx.fillRect(W-28,17,6,20);if(jt){cx.strokeStyle='#fff6';cx.lineWidth=3;cx.beginPath();cx.arc(jt.sx,jt.sy,50,0,7);cx.stroke();cx.fillStyle='#fff6';cx.beginPath();cx.arc(jt.sx+Math.max(-50,Math.min(50,jt.x-jt.sx)),jt.sy+Math.max(-50,Math.min(50,jt.y-jt.sy)),20,0,7);cx.fill()}}

let lt=0;function lp(ts){const dt=Math.min(.05,(ts-lt)/1000||0);lt=ts;if(st=='play')upd(dt);
 if(P&&st!='menu')draw();else bg(ts);requestAnimationFrame(lp)}

splash();requestAnimationFrame(lp);

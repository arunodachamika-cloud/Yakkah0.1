(()=>{"use strict";
const canvas=document.getElementById("world"),c=canvas.getContext("2d",{alpha:false,desynchronized:true});
const $=id=>document.getElementById(id);
const I={title:$("titleScreen"),pause:$("pauseScreen"),inventory:$("inventoryScreen"),settings:$("settingsScreen"),defeat:$("defeatScreen"),victory:$("victoryScreen")};
const ACTS=[
 {roman:"I",name:"KALYANI-NADI",subtitle:"THE FLOODED RUINS",objective:"Break the corrupted Naga crystal",boss:"VAJRA-DANTA",phase:"STORM TIDE",ground:"#263a3b",mist:"#8da8a5",accent:"#7bb8c2",enemy:"Naga Sentinel"},
 {roman:"II",name:"ARITTHA-GIRI",subtitle:"THE MIST LABYRINTH",objective:"Find the Deva astrologer's lost seal",boss:"THE VEIL SEER",phase:"MIRROR ILLUSION",ground:"#283a34",mist:"#b5c8b1",accent:"#9ad9b6",enemy:"Mist Wraith"},
 {roman:"III",name:"SUMANA-KUTA",subtitle:"THE WIND FURNACES",objective:"Defend Kuveni's ancient forge",boss:"KORVATH THE ASHEN",phase:"FORGE SIEGE",ground:"#49352b",mist:"#bc7951",accent:"#f0a15c",enemy:"Raksha Raider"},
 {roman:"IV",name:"ALAKAMANDAWA",subtitle:"THE BROKEN SKY FORTRESS",objective:"Reach Kaala-Nemi's inner sanctum",boss:"THE EIGHTEEN-FACED",phase:"MASK OF DREAD",ground:"#33333a",mist:"#9a8c9f",accent:"#d2a4e2",enemy:"Corrupted Guard"},
 {roman:"V",name:"LANKA-NAGARA",subtitle:"THE GEOTHERMAL CORE",objective:"Stop the Dandu-Monara awakening",boss:"KAALA-NEMI",phase:"MAHA-KOLA ASCENDANT",ground:"#382a28",mist:"#bd6b4c",accent:"#ff9b56",enemy:"Black-Mist Revenant"}
];
let W=0,H=0,dpr=1,quality="balanced",state="title",last=0,now=0,stage=0,stageKills=0,toastId=0;
let soundOn=true,shakeOn=true,audio=null,save={stage:0,embers:0,weapon:1,maxHp:100,unlocked:0};
let camera={x:0,y:0,shake:0};
let p={x:0,y:0,hp:100,maxHp:100,rage:0,face:1,attack:0,attackCd:0,dash:0,invuln:0,mask:0,maskTime:0,skill:[0,0,0],combo:0,comboTime:0,anim:0};
let boss={x:0,y:0,hp:180,max:180,alive:true,phase:0,attack:0,windup:0,hit:0};
let enemies=[],shots=[],particles=[],embers=[],floating=[],decor=[];
let stick={x:0,y:0,pointer:null},keys={},attackHeld=false,autoSave=0;
function resize(){dpr=Math.min(devicePixelRatio||1,quality==="ultra"?1.65:quality==="high"?1.5:quality==="balanced"?1.25:1);W=innerWidth;H=innerHeight;canvas.width=Math.floor(W*dpr);canvas.height=Math.floor(H*dpr);c.setTransform(dpr,0,0,dpr,0,0);if(!p.x){p.x=W*.43;p.y=H*.57}placeBoss();buildDecor()}
function placeBoss(){boss.x=W*.76;boss.y=H*.48}
function buildDecor(){decor=[];let count=quality==="low"?12:quality==="balanced"?24:quality==="high"?42:64;for(let i=0;i<count;i++){decor.push({x:Math.random()*W,y:H*(.3+Math.random()*.58),s:.5+Math.random()*1.2,type:i%5})}}
addEventListener("resize",resize);resize();
function showToast(t){let el=$("toast");el.textContent=t;el.classList.add("show");clearTimeout(toastId);toastId=setTimeout(()=>el.classList.remove("show"),1800)}
function showPanel(which){Object.values(I).forEach(x=>x.classList.add("hidden"));if(which)I[which].classList.remove("hidden")}
function hideAll(){Object.values(I).forEach(x=>x.classList.add("hidden"))}
function saveGame(){save.stage=stage;save.embers=save.embers||0;save.weapon=save.weapon||1;save.maxHp=p.maxHp;save.unlocked=Math.max(save.unlocked||0,stage);try{localStorage.setItem("yakkha-advanced-save",JSON.stringify(save))}catch(e){}}
function loadGame(){try{let s=JSON.parse(localStorage.getItem("yakkha-advanced-save")||"null");if(s)save={...save,...s}}catch(e){}}
function startGame(fromSave){loadGame();stage=fromSave?Math.min(save.stage,4):0;if(!fromSave)save={stage:0,embers:0,weapon:1,maxHp:100,unlocked:0};p.maxHp=save.maxHp||100;p.hp=p.maxHp;p.rage=0;p.x=W*.42;p.y=H*.58;startStage();hideAll();state="play";$("continueGame").style.display=save.unlocked>0||save.stage>0?"block":"none";showToast("KIRA · THE ASH-MARKED EXILE")}
function startStage(){let a=ACTS[stage];p.hp=p.maxHp;p.rage=0;p.maskTime=0;p.skill=[0,0,0];p.attack=0;p.dash=0;boss.max=180+stage*65;boss.hp=boss.max;boss.alive=true;boss.phase=0;boss.attack=100;boss.windup=0;placeBoss();enemies=[];shots=[];particles=[];embers=[];stageKills=0;for(let i=0;i<4;i++)spawnEnemy(true);$("actNo").textContent=a.roman;$("stageTitle").textContent=a.name;$("objectiveText").textContent=a.objective;$("bossName").textContent=a.boss;$("bossPhase").textContent=a.phase;$("bossPanel").classList.remove("hidden");$("bossFill").style.width="100%";$("maskStatus").textContent="Maru-Raksha · Dormant";updateHud();saveGame()}
function spawnEnemy(initial=false){let a=ACTS[stage],edge=Math.random()>.5?W*.12:W*.86;enemies.push({x:initial?W*(.2+Math.random()*.5):edge,y:H*(.42+Math.random()*.4),hp:35+stage*8,max:35+stage*8,attack:50+Math.random()*50,hit:0,kind:Math.floor(Math.random()*3),speed:.35+Math.random()*.2})}
function sound(freq=180,dur=.08,type="sine",vol=.04){if(!soundOn)return;try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();let o=audio.createOscillator(),g=audio.createGain();o.type=type;o.frequency.value=freq;g.gain.value=vol;o.connect(g);g.connect(audio.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+dur);o.stop(audio.currentTime+dur)}catch(e){}}
function particle(x,y,color,n=8,power=3){let amount=quality==="low"?Math.ceil(n*.45):quality==="balanced"?n:Math.ceil(n*1.25);for(let i=0;i<amount;i++){let a=Math.random()*Math.PI*2,s=Math.random()*power;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:20+Math.random()*28,max:48,color,size:1+Math.random()*3})}}
function addFloating(x,y,text,color="#ffe0a4"){floating.push({x,y,text,color,life:55})}
function damageEnemy(e,d){e.hp-=d;e.hit=8;particle(e.x,e.y-20,ACTS[stage].accent,8,4);addFloating(e.x,e.y-35,"-"+d);if(e.hp<=0){save.embers+=8+stage*2;stageKills++;particle(e.x,e.y,"#e5ae65",16,4);for(let i=0;i<2;i++)embers.push({x:e.x+(Math.random()-.5)*20,y:e.y,life:180})}}
function attack(){if(state!=="play"||p.attackCd>0)return;p.attack=18;p.attackCd=24;p.combo=(p.combo%4)+1;p.comboTime=38;p.rage=Math.min(100,p.rage+4);sound(130+p.combo*30,.07,"sawtooth",.025);let range=85+(p.combo===4?22:0),dmg=(12+p.combo*3)*(save.weapon||1);for(let e of enemies){if(Math.hypot(e.x-p.x,e.y-p.y)<range)damageEnemy(e,dmg)}if(boss.alive&&Math.hypot(boss.x-p.x,boss.y-p.y)<125){boss.hp-=p.maskTime>0?14:dmg*.6;boss.hit=9;p.rage=Math.min(100,p.rage+4);particle(boss.x,boss.y-30,"#ffd18a",12,5);sound(90,.12,"triangle",.05)}}
function useAction(a){if(state!=="play")return;
 if(a==="attack"){attack();return}
 if(a==="dash"&&p.dash<=0){p.dash=45;p.invuln=22;p.x+=p.face*100;p.rage=Math.min(100,p.rage+5);particle(p.x,p.y,ACTS[stage].accent,18,5);sound(240,.09,"triangle")}
 if(a==="forge"&&p.skill[0]<=0){p.skill[0]=230;for(let i=0;i<8;i++)particle(p.x+p.face*(i*22+25),p.y,"#ff8a42",8,5);for(let e of enemies)if(Math.abs(e.x-p.x)<205&&Math.sign(e.x-p.x)===p.face)damageEnemy(e,27);if(boss.alive&&Math.abs(boss.x-p.x)<230)boss.hp-=19;p.rage=Math.min(100,p.rage+13);sound(75,.25,"sawtooth")}
 if(a==="drone"&&p.skill[1]<=0){p.skill[1]=300;for(let i=0;i<18;i++){let ang=i*Math.PI/9;shots.push({x:p.x,y:p.y-35,vx:Math.cos(ang)*2.5,vy:Math.sin(ang)*2.5,life:65,friend:true})}showToast("YANTRA-CHAKRA DEPLOYED");sound(440,.16,"sine")}
 if(a==="vajra"&&p.skill[2]<=0){p.skill[2]=190;let target=boss.alive?boss:enemies[0];if(target){p.x=target.x+(p.x<target.x?-50:50);p.y=target.y+18;particle(p.x,p.y,"#78dfff",25,7);if(target===boss)boss.hp-=25;else damageEnemy(target,35)}p.rage=Math.min(100,p.rage+15);sound(650,.12,"triangle")}
 if(a==="mask"){if(p.rage>=100){p.rage=0;p.maskTime=480;p.hp=Math.min(p.maxHp,p.hp+15);$("maskStatus").textContent="Maru-Raksha · Awakened";showToast("MARU-RAKSHA · ANCESTRAL FURY");sound(95,.4,"sawtooth",.06)}else showToast("ANCESTRAL RAGE IS NOT FULL")}
}
function update(dt){if(state!=="play")return;let s=Math.min(2.4,dt/16.67);now+=dt;
 let ix=stick.x,iy=stick.y;if(keys.ArrowLeft||keys.a)ix=-1;if(keys.ArrowRight||keys.d)ix=1;if(keys.ArrowUp||keys.w)iy=-1;if(keys.ArrowDown||keys.s)iy=1;let l=Math.hypot(ix,iy);if(l>.08){ix/=Math.max(1,l);iy/=Math.max(1,l);p.x+=ix*2.5*s;p.y+=iy*2*s;if(ix)p.face=Math.sign(ix);p.anim+=s}
 p.x=Math.max(28,Math.min(W-28,p.x));p.y=Math.max(H*.34,Math.min(H*.85,p.y));
 p.attack=Math.max(0,p.attack-s);p.attackCd=Math.max(0,p.attackCd-s);p.dash=Math.max(0,p.dash-s);p.invuln=Math.max(0,p.invuln-s);p.maskTime=Math.max(0,p.maskTime-s);p.comboTime=Math.max(0,p.comboTime-s);p.skill=p.skill.map(v=>Math.max(0,v-s));
 if(attackHeld&&p.attackCd<=0)attack();
 enemies.forEach(e=>{let dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)||1;if(d>34){e.x+=dx/d*e.speed*s;e.y+=dy/d*e.speed*.8*s}else if(e.attack<=0&&p.invuln<=0){hurt(5+stage);e.attack=65}e.attack=Math.max(0,e.attack-s);e.hit=Math.max(0,e.hit-s)});
 enemies=enemies.filter(e=>e.hp>0);
 if(enemies.length<4&&Math.random()<.004*s)spawnEnemy();
 if(boss.alive){let dx=p.x-boss.x,dy=p.y-boss.y,d=Math.hypot(dx,dy)||1;if(d>112){boss.x+=dx/d*.43*s;boss.y+=dy/d*.34*s}
 boss.attack-=s;if(boss.attack<32&&boss.windup===0){boss.windup=32;showToast("BOSS ATTACK · DODGE NOW");sound(60,.18,"square")}
 if(boss.windup>0){boss.windup-=s;if(boss.windup<=0){let a=Math.atan2(p.y-boss.y,p.x-boss.x);for(let i=-1;i<=1;i++){let an=a+i*.28;shots.push({x:boss.x,y:boss.y,vx:Math.cos(an)*3.2,vy:Math.sin(an)*2.5,life:100,friend:false})}boss.attack=115;particle(boss.x,boss.y,"#a979e9",20,5)}}
 if(boss.hp<boss.max*.5&&boss.phase===0){boss.phase=1;$("bossPhase").textContent="TEMPEST UNLEASHED";p.rage=100;showToast("RAGE FULL · MARU-RAKSHA READY")}
 }
 shots.forEach(q=>{q.x+=q.vx*s;q.y+=q.vy*s;q.life-=s;if(q.friend){for(let e of enemies)if(Math.hypot(e.x-q.x,e.y-q.y)<24){damageEnemy(e,13);q.life=0}if(boss.alive&&Math.hypot(boss.x-q.x,boss.y-q.y)<35){boss.hp-=9;q.life=0}}else if(Math.hypot(p.x-q.x,p.y-q.y)<22&&p.invuln<=0){hurt(8);q.life=0}});
 shots=shots.filter(q=>q.life>0);
 particles.forEach(q=>{q.x+=q.vx*s;q.y+=q.vy*s;q.vx*=.98;q.vy*=.98;q.life-=s});particles=particles.filter(q=>q.life>0);
 floating.forEach(q=>{q.y-=.5*s;q.life-=s});floating=floating.filter(q=>q.life>0);
 embers.forEach(q=>{q.life-=s;if(Math.hypot(p.x-q.x,p.y-q.y)<90){q.life=0;save.embers+=1}});embers=embers.filter(q=>q.life>0);
 if(boss.hp<=0&&boss.alive){boss.alive=false;stageComplete()}
 if(p.hp<=0){p.hp=0;state="defeat";showPanel("defeat");saveGame()}
 autoSave+=dt;if(autoSave>12000){saveGame();autoSave=0}
 camera.x+=(p.x-W*.5-camera.x)*.025;camera.y+=(p.y-H*.53-camera.y)*.025;
 updateHud();
}
function hurt(n){if(p.invuln>0)return;p.hp-=n;p.invuln=36;camera.shake=shakeOn?9:0;particle(p.x,p.y,"#d94c4c",12,4);sound(70,.12,"square");if(p.hp<=0)p.hp=0}
function stageComplete(){state="victory";save.unlocked=Math.max(save.unlocked,stage+1);save.embers+=55+stage*15;saveGame();$("victoryTitle").textContent=stage===4?"THE CORE FALLS SILENT":"THE SEAL IS RESTORED";$("victoryText").textContent=stage===4?"The white sails have not yet reached Heladiva. The clans must prepare.":"The corruption retreats. Another seal calls from beyond the mountains.";showPanel("victory");$("bossPanel").classList.add("hidden");sound(520,.5,"sine",.05)}
function updateHud(){$("hpValue").textContent=Math.ceil(p.hp)+" / "+p.maxHp;$("hpFill").style.width=Math.max(0,p.hp/p.maxHp*100)+"%";$("rageValue").textContent=Math.floor(p.rage)+"%";$("rageFill").style.width=p.rage+"%";$("bossFill").style.width=Math.max(0,boss.hp/boss.max*100)+"%";$("maskReady").parentElement.classList.toggle("ready",p.rage>=100);$("emberCount").textContent=save.embers;$("weaponLevel").textContent="Level "+(save.weapon||1)+" · Forged steel";$("upgradeCost").textContent=30+(save.weapon||1)*20}
function iso(x,y,z=0){return [x,y-z]}
function drawBg(t){let a=ACTS[stage],g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#101d27");g.addColorStop(.55,a.ground);g.addColorStop(1,"#0a1115");c.fillStyle=g;c.fillRect(0,0,W,H);
 // Next-level atmospheric sky: layered stars, drifting ash and a biome-tinted moon.
 if(quality!=="low"){
   const moonX=W*.18, moonY=H*.22, moonR=Math.min(W,H)*.075;
   let halo=c.createRadialGradient(moonX,moonY,2,moonX,moonY,moonR*2.8);halo.addColorStop(0,a.accent+"55");halo.addColorStop(1,a.accent+"00");c.fillStyle=halo;c.fillRect(moonX-moonR*3,moonY-moonR*3,moonR*6,moonR*6);
   c.fillStyle="#d9d6c5";c.globalAlpha=.65;c.beginPath();c.arc(moonX,moonY,moonR,0,Math.PI*2);c.fill();c.globalAlpha=1;
   let stars=quality==="ultra"?95:quality==="high"?62:28;
   for(let i=0;i<stars;i++){let sx=(i*197.3+Math.sin(i*8.1)*29)%W,sy=(i*71.7)%(H*.43);c.globalAlpha=.18+((Math.sin(t*.001+i)+1)*.16);c.fillStyle=i%5===0?a.accent:"#e5e2d0";c.fillRect(sx,sy,1.2,1.2)}c.globalAlpha=1;
 }
 // distant ridge silhouettes
 for(let k=0;k<3;k++){c.beginPath();c.moveTo(0,H*.48+k*17);for(let x=0;x<=W+40;x+=32){let y=H*(.26+k*.065)+Math.sin(x*.009+k*2)*H*.055+Math.cos(x*.019+k)*H*.02;c.lineTo(x,y)}c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fillStyle=["#1c3035","#1a2a2d","#172427"][k];c.fill()}
 // ruined gateway / biome landmark
 c.save();c.translate(W*.77,H*.43);c.fillStyle="#2d3b3b";c.beginPath();c.moveTo(-90,25);c.lineTo(-65,-100);c.lineTo(65,-100);c.lineTo(95,25);c.lineTo(95,100);c.lineTo(-90,100);c.fill();c.fillStyle="#0c171c";c.fillRect(-52,-72,104,170);c.strokeStyle="#9a8058";c.lineWidth=4;c.strokeRect(-60,-84,120,190);c.fillStyle=a.accent;c.globalAlpha=.65;c.beginPath();c.ellipse(0,-22,8,24,0,0,7);c.fill();c.restore();
 // isometric tile plane
 let tw=74,th=34,cx=W*.5,cy=H*.59;for(let r=-10;r<11;r++)for(let col=-18;col<19;col++){let x=cx+(col+r)*tw/2,y=cy+(col-r)*th/2;if(y<H*1.1&&y>H*.3){c.beginPath();c.moveTo(x,y);c.lineTo(x+tw/2,y+th/2);c.lineTo(x,y+th);c.lineTo(x-tw/2,y+th/2);c.closePath();c.fillStyle=(r+col)%2?"#334744":"#2d403d";c.fill();c.strokeStyle="#83918a20";c.lineWidth=1;c.stroke()}}
 // luminous isometric rune seams and broken stonework
 if(quality!=="low"){
   c.save();c.globalAlpha=quality==="ultra"?.34:.2;c.strokeStyle=a.accent;c.lineWidth=1.2;
   for(let i=0;i<9;i++){let x=(i*137+t*.006)%W,y=H*(.57+(i%4)*.075);c.beginPath();c.moveTo(x-18,y);c.lineTo(x,y-9);c.lineTo(x+18,y);c.stroke();c.beginPath();c.arc(x,y-9,3,0,Math.PI*2);c.stroke()}c.restore();
 }
 // landmark props
 decor.forEach(d=>{let x=d.x,y=d.y;if(d.type===0){c.fillStyle="#172526";c.fillRect(x,y-30*d.s,7*d.s,32*d.s);c.beginPath();c.ellipse(x+3,y-36*d.s,16*d.s,23*d.s,0,0,7);c.fillStyle="#203b35";c.fill()}else if(d.type===1){c.fillStyle="#4b5148";c.beginPath();c.moveTo(x-12*d.s,y);c.lineTo(x-5*d.s,y-19*d.s);c.lineTo(x+10*d.s,y-24*d.s);c.lineTo(x+17*d.s,y);c.fill()}else{c.strokeStyle="#8b7c5d66";c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x-4*d.s,y-25*d.s);c.stroke()}});
 // water sheen and drifting fog
 let n=quality==="low"?8:24;c.globalAlpha=.15;for(let i=0;i<n;i++){let x=(i*113+t*.012)%W,y=H*(.48+(i%7)*.065);c.strokeStyle=i%2?"#b5d2c5":"#d6a06c";c.beginPath();c.moveTo(x,y);c.lineTo(x+16+(i%4)*8,y+1);c.stroke()}c.globalAlpha=1;
 if(quality!=="low"){for(let i=0;i<4;i++){let x=(i*W/3+Math.sin(t*.0002+i)*45)%W;c.fillStyle=a.mist+"0c";c.beginPath();c.ellipse(x,H*(.48+i*.08),W*.16,14,0,0,7);c.fill()}}
}
function shadow(x,y,r=19){c.fillStyle="#03080bb0";c.beginPath();c.ellipse(x,y+8,r,r*.36,0,0,7);c.fill()}
function drawKira(t){let x=p.x,y=p.y,bob=Math.sin(p.anim*.16)*2;shadow(x,y,21);
 if(quality!=="low") {let glow=c.createRadialGradient(x,y-28,2,x,y-28,quality==="ultra"?62:44);glow.addColorStop(0,p.maskTime>0?"#ff9b4e55":"#6fc6c522");glow.addColorStop(1,"#00000000");c.fillStyle=glow;c.fillRect(x-70,y-98,140,140)}
 c.save();c.translate(x,y+bob);if(p.face<0)c.scale(-1,1);
 // cape and body layers
 c.fillStyle="#111b21";c.beginPath();c.moveTo(-13,-31);c.lineTo(-2,-43);c.lineTo(13,-31);c.lineTo(19,6);c.lineTo(0,13);c.lineTo(-17,5);c.fill();
 c.fillStyle="#8c4d2d";c.beginPath();c.moveTo(-10,-31);c.lineTo(0,-39);c.lineTo(9,-30);c.lineTo(7,-7);c.lineTo(-8,-7);c.fill();
 c.strokeStyle="#b8a28a";c.lineWidth=6;c.beginPath();c.moveTo(-7,3);c.lineTo(-10,14);c.moveTo(7,3);c.lineTo(10,14);c.stroke();
 c.fillStyle="#bd9877";c.beginPath();c.ellipse(0,-44,9,10,0,0,7);c.fill();c.fillStyle="#17191b";c.beginPath();c.moveTo(-10,-45);c.lineTo(-7,-55);c.lineTo(5,-56);c.lineTo(11,-44);c.lineTo(3,-48);c.lineTo(-7,-47);c.fill();
 c.strokeStyle="#b28c6a";c.lineWidth=5;c.beginPath();c.moveTo(9,-28);c.lineTo(15,-12);c.stroke();c.strokeStyle="#ff9b4e";c.lineWidth=2;c.beginPath();c.moveTo(13,-27);c.lineTo(16,-17);c.stroke();
 c.save();c.rotate(p.attack>0?-.9:0);c.strokeStyle="#c8d1c6";c.lineWidth=3;c.beginPath();c.moveTo(13,-24);c.lineTo(33,-49);c.stroke();c.strokeStyle="#f1d7a2";c.lineWidth=1;c.stroke();c.restore();
 if(p.maskTime>0){c.fillStyle="#a34226";c.beginPath();c.moveTo(-12,-50);c.lineTo(-8,-61);c.lineTo(0,-55);c.lineTo(8,-61);c.lineTo(13,-48);c.lineTo(8,-33);c.lineTo(-8,-33);c.fill();c.strokeStyle="#ffb65c";c.lineWidth=2;c.stroke()}
 c.restore()}
function drawEnemy(e,t,b=false){let x=e.x,y=e.y;shadow(x,y,b?31:18);
 if(b&&quality!=="low"){let aura=c.createRadialGradient(x,y-28,3,x,y-28,100);aura.addColorStop(0,"#b65a9a55");aura.addColorStop(1,"#00000000");c.fillStyle=aura;c.fillRect(x-110,y-135,220,220)}
 c.save();c.translate(x,y);let sc=b?1.5:1;c.scale(sc,sc);c.fillStyle=b?"#645347":"#3b4b49";c.beginPath();c.moveTo(-13,-28);c.lineTo(-1,-40);c.lineTo(13,-29);c.lineTo(15,4);c.lineTo(0,12);c.lineTo(-15,4);c.fill();c.fillStyle=b?"#a18a70":"#738379";c.beginPath();c.ellipse(0,-43,10,11,0,0,7);c.fill();c.fillStyle="#8a6a4b";c.beginPath();c.moveTo(-10,-47);c.lineTo(-16,-59);c.lineTo(-4,-52);c.lineTo(0,-62);c.lineTo(5,-52);c.lineTo(16,-59);c.lineTo(10,-46);c.fill();c.fillStyle="#d44b89";c.fillRect(-6,-44,3,3);c.fillRect(4,-44,3,3);c.strokeStyle=b?"#d2a75c":"#89998d";c.lineWidth=4;c.beginPath();c.moveTo(12,-20);c.lineTo(22,-2);c.stroke();if(b){c.strokeStyle="#b8c9d1";c.lineWidth=4;c.beginPath();c.moveTo(22,-2);c.lineTo(30,-59);c.stroke();c.fillStyle="#b5d9e8";c.beginPath();c.arc(30,-61,5,0,7);c.fill()}if(e.hit>0){c.strokeStyle="#ffe0a0";c.lineWidth=3;c.strokeRect(-18,-63,36,76)}c.restore()}
function drawFX(t){
 if(quality!=="low"){
   c.save();c.globalCompositeOperation="lighter";
   for(let i=0;i<Math.min(embers.length,quality==="ultra"?24:12);i++){let q=embers[i],r=13+Math.sin(t*.01+i)*4,gr=c.createRadialGradient(q.x,q.y,0,q.x,q.y,r);gr.addColorStop(0,"#ffd98b66");gr.addColorStop(1,"#ff8c3000");c.fillStyle=gr;c.fillRect(q.x-r,q.y-r,r*2,r*2)}
   c.restore();
 }
 particles.forEach(q=>{c.globalAlpha=Math.max(0,q.life/q.max);c.fillStyle=q.color;c.beginPath();c.arc(q.x,q.y,q.size,0,7);c.fill()});c.globalAlpha=1;shots.forEach(q=>{c.fillStyle=q.friend?"#e5b45f":"#ac80e9";c.shadowBlur=10;c.shadowColor=c.fillStyle;c.beginPath();c.arc(q.x,q.y,5,0,7);c.fill();c.shadowBlur=0});embers.forEach(q=>{c.fillStyle="#ffd57c";c.shadowBlur=12;c.shadowColor="#ffad43";c.beginPath();c.arc(q.x,q.y,4,0,7);c.fill();c.shadowBlur=0});floating.forEach(q=>{c.globalAlpha=q.life/55;c.fillStyle=q.color;c.font="bold 12px system-ui";c.fillText(q.text,q.x,q.y)});c.globalAlpha=1}
function render(t){c.save();if(camera.shake>0){c.translate((Math.random()-.5)*camera.shake,(Math.random()-.5)*camera.shake);camera.shake*=.82;if(camera.shake<.3)camera.shake=0}drawBg(t);enemies.sort((a,b)=>a.y-b.y).forEach(e=>drawEnemy(e,t));if(boss.alive)drawEnemy(boss,t,true);drawKira(t);drawFX(t);if(p.maskTime>0){c.fillStyle="#d16b3a0b";c.fillRect(0,0,W,H)}c.restore()}
function frame(t){let dt=Math.min(40,t-(last||t));last=t;update(dt);render(t);requestAnimationFrame(frame)}requestAnimationFrame(frame);
function menu(){if(state==="play"){state="pause";showPanel("pause")}}
$("menuBtn").onclick=menu;$("newGame").onclick=()=>startGame(false);$("continueGame").onclick=()=>startGame(true);$("resume").onclick=()=>{state="play";hideAll()};
$("openInventory").onclick=()=>{state="inventory";$("emberCount").textContent=save.embers;showPanel("inventory")};$("closeInventory").onclick=()=>{state="play";hideAll()};
$("settings").onclick=()=>{state="settings";showPanel("settings")};$("closeSettings").onclick=()=>{quality=$("quality").value;soundOn=$("soundToggle").checked;shakeOn=$("shakeToggle").checked;resize();state="play";hideAll();showToast("SETTINGS APPLIED")};
$("saveExit").onclick=()=>{saveGame();state="title";showPanel("title");$("continueGame").style.display="block"};
$("upgradeWeapon").onclick=()=>{let cost=30+(save.weapon||1)*20;if(save.embers>=cost){save.embers-=cost;save.weapon=(save.weapon||1)+1;updateHud();saveGame();showToast("HELA-VAJRA BLADE UPGRADED")}else showToast("NOT ENOUGH EMBERS")};
$("upgradeHealth").onclick=()=>{if(save.embers>=35){save.embers-=35;p.maxHp+=20;p.hp=p.maxHp;save.maxHp=p.maxHp;updateHud();saveGame();showToast("VITALITY INCREASED")}else showToast("NOT ENOUGH EMBERS")};
$("retry").onclick=()=>{p.hp=p.maxHp;startStage();state="play";hideAll()};$("defeatTitle").onclick=()=>{state="title";showPanel("title")};
$("nextAct").onclick=()=>{if(stage<4){stage++;startStage();state="play";hideAll()}else{stage=0;save.stage=0;saveGame();state="title";showPanel("title")}};
$("victoryTitleBtn").onclick=()=>{state="title";showPanel("title")};
document.querySelectorAll("[data-action]").forEach(b=>{let a=b.dataset.action;b.addEventListener("pointerdown",e=>{e.preventDefault();if(a==="attack"){attackHeld=true;attack()}else useAction(a)});b.addEventListener("pointerup",()=>{if(a==="attack")attackHeld=false});b.addEventListener("pointercancel",()=>{if(a==="attack")attackHeld=false});b.addEventListener("pointerleave",()=>{if(a==="attack")attackHeld=false})});
const joy=$("joystick"),knob=$("joyKnob");function joyMove(e){let r=joy.getBoundingClientRect(),cx=r.left+70,cy=r.top+78,dx=e.clientX-cx,dy=e.clientY-cy,m=39,l=Math.hypot(dx,dy);if(l>m){dx=dx/l*m;dy=dy/l*m}knob.style.transform=`translate(${dx}px,${dy}px)`;stick.x=dx/m;stick.y=dy/m}
joy.addEventListener("pointerdown",e=>{stick.pointer=e.pointerId;joy.setPointerCapture(e.pointerId);joyMove(e)});joy.addEventListener("pointermove",e=>{if(e.pointerId===stick.pointer)joyMove(e)});function joyReset(){stick.pointer=null;stick.x=0;stick.y=0;knob.style.transform="translate(0,0)"}joy.addEventListener("pointerup",joyReset);joy.addEventListener("pointercancel",joyReset);
addEventListener("keydown",e=>{keys[e.key]=true;if(e.key===" "){e.preventDefault();attack()}if(e.key==="Shift")useAction("dash");if(e.key==="1")useAction("forge");if(e.key==="2")useAction("drone");if(e.key==="3")useAction("vajra");if(e.key==="4")useAction("mask")});addEventListener("keyup",e=>keys[e.key]=false);
loadGame();if(save.unlocked>0||save.stage>0)$("continueGame").style.display="block";else $("continueGame").style.display="none";
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
})();
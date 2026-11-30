import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

const $=id=>document.getElementById(id);
const MISSIONS=[{"name": "THE BLACK MIST RISES", "region": "KALYANI-NADI", "objective": "Find the source of the Kalu-Kiri mist", "boss": "MISTBOUND SCOUT"}, {"name": "BLOOD ON THE RIVER STONE", "region": "KALYANI-NADI", "objective": "Defeat the corrupted river guards", "boss": "RIVER WARDEN"}, {"name": "THE BROKEN NAGA SEAL", "region": "KALYANI-NADI", "objective": "Destroy the storm crystal", "boss": "VAJRA-DANTA"}, {"name": "WHISPERS IN ARITTHA-GIRI", "region": "ARITTHA-GIRI", "objective": "Cross the shifting mist labyrinth", "boss": "VEIL STALKER"}, {"name": "THE LOST DEVA STAR", "region": "ARITTHA-GIRI", "objective": "Recover the astrologer's star relic", "boss": "STAR-EATER"}, {"name": "VENOM UNDER THE ROOTS", "region": "ARITTHA-GIRI", "objective": "Purge the poisoned shrine", "boss": "VENOM MATRIARCH"}, {"name": "KUVE NI'S LAST FORGE", "region": "SUMANA-KUTA", "objective": "Protect the ancient yantra forge", "boss": "ASHEN FORGEMASTER"}, {"name": "THE IRON HEART", "region": "SUMANA-KUTA", "objective": "Gather the four forge sigils", "boss": "IRON COLOSSUS"}, {"name": "WINGS OF THE STORM", "region": "SUMANA-KUTA", "objective": "Silence the mountain thunder altar", "boss": "KORVATH THE ASHEN"}, {"name": "THE MASKED PROCESSION", "region": "ALAKAMANDAWA", "objective": "Break the Raksha mask procession", "boss": "MASKED EXECUTIONER"}, {"name": "EIGHTEEN FACES", "region": "ALAKAMANDAWA", "objective": "Survive the mirror sanctum", "boss": "THE EIGHTEEN-FACED"}, {"name": "THE QUEEN'S MEMORY", "region": "ALAKAMANDAWA", "objective": "Recover Kuveni's memory seal", "boss": "QUEEN'S SHADE"}, {"name": "THE SUNKEN YANTRA", "region": "KALYANI-NADI", "objective": "Retrieve the drowned machine-heart", "boss": "ABYSSAL SENTINEL"}, {"name": "THE FOUR CLAN TRIALS", "region": "FOUR SEAL SHRINES", "objective": "Awaken the four ancestral powers", "boss": "CLANBOUND CHAMPION"}, {"name": "THE WHITE SAIL PROPHECY", "region": "MALAYA-GIRI", "objective": "Uncover the ships beyond the horizon", "boss": "SKYFIRE WYRM"}, {"name": "THE BLACK PRIEST'S ROAD", "region": "LANKA-NAGARA", "objective": "Breach Kaala-Nemi's outer defence", "boss": "DANDU-MONARA GUARD"}, {"name": "HEART OF THE GEOTHERMAL CORE", "region": "LANKA-NAGARA", "objective": "Stabilise the burning core", "boss": "MAGMA TITAN"}, {"name": "THE LAST RAKSHA MASK", "region": "LANKA-NAGARA", "objective": "Claim the final ancestral mask", "boss": "MAHA-KOLA SHADE"}, {"name": "KAALA-NEMI ASCENDANT", "region": "LANKA-NAGARA", "objective": "Confront the high priest", "boss": "KAALA-NEMI"}, {"name": "ASHES OF SIVU HELA", "region": "LANKA-NAGARA", "objective": "Restore the Four Seals and face the white sails", "boss": "THE LAST INVASION"}];
const STORY=[
{intro:"The Kalyani River runs black beneath a moonless sky. Kira hears a voice beneath the water: ‘The first seal was never a prison. It was a promise.’",outro:"The scout falls. Beneath its mask is a royal signet bearing Kira’s family crest — erased from every history scroll."},
{intro:"The river guards attack without speaking. Their eyes carry the pale flame that burns beneath Kira’s skin. Someone has turned the clans against their own people.",outro:"The warden reveals that the river was poisoned at its royal source. The corruption began inside the capital."},
{intro:"At the broken Naga shrine, Vajra-Danta recognises Kira’s blood and calls him the child of the stolen tide.",outro:"A memory in the storm crystal shows Kira’s mother sealing a shadow inside a child — Kira himself."},
{intro:"Arittha-Giri is swallowed by living mist. Voices of the dead repeat Kira’s name, though he has never walked this mountain.",outro:"The Veil Stalker was guarding a path, not hunting Kira. Its whisper points toward a star above the clouds."},
{intro:"A lost Deva astronomer left a star relic to reveal what the sky remembers. The constellations shift as Kira approaches.",outro:"The relic reveals four lights falling from the heavens before the clans were born. The Four Seals came from beyond the island."},
{intro:"A sacred grove has become a venom garden. The Deva healers believe the poison is feeding on a buried name.",outro:"A hidden inscription names Kuveni as keeper of the iron oath — not the traitor described in royal chronicles."},
{intro:"Kira reaches Kuveni’s forgotten forge. Its furnaces still burn. A voice from the anvil asks whether he seeks a weapon or the truth.",outro:"Kuveni’s memory says Kira’s father was Naga, his mother Yaksha, and their union was chosen to hold the seals together."},
{intro:"The Iron Heart lies beneath the forge. Its guardian recognises Kira, then marks him as the greatest threat.",outro:"The four forge sigils awaken. Kuveni warns that when the powers unite, the sealed one will awaken too."},
{intro:"Korvath, guardian of mountain winds, commands an endless storm. The summit is the only path to the old sky-road.",outro:"The storm clears. Beyond the sea, white sails appear beneath a golden lion banner — an omen from a future not yet written."},
{intro:"At Alakamandawa, masked dancers move through empty streets. One mask carries Kira’s childhood face.",outro:"The procession breaks. The keeper says the Raksha did not create the black mist; they were ordered to hide it."},
{intro:"Every mirror shows a different Kira: king, monster, saviour and destroyer. Only one reflection casts no shadow.",outro:"The shadowless reflection speaks with Kira’s own voice: ‘You are not the lock. You are the door.’"},
{intro:"Kuveni’s memory seal lies in the queen’s chamber. The royal record calls her a betrayer, but memory may tell another story.",outro:"Kuveni helped the clans bind an ancient force called Sivu, because the kings wanted to use it as a weapon."},
{intro:"The drowned yantra sleeps below the Kalyani waters. It was built to keep the Four Seals in harmony, but one gear turns backwards.",outro:"The machine reveals that Kaala-Nemi reversed it — but another hand bearing Kira’s crest helped him."},
{intro:"At the four shrines, Kira faces the ancestral trials. Each clan offers power and a different version of the past.",outro:"Kira unites iron, tide, wind and spirit. They form a fifth light, older than every clan."},
{intro:"On Malaya-Giri, the white-sailed ships are no longer a distant omen. A skyfire wyrm guards the ridge.",outro:"The ships are real, but they have not arrived yet. The vision shows a future invasion. Kira must save the island from both mist and fate."},
{intro:"The road to Lanka-Nagara is lined with black prayer-stones. Kaala-Nemi’s priests claim the mist will end the divisions between clans.",outro:"The outer guard reveals Kaala-Nemi’s aim: merge every clan into one immortal will, with himself as its voice."},
{intro:"The geothermal heart beneath Lanka-Nagara is breaking. If it collapses, the island itself will split.",outro:"The core stabilises, revealing an empty throne beneath it — built for a ruler who has not yet been born."},
{intro:"The last Raksha mask remembers the first pact. It will show Kira the face of the betrayer.",outro:"The mask reveals the second hand: Kira’s father. He helped open the seal to save Kira as an infant."},
{intro:"Kaala-Nemi waits beneath the empty throne. He says the black mist is Sivu, the first life of the island, waking from betrayal.",outro:"Kaala-Nemi falls, but smiles as the Four Seals crack. ‘I was never the final enemy. I was keeping it asleep.’"},
{intro:"The Four Seals collapse. Sivu rises as a living storm wearing every clan’s face. Kira must choose: destroy it or make a new covenant.",outro:"Kira rejects the old cycle. He binds the clans by choice, not blood, and gives Sivu a place among the living. The mist clears. Beyond the horizon, white sails turn toward Lanka beneath a golden lion banner. A young stranger steps ashore carrying Kira’s broken crest."}
];
const canvas=$('scene3d');
let quality=localStorage.getItem('yakkha-3d-quality')||'balanced';
const caps={low:{dpr:0.85,shadows:false,particles:30,segments:8},balanced:{dpr:1.1,shadows:true,particles:65,segments:12},high:{dpr:1.45,shadows:true,particles:110,segments:16},ultra:{dpr:1.7,shadows:true,particles:180,segments:24}};
const renderer=new THREE.WebGLRenderer({canvas,antialias:quality!=='low',powerPreference:'high-performance',alpha:false});
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x091519);scene.fog=new THREE.FogExp2(0x142729,.027);
const camera=new THREE.PerspectiveCamera(42,1,.1,180);camera.position.set(0,8,15);
const hemi=new THREE.HemisphereLight(0x9bc7d0,0x211a16,2.0);scene.add(hemi);
const moon=new THREE.DirectionalLight(0xa6d9e7,3.2);moon.position.set(-7,12,5);scene.add(moon);
const fire=new THREE.PointLight(0xff7b35,22,15);fire.position.set(2,2,0);scene.add(fire);
const world=new THREE.Group();scene.add(world);
const mat=(color,roughness=.8,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const stone=mat(0x354448),darkStone=mat(0x1b292d),moss=mat(0x304b3e),gold=mat(0xb98a43,.35,.72),glow=new THREE.MeshStandardMaterial({color:0x58c8d1,emissive:0x147d8c,emissiveIntensity:2.1,roughness:.25});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(100,100),mat(0x17282a));ground.rotation.x=-Math.PI/2;ground.position.y=-.22;world.add(ground);
function box(parent,x,y,z,sx,sy,sz,material,rx=0,ry=0,rz=0){let m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),material);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function pillar(x,z,h=4){let g=new THREE.Group();g.position.set(x,0,z);world.add(g);let p=new THREE.Mesh(new THREE.CylinderGeometry(.55,.72,h,8),stone);p.position.y=h/2;p.castShadow=true;g.add(p);let cap=new THREE.Mesh(new THREE.CylinderGeometry(.8,.8,.28,8),gold);cap.position.y=h+.12;g.add(cap);box(g,0,.18,0,1.6,.35,1.6,darkStone);return g}
for(let i=0;i<11;i++){let x=(i%4-1.5)*5.4,z=-8-Math.floor(i/4)*6;pillar(x,z,2.5+(i%3)*1.1)}
// Broken temple steps and altar
for(let i=0;i<5;i++)box(world,0,.05+i*.25,-5-i*.72,5-i*.55,.35,.9,stone);
box(world,0,1.2,-9,3.1,.45,2.2,darkStone);box(world,0,1.5,-9,2.2,.18,1.4,gold);
const runeRing=new THREE.Mesh(new THREE.TorusGeometry(1.55,.055,8,64),glow);runeRing.rotation.x=Math.PI/2;runeRing.position.set(0,1.62,-9);world.add(runeRing);
// Water pools
for(let i=0;i<4;i++){let w=new THREE.Mesh(new THREE.CircleGeometry(2.1+i*.35,32),new THREE.MeshStandardMaterial({color:0x17434a,roughness:.18,metalness:.35,transparent:true,opacity:.8}));w.rotation.x=-Math.PI/2;w.position.set((i%2?1:-1)*6,.005,-3-Math.floor(i/2)*9);world.add(w)}
// Mist planes
const mistMat=new THREE.MeshBasicMaterial({color:0x8cb9b3,transparent:true,opacity:.07,depthWrite:false});
for(let i=0;i<12;i++){let m=new THREE.Mesh(new THREE.PlaneGeometry(9,2.2),mistMat);m.position.set((Math.random()-.5)*22,.7+Math.random()*1.5,-Math.random()*20);m.rotation.y=Math.random()*.5;world.add(m);m.userData.drift=.25+Math.random()*.4}
// Character builder: stylized, articulated low-poly 3D hero
function makeWarrior(scale=1,isBoss=false){
 const root=new THREE.Group();
 const bodyMat=mat(isBoss?0x243c49:0x29363a,.55,.22),cloth=mat(isBoss?0x172a32:0x5a3025),skin=mat(isBoss?0x55777c:0x9a7657),metal=mat(isBoss?0x79c7ce:0xb78a48,.28,.8);
 const rig={};
 const mesh=(geo,material,parent,x=0,y=0,z=0)=>{const o=new THREE.Mesh(geo,material);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o};
 const torsoPivot=new THREE.Group();torsoPivot.position.y=isBoss?1.35:1.05;root.add(torsoPivot);rig.torso=torsoPivot;
 mesh(new THREE.CapsuleGeometry(isBoss?.62:.36,isBoss?1.1:.65,4,8),bodyMat,torsoPivot,0,.12,0);
 const chest=mesh(new THREE.CylinderGeometry(isBoss?.69:.42,isBoss?.58:.36,.34,8),metal,torsoPivot,0,.28,.05);chest.rotation.x=Math.PI/2;
 mesh(new THREE.OctahedronGeometry(isBoss?.25:.16,0),glow,torsoPivot,0,.27,.44);
 const mantle=mesh(new THREE.ConeGeometry(isBoss?.72:.48,isBoss?1.65:1.15,5,1,true),cloth,torsoPivot,0,-.08,-.38);mantle.rotation.x=Math.PI;
 const headPivot=new THREE.Group();headPivot.position.set(0,isBoss?1.05:.9,0);torsoPivot.add(headPivot);rig.head=headPivot;
 mesh(new THREE.SphereGeometry(isBoss?.42:.27,12,10),skin,headPivot,0,.12,0);
 mesh(new THREE.ConeGeometry(isBoss?.48:.32,.55,6),metal,headPivot,0,.48,0);
 for(const side of [-1,1]){const horn=mesh(new THREE.ConeGeometry(isBoss?.15:.09,isBoss?.85:.5,6),metal,headPivot,side*(isBoss?.32:.22),.47,-.05);horn.rotation.z=side*-.42;}
 function makeArm(side){
  const shoulder=new THREE.Group();shoulder.position.set(side*(isBoss?.72:.48),.48,0);torsoPivot.add(shoulder);
  const upper=mesh(new THREE.CapsuleGeometry(isBoss?.18:.12,isBoss?.7:.48,3,6),bodyMat,shoulder,0,-.25,0);
  mesh(new THREE.SphereGeometry(isBoss?.34:.22,8,7),metal,shoulder,0,.24,0);
  const elbow=new THREE.Group();elbow.position.y=-.48;shoulder.add(elbow);
  mesh(new THREE.CapsuleGeometry(.115,.38,3,6),skin,elbow,0,-.22,0);
  const bracer=mesh(new THREE.CylinderGeometry(.14,.19,.42,8),metal,elbow,0,-.23,.1);bracer.rotation.z=side*.15;
  for(let k=0;k<3;k++){const spike=mesh(new THREE.ConeGeometry(.095,.34,5),metal,shoulder,side*.12,.05-k*.19,-.2);spike.rotation.z=side*.5;}
  return {shoulder,elbow};
 }
 function makeLeg(side){
  const hip=new THREE.Group();hip.position.set(side*.22,-.08,0);root.add(hip);
  mesh(new THREE.CapsuleGeometry(isBoss?.23:.15,.62,.45,3,6),cloth,hip,0,-.27,0);
  const knee=new THREE.Group();knee.position.y=-.5;hip.add(knee);
  mesh(new THREE.CapsuleGeometry(.13,.4,3,6),bodyMat,knee,0,-.22,.015);
  mesh(new THREE.BoxGeometry(.32,.16,.48),metal,knee,0,-.46,.12);
  return {hip,knee};
 }
 rig.leftArm=makeArm(-1);rig.rightArm=makeArm(1);rig.leftLeg=makeLeg(-1);rig.rightLeg=makeLeg(1);
 const hand=rig.rightArm.elbow;
 const blade=mesh(new THREE.BoxGeometry(.12,isBoss?2.1:1.35,.22),metal,hand,.02,-.72,.12);blade.rotation.z=-.28;
 const tip=mesh(new THREE.ConeGeometry(.12,.36,4),glow,hand,.02,isBoss?-1.78:-1.42,.12);tip.rotation.z=-.28;
 if(isBoss){const ring=mesh(new THREE.TorusGeometry(1.15,.08,8,32),glow,root,0,2.4,0);ring.rotation.x=Math.PI/2;mesh(new THREE.TorusGeometry(.62,.055,6,24),gold,root,0,3.15,0)}
 root.userData.rig=rig;root.userData.anim={state:'idle',clock:0,weight:0,actionTime:0};root.scale.setScalar(scale);
 return root;
}
const hero=makeWarrior(1,false);hero.position.set(-2,0,2);world.add(hero);
const boss=makeWarrior(1.55,true);boss.position.set(1.8,0,-6.4);world.add(boss);
const foes=[];for(let i=0;i<4;i++){let f=makeWarrior(.78,false);f.position.set(-6+i*3.8,0,-2-(i%2)*2);world.add(f);foes.push(f)}
function setHeroAction(name,duration=.55){hero.userData.anim.state=name;hero.userData.anim.actionTime=duration;hero.userData.anim.clock=0}
function animateRig(actor,dt,moving=false,bossActor=false){
 const a=actor.userData.anim,r=actor.userData.rig;if(!a||!r)return;
 a.clock+=dt;if(a.actionTime>0)a.actionTime=Math.max(0,a.actionTime-dt);else if(a.state!=='idle'&&a.state!=='run')a.state=moving?'run':'idle';
 const t=a.clock,run=moving?1:0;
 const pose=(obj,x,y=0,z=0,blend=1)=>{obj.rotation.x=THREE.MathUtils.damp(obj.rotation.x,x,12,dt*blend);obj.rotation.y=THREE.MathUtils.damp(obj.rotation.y,y,12,dt*blend);obj.rotation.z=THREE.MathUtils.damp(obj.rotation.z,z,12,dt*blend)};
 let la=Math.sin(t*10)*.62*run,ra=-la,ll=-la*.82,rl=la*.82;
 let lArm=la*.48,rArm=ra*.48,torsoX=0,torsoZ=0;
 if(a.state==='attack'){const q=1-a.actionTime/.55,sw=Math.sin(Math.min(1,q)*Math.PI);rArm=-1.9*sw;lArm=.45*sw;torsoZ=-.32*sw;torsoX=-.18*sw;}
 if(a.state==='dodge'){const q=1-a.actionTime/.48;torsoX=-.65*Math.sin(q*Math.PI);ll=-.8;rl=.9;lArm=-.9;rArm=-1.1;}
 if(a.state==='jump'){torsoX=-.18;ll=-.75;rl=.75;lArm=-.8;rArm=-.8;}
 if(a.state==='hurt'){torsoX=.35;lArm=.7;rArm=.7;}
 if(a.state==='cast'){torsoX=-.12;lArm=-1.25;rArm=-1.25;}
 pose(r.leftArm.shoulder,lArm,0,-.12);pose(r.rightArm.shoulder,rArm,0,.12);pose(r.leftArm.elbow,-.18);pose(r.rightArm.elbow,a.state==='attack'?-1.15:-.22);
 pose(r.leftLeg.hip,ll);pose(r.rightLeg.hip,rl);pose(r.leftLeg.knee,Math.max(0,-ll)*.7);pose(r.rightLeg.knee,Math.max(0,-rl)*.7);
 pose(r.torso,torsoX,0,torsoZ);pose(r.head,Math.sin(t*1.7)*.025,0,0);
 actor.position.y=THREE.MathUtils.damp(actor.position.y,a.state==='jump'?Math.sin((1-a.actionTime/.72)*Math.PI)*1.1:0,10,dt);
}

// Particles
const particles=new THREE.Group();world.add(particles);const pgeo=new THREE.SphereGeometry(.045,6,5);let pmat=new THREE.MeshBasicMaterial({color:0xff9a4d});
for(let i=0;i<caps[quality].particles;i++){let q=new THREE.Mesh(pgeo,pmat);q.position.set((Math.random()-.5)*22,Math.random()*5,-Math.random()*24);q.userData.v=.15+Math.random()*.5;particles.add(q)}
let active=false,move={x:0,y:0},heroHP=100,rage=0,stage=0,last=0,attackPulse=0,skillPulse=0;
let missionIndex=Number(localStorage.getItem('yakkha-mission-index')||0),bossHP=260,enemyHits=0,missionWon=false;
function syncMission(){let m=MISSIONS[missionIndex];const palettes=[{sky:0x09191d,fog:0x142729,light:0x9edbe0,fire:0xff7b35},{sky:0x101b20,fog:0x263a3d,light:0xb6d8c7,fire:0x70d6bd},{sky:0x251713,fog:0x3a2720,light:0xffc18b,fire:0xff5b25},{sky:0x171322,fog:0x2a2335,light:0xd4b6e8,fire:0xb36cff},{sky:0x210d08,fog:0x3a1c13,light:0xffa66c,fire:0xff3d19}];let pal=palettes[Math.floor(missionIndex/4)];scene.background.setHex(pal.sky);scene.fog.color.setHex(pal.fog);moon.color.setHex(pal.light);fire.color.setHex(pal.fire);$('missionNo').textContent=String(missionIndex+1).padStart(2,'0')+' / 20';$('missionName').textContent=String(missionIndex+1).padStart(2,'0')+' · '+m.name;$('missionRegion').textContent=m.region;$('objectiveText').textContent=m.objective;$('bossName').textContent=m.boss;$('bossPhase').textContent='CORRUPTED GUARDIAN';bossHP=260+missionIndex*24;enemyHits=0;missionWon=false;$('missionProgress').style.width='0%';$('bossFill').style.width='100%';$('stageTitle').textContent=m.region;$('actNo').textContent=['I','II','III','IV','V'][Math.floor(missionIndex/4)];boss.scale.setScalar(1.35+Math.min(.6,missionIndex*.025));boss.position.set(1.8,0,-6.4);hero.position.set(-2,0,2);foes.forEach((f,i)=>{f.visible=true;f.position.set(-6+i*3.8,0,-2-(i%2)*2);});localStorage.setItem('yakkha-mission-index',missionIndex)}
const panels=['titleScreen','pauseScreen','settingsScreen','defeatScreen','victoryScreen'];
function show(id){panels.forEach(p=>$(p).classList.add('hidden'));if(id)$(id).classList.remove('hidden')}
function showMissionIntro(){active=false;const m=MISSIONS[missionIndex];$('storyEyebrow').textContent='CHAPTER '+['I','II','III','IV','V'][Math.floor(missionIndex/4)]+' · '+m.region;$('storyTitle').textContent=m.name;$('storyText').textContent=STORY[missionIndex].intro;show('storyScreen')}
function showLore(){show('loreScreen')}
function toast(t){let e=$('toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),1700)}
function hud(){ $('hpValue').textContent=`${heroHP} / 100`; $('hpFill').style.width=heroHP+'%';$('rageValue').textContent=Math.round(rage)+'%';$('rageFill').style.width=rage+'%';$('bossFill').style.width=Math.max(0,100-stage*10)+'%'}
function start(){active=true;heroHP=100;rage=0;show(null);$('bossPanel').classList.remove('hidden');syncMission();toast('KIRA · THE ASH-MARKED EXILE');hud()}
$('newGame').onclick=()=>{missionIndex=0;showMissionIntro()};$('continueGame').onclick=showMissionIntro;$('storyContinue').onclick=start;$('openLore').onclick=showLore;$('closeLore').onclick=()=>show('titleScreen');$('menuBtn').onclick=()=>{active=false;show('pauseScreen')};$('resume').onclick=()=>{active=true;show(null)};$('settings').onclick=()=>{active=false;show('settingsScreen')};$('closeSettings').onclick=()=>{quality=$('quality').value;localStorage.setItem('yakkha-3d-quality',quality);applyQuality();active=true;show(null)};$('saveExit').onclick=()=>{active=false;show('titleScreen')};$('retry').onclick=start;$('defeatTitle').onclick=()=>show('titleScreen');$('nextAct').onclick=()=>{missionIndex=Math.min(19,missionIndex+1);heroHP=100;rage=0;showMissionIntro()};$('victoryTitleBtn').onclick=()=>show('titleScreen');
function completeMission(){if(missionWon)return;missionWon=true;active=false;$('victoryTitle').textContent=missionIndex===19?'ASHES OF SIVU HELA':'MISSION COMPLETE';$('victoryText').textContent=STORY[missionIndex].outro;show('victoryScreen');rage=100;hud()}
$('quality').value=quality;
function applyQuality(){let q=caps[quality]||caps.balanced;renderer.setPixelRatio(Math.min(devicePixelRatio||1,q.dpr));renderer.shadowMap.enabled=q.shadows;renderer.shadowMap.type=THREE.PCFSoftShadowMap;moon.castShadow=q.shadows;moon.shadow.mapSize.set(quality==='high'||quality==='ultra'?1024:512);particles.children.forEach((p,i)=>p.visible=i<q.particles);renderer.setSize(innerWidth,innerHeight,false)}
applyQuality();addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();applyQuality()});
// Touch joystick + keyboard
const zone=$('stickZone'),knob=$('stickKnob');let pointer=null;
zone.addEventListener('pointerdown',e=>{pointer=e.pointerId;zone.setPointerCapture(pointer);updateStick(e)});zone.addEventListener('pointermove',e=>{if(e.pointerId===pointer)updateStick(e)});function updateStick(e){let r=zone.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),m=Math.hypot(dx,dy),k=Math.min(1,m/48);move.x=dx/(m||1)*k;move.y=dy/(m||1)*k;knob.style.transform=`translate(${move.x*34}px,${move.y*34}px)`}function release(){pointer=null;move={x:0,y:0};knob.style.transform='translate(0,0)'}zone.addEventListener('pointerup',release);zone.addEventListener('pointercancel',release);
$('attackBtn').onclick=()=>{if(!active)return;attackPulse=1;setHeroAction('attack',.55);rage=Math.min(100,rage+8);if(hero.position.distanceTo(boss.position)<11){bossHP-=22;enemyHits++;$('bossFill').style.width=Math.max(0,bossHP/(260+missionIndex*24)*100)+'%';$('missionProgress').style.width=Math.min(100,enemyHits*8)+'%';if(bossHP<=0)completeMission()}toast('HELA-VAJRA STRIKE');hud()};$('skill1').onclick=()=>{if(!active)return;skillPulse=1;setHeroAction('cast',.7);bossHP-=48;enemyHits+=2;$('bossFill').style.width=Math.max(0,bossHP/(260+missionIndex*24)*100)+'%';$('missionProgress').style.width=Math.min(100,enemyHits*8)+'%';if(bossHP<=0)completeMission();toast('NAGA STORM · LIGHTNING BURST')};$('skill2').onclick=()=>{if(!active)return;setHeroAction('dodge',.48);hero.position.x=THREE.MathUtils.clamp(hero.position.x+(hero.position.x<0?1.8:-1.8),-8,8);toast('VAYU STEP')};$('jumpBtn').onclick=()=>{if(!active)return;setHeroAction('jump',.72);toast('KIRA · LEAP')};$('ultimateBtn').onclick=()=>{if(rage>=100){setHeroAction('cast',1.0);skillPulse=1;rage=0;bossHP-=125;enemyHits+=4;$('bossFill').style.width=Math.max(0,bossHP/(260+missionIndex*24)*100)+'%';$('missionProgress').style.width=Math.min(100,enemyHits*8)+'%';if(bossHP<=0)completeMission();toast('MARU-RAKSHA AWAKENED')}else toast('ANCESTRAL RAGE NOT READY');hud()};
const keys={};addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key===' '){attackPulse=1;setHeroAction('attack',.55);rage=Math.min(100,rage+5);hud()}if(e.key.toLowerCase()==='j'){setHeroAction('jump',.72)}if(e.key.toLowerCase()==='k'){setHeroAction('dodge',.48)}});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
function animate(t){requestAnimationFrame(animate);let dt=Math.min(.04,(t-last)/1000||.016);last=t;let time=t*.001;
 if(active){let mx=move.x+(keys.d?1:0)-(keys.a?1:0),mz=move.y+(keys.s?1:0)-(keys.w?1:0);hero.position.x=THREE.MathUtils.clamp(hero.position.x+mx*dt*4.2,-8,8);hero.position.z=THREE.MathUtils.clamp(hero.position.z+mz*dt*4.2,-1,7);if(Math.abs(mx)+Math.abs(mz)>.08)hero.rotation.y=Math.atan2(mx,mz);
 const moving=Math.abs(mx)+Math.abs(mz)>.08;
 if(moving&&hero.userData.anim.state==='idle')hero.userData.anim.state='run';
 if(!moving&&hero.userData.anim.state==='run')hero.userData.anim.state='idle';
 animateRig(hero,dt,moving,false);
 boss.rotation.y=Math.sin(time*.55)*.18;animateRig(boss,dt,false,true);
 foes.forEach((f,i)=>{f.rotation.y=Math.sin(time+i)*.12;animateRig(f,dt,false,false)});
 if(attackPulse){hero.rotation.y+=.55;attackPulse=0;boss.rotation.x=.08;setTimeout(()=>boss.rotation.x=0,140)}
 if(skillPulse){let ring=new THREE.Mesh(new THREE.TorusGeometry(1.7,.08,8,40),glow);ring.rotation.x=Math.PI/2;ring.position.copy(hero.position);ring.position.y=.8;world.add(ring);let startT=performance.now();let grow=()=>{let d=(performance.now()-startT)/500;ring.scale.setScalar(1+d*2);ring.material=glow.clone();ring.material.transparent=true;ring.material.opacity=1-d;if(d<1)requestAnimationFrame(grow);else world.remove(ring)};grow();skillPulse=0}
 }
 particles.children.forEach(p=>{p.position.y+=p.userData.v*dt;if(p.position.y>5.5){p.position.y=0;p.position.x=(Math.random()-.5)*22}});
 runeRing.rotation.z=time*.25;fire.intensity=18+Math.sin(time*3)*4;world.children.forEach(o=>{if(o.userData.drift)o.position.x+=Math.sin(time*o.userData.drift)*dt*.18});
 camera.position.x=hero.position.x*.17;camera.lookAt(hero.position.x*.18,.9,-1.5);
 renderer.render(scene,camera);
}
camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();requestAnimationFrame(animate);
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

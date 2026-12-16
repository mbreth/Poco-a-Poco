const animals=['Fish','Dinosaur','Monkey','Bunny','Zombie']
const homes=['Coral reef','Desert','Rainforest','Meadow','Haunted cemetery']
const treats=['Flakes','Cactus fruit','Banana','Carrot','Brains']
const steps=['Baby','Little explorer','Junior','Adolescent','Adult','Champion','Legend']
const draw=(fill,d,cls='')=>'<path class="'+cls+'" fill="'+fill+'" d="'+d+'"/>'
function circles(fill,points,cls=''){return points.map(([x,y,r])=>'<circle class="'+cls+'" fill="'+fill+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>').join('')}
const ink='#302343',peach='#ffb793',brown='#a75b32',ivory='#fff7e0'
function eyes(x,y,gap){
 return circles(ink,[[x-gap,y,5],[x+gap,y,5]],'pupil')+circles('white',[[x-gap+1,y-2,1.7],[x+gap+1,y-2,1.7]],'glint')+
 circles('#fa9185',[[x-gap-6,y+9,4],[x+gap+6,y+9,4]])+'<path fill="none" stroke="'+ink+'" stroke-width="2.8" stroke-linecap="round" d="M'+(x-5)+' '+(y+8)+'q5 8 10 0"/>'
}
function babyArt(i){
 const art=[
 draw('#eb6742','M60 62Q32 8 16 41Q35 72 16 104Q36 121 60 79Z','wiggle')+
 draw('#ffab32','M64 52Q52 14 104 28L122 52Z')+
 '<ellipse cx="101" cy="72" rx="61" ry="42" fill="#ff883e"/>'+
 draw(ivory,'M72 35Q59 74 76 110L94 114Q75 71 91 31Z')+
 draw('#ffce52','M91 78Q59 65 55 84Q75 104 91 78','wiggle')+eyes(127,66,14),
 draw('#269979','M47 91L28 66L56 69L46 46L74 52L76 25L98 38L113 19L121 41Z')+
 draw('#75da88','M10 88Q32 108 58 77Q61 24 113 27Q157 27 153 66Q180 102 118 100L114 126H94L92 113H74L69 126H48L48 110Q16 109 10 88')+
 draw('#f8ed92','M78 106Q97 70 111 94L112 111Q96 117 78 106')+
 circles('#329f77',[[59,89,5],[70,78,4],[48,96,3]])+eyes(119,63,18),
 '<path fill="none" stroke="#a75b32" stroke-width="10" stroke-linecap="round" d="M80 111Q28 138 23 99C17 72 54 79 42 99" class="wiggle"/>'+
 circles(brown,[[91,100,28],[48,58,20],[132,58,20],[91,54,45],[70,120,11],[112,120,11]])+
 circles('#ffd79b',[[48,58,12],[132,58,12],[91,106,14],[76,55,22],[106,55,22],[91,67,25]])+
 draw(brown,'M79 22Q75 9 66 7Q78 3 91 13Q94 2 106 3L99 19Z')+eyes(91,55,18),
 '<g class="wiggle"><ellipse fill="'+ivory+'" cx="71" cy="37" rx="13" ry="34" transform="rotate(-16 71 37)"/><ellipse fill="#ffa5a1" cx="71" cy="35" rx="6" ry="23" transform="rotate(-16 71 35)"/></g>'+
 '<ellipse fill="'+ivory+'" cx="109" cy="36" rx="14" ry="33"/><ellipse fill="#ffa5a1" cx="109" cy="35" rx="6" ry="23"/>'+
 circles(ivory,[[57,104,12],[90,100,29],[90,76,39],[68,119,12],[112,119,12]])+eyes(90,73,15)
 ]
 return '<svg viewBox="0 0 180 140" aria-hidden="true">'+art[i]+'</svg>'
}
let journey=JSON.parse(readPref('pet1')||'null')||{pet:0,items:0,feeds:0}
// One test credit per local profile, separate from completed exercises.
if(new URLSearchParams(location.search).get('growthTest')==='50')journey.growthTestCredit=50
const available=()=>Math.floor(journey.items/10)+(journey.growthTestCredit||0)-journey.feeds
function stage(){return Math.floor(Math.log2(1+journey.feeds/5))}
function savePet(){
 savePref('pet1',JSON.stringify(journey))
 petLink.textContent='My pet'+(available()?' · '+available():'')
 petProgress.textContent=journey.items%10+'/10 to next meal · '+available()+' ready'
}
function earn(){
 journey.items++;savePet()
 if(journey.items%10===0){
 snack.hidden=false;clearTimeout(snackTimer)
 snackTimer=setTimeout(()=>snack.hidden=true,2300)
 }
}
let snackTimer
function growthInfo(){
 const s=Math.min(6,stage()),left=s===6?0:5*(2**(s+1)-1)-journey.feeds
 return {s,left,title:formName(journey.pet,s)+' · '+(steps[s]||'Legend '+(s-5)),remaining:s===6?'Final form reached':left+' more meal'+(left===1?'':'s')+' to grow'}
}
function renderProfile(){
 const {s,left,title,remaining}=growthInfo()
 metrics.innerHTML=[[journey.items,'Exercises'],[total(),'Rounds today'],[available(),'Meals ready']].map(([v,k])=>'<div><b>'+v+'</b>'+k+'</div>').join('')
 petTitle.textContent=title
 petPlace.textContent=homes[journey.pet]+' · Stage '+(s+1)
 growth.max=5*2**s;growth.value=growth.max-left
 needed.textContent=remaining;fed.textContent=journey.feeds+' total fed'
 visit.textContent='Visit '+homes[journey.pet].toLowerCase()+' →'
 petMessage.textContent=journey.items%10+' of 10 exercises toward your next meal.'
 previewForm();petOptions.replaceChildren()
 animals.forEach((name,j)=>{
 const b=document.createElement('button')
 b.setAttribute('aria-pressed',journey.pet===j);b.innerHTML=petArt(j)+name
 b.onclick=()=>{journey.pet=j;savePet();renderProfile();petOptions.children[j].focus({preventScroll:true})}
 petOptions.append(b)
 })
}
let lastFed=-10000,noteTimer
function updatePet(){
 const {s,title,remaining}=growthInfo()
 petName.textContent=title
 petStatus.textContent=remaining+' · '+journey.items%10+'/10 exercises'
 feedPet.textContent='Feed · '+available()
 feedPet.setAttribute('aria-label','Feed '+treats[journey.pet]+' · '+available()+' meals ready')
 habitatBox.style.setProperty('--size',widths[Math.min(6,s)]+'%')
}
function renderPet(){
 lastFed=-10000;petNote.textContent=''
 updatePet();mountWorld(journey.pet)
}
function showPetNote(message){
 petNote.textContent=message;clearTimeout(noteTimer)
 noteTimer=setTimeout(()=>petNote.textContent='',3200)
}
feedPet.onclick=()=>{
 if(!available()){
 const n=10-journey.items%10
 showPetNote(n+' more exercise'+(n===1?'':'s')+' for a meal. You’ve got this!');return
 }
 if(performance.now()-lastFed<1200)return
 const s=stage();journey.feeds++;lastFed=performance.now()
 savePet();updatePet()
 if(s<6&&s!==stage()){
 cancelAnimationFrame(worldFrame);mountWorld(journey.pet)
 document.getElementById('buddy').classList.add('transformed')
 }
 showPetNote(s<6&&s!==stage()?'¡Creció! '+formName(journey.pet,stage())+' unlocked!':'¡Gracias! Your pet loved it ♥')
}
profileBtn.onclick=petAccount.onclick=()=>openPage(10)
exitPet.onclick=()=>openPage(6)
visit.onclick=petLink.onclick=()=>openPage(9)
talkBtn.onclick=()=>openPage(8)
savePet()
openPage(6)

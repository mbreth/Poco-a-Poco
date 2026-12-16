let worldFrame=0
const repeatArt=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
function scenery(i){
 if(i===4)return graveyard()
 const colors=[['#83f2ef','#159ec4','#164d93'],['#ff997b','#ffe7a1','#f79e60'],['#77d3ce','#edffae','#46945d'],['#83cbfc','#fff4d9','#98da60']][i]
 let art='<defs><linearGradient id="sky" x2="0" y2="1">'+colors.map((c,k)=>'<stop offset="'+k/2+'" stop-color="'+c+'"/>').join('')+'</linearGradient></defs><rect width="400" height="800" fill="url(#sky)"/>'
 const cluster=(x,y,r,c)=>circles(c,[[x,y,r],[x-r,y+r*.3,r*.68],[x+r,y+r*.3,r*.73]])
 if(!i){
 art+=draw('#ffffff30','M0 0H400V117Q320 79 198 110T0 107Z')+draw('#ffffff18','M60 0H149L-20 520ZM190 0H221L66 621ZM340 0H430L178 691Z','rays')
 art+=draw('#10549a75','M0 440Q48 406 66 512T153 560Q280 604 400 416V800H0Z')
 art+=repeatArt(5,j=>'<g transform="translate('+(j*33)+' '+(240+15*Math.sin(j*3))+')"><g class="shoal">'+draw('#126e9566','M0 0Q10 -11 24 0Q10 11 0 0L-8 7V-7Z')+'</g></g>')
 art+=draw('#153d78','M0 540Q51 518 77 624T240 653Q340 600 400 509V800H0Z')
 for(let x of [3,24,46,83,338,365,389])art+='<g transform="translate('+x+' '+(x%31+629)+') scale(1 '+(.65+x%8/10)+')">'+draw(x%2?'#2ab79d':'#0b878f','M0 44C-43 -40 18 -76 -6 -170C45 -108 -13 -47 21 36Z','kelp')+'</g>'
 for(let x of [58,313])art+='<path stroke="'+(x===58?'#ff837e':'#fbaf69')+'" stroke-width="12" stroke-linecap="round" fill="none" d="M'+x+' 685v-113m0 62q-32 -4 -32 -47m32 19q26 -4 26 -47m-26 30l-15 -21m41 14l14 -18"/>'
 art+=draw('#ffdda7','M0 644Q48 667 196 649T400 662V800H0Z')+draw('#efb980','M0 696Q77 657 193 698T400 684V800H0Z')
 art+=repeatArt(24,j=>circles('#d3986e',[[j*73%400,680+j*27%120,2+j%4]]))
 art+=draw('#fa8061','M77 677l12 9 15 -4 -7 13 6 14 -16 -6 -13 9 2 -17 -10 -9 12 -1Z')
 }else{
 art+=circles('#fff2ae66',[[280,213,86]])+circles('#fff5bd',[[280,213,61]])
 art+='<g class="clouds">'+cluster(51,201,28,'#fff8edbb')+cluster(342,289,21,'#fff9eebb')+'</g>'
 if(i===1){
 art+=draw('#d7795e','M0 334L53 308L69 328L80 428L158 495L244 420L273 340L321 339L331 406L400 357V800H0Z')+draw('#b85850','M0 379L49 358L73 465L130 504L251 431L274 343L281 444L400 404V694H0Z')
 art+=draw('#ffc36f','M0 471Q100 490 200 458T400 454V800H0Z')+draw('#ed9057','M0 490Q215 566 400 477V800H0Z')
 for(const [x,y,s] of [[42,549,1],[353,530,.74],[310,483,.34]])art+='<g transform="translate('+x+' '+y+') scale('+s+')"><path fill="none" stroke="#378675" stroke-width="18" stroke-linecap="round" d="M0 0V-138M0 -60Q-30 -60 -30 -102M0 -87Q29 -87 29 -122"/>'+cluster(0,-147,7,'#f25d59')+'</g>'
 art+=draw('#ffb972','M0 537Q140 506 400 573V800H0Z')+draw('#eb8e59','M0 682Q205 598 400 674V800H0Z')
 art+=repeatArt(18,j=>'<ellipse fill="#c96848" cx="'+j*99%423+'" cy="'+(612+j*77%190)+'" rx="'+(3+j%8)+'" ry="3"/>')
 art+='<g class="tumble"><g class="roll" stroke="#ab6233" stroke-width="4" fill="none"><circle r="18"/><ellipse rx="12" ry="23" transform="rotate(36)"/><ellipse rx="25" ry="11" transform="rotate(22)"/><path d="M-17 21L17 -21M-19 -16L21 12"/></g></g>'
 }else{
 art+=draw('#69b88b','M0 407Q61 316 150 423T400 350V800H0Z')+draw('#a6d85d','M0 430Q170 516 400 412V800H0Z')+draw('#72bb58','M0 558Q155 493 400 546V800H0Z')
 if(i===2){
 art+=draw('#754b3e','M0 0H61Q17 242 91 650L0 703ZM339 0H400V651L314 695Q387 320 339 0Z')
 art+='<path stroke="#553a35" stroke-width="13" fill="none" d="M0 153Q200 226 400 148M0 529Q230 453 400 541"/>'
 for(let x of [5,98,196,290,385])art+=cluster(x,36+x%54,66,'#18735b')+cluster(x,19,55,'#309555')
 art+=cluster(26,540,64,'#237e53')+cluster(363,571,75,'#217954')
 art+=repeatArt(14,j=>circles('#fff8a0',[[j*79%400,205+j*101%488,2+j%3]],'sparkle'))
 }else{
 art+=cluster(16,475,58,'#398e59')+cluster(377,496,43,'#398e59')
 art+='<g class="butter">'+draw('#a557be','M0 0Q-21 -24 -16 -3Q-7 15 0 0Q7 15 16 -3Q21 -24 0 0','flutter')+'</g>'
 }
 art+=draw(i===2?'#296b4a':'#54a752','M0 651Q205 580 400 657V800H0Z')
 art+=repeatArt(25,j=>{let x=j*109%403,y=642+j*71%155;return '<g class="kelp">'+circles(j%2?'#ffeceb':'#ffacb9',[[x-6,y,6],[x+6,y,6],[x,y-6,6],[x,y+6,6]])+circles('#ffbf49',[[x,y,4]])+'</g>'})
 }
 }
 if(i===2||i===3)art+=repeatArt(9,j=>'<g transform="translate('+(j*79%390)+' 0)"><g class="leafDrift" style="animation-delay:-'+j*.86+'s;animation-duration:'+(5+j%4)+'s">'+draw(i===2?'#aeda45':'#fff7e9','M0 0Q5 -13 16 -6Q12 4 0 0Z')+'</g></g>')
 if(i===1)art+='<g class="shoal"><path d="M0 250q8 -9 16 0q8 -9 16 0M34 270q7 -8 14 0q7 -8 14 0" fill="none" stroke="#975056" stroke-width="3"/></g>'
 return '<svg viewBox="0 0 400 800" preserveAspectRatio="none" aria-hidden="true">'+art+'</svg>'
}
function mountWorld(i){
 zoo.classList.toggle("haunted",i===4)
 let moving=true
 function motionUI(){
 zoo.classList.toggle('moving',moving)
 motionBtn.textContent=moving?'Ⅱ Pause':'▶ Animate'
 motionBtn.setAttribute('aria-label',moving?'Pause habitat':'Animate habitat')
 }
 motionUI()
 motionBtn.onclick=()=>{moving=!moving;motionUI()}
 habitatBox.innerHTML=scenery(i)+(i===0?repeatArt(18,j=>'<span class="foam" style="left:'+((j*67+6)%100)+'%;width:'+(5+j%6*3)+'px;animation-duration:'+(4+j%6)+'s;animation-delay:-'+(j*1.77)+'s"></span>'):'')+
 '<svg id="rig" viewBox="0 0 400 800" preserveAspectRatio="none"><path id="vine" stroke="#604735" stroke-width="6" fill="none"/></svg><div id="buddy">'+petArt(i)+'</div><div id="treat"></div><div id="love">♥</div>'
 const actor=document.querySelector('#buddy'),rope=document.querySelector('#vine'),food=document.querySelector('#treat'),heartEl=document.querySelector('#love')
 food.textContent=['• • •','🟣','🍌','🥕','🧠'][i]
 if(i===2&&stage()<4)actor.querySelector('svg').insertAdjacentHTML('beforeend','<path d="M70 96Q26 84 37 23" fill="none" stroke="#a75b32" stroke-width="12" stroke-linecap="round"/><circle cx="37" cy="23" r="9" fill="#ffd79b"/>')
 const pupils=actor.querySelectorAll('.pupil'),glints=actor.querySelectorAll('.glint')
 actor.setAttribute('role','button');actor.tabIndex=0;actor.setAttribute('aria-label','Play with '+animals[i])
 let previous=performance.now(),t=0,tap=-1e5,px=0,py=0,direction=1,particles=[],lastBurst=0,remaining=0
 function pop(kind,x,y){
 const el=document.createElement('span')
 el.className='petPop '+kind
 const size=12+Math.random()*20
 if(kind==='air'){el.style.width=el.style.height=size+'px'}else el.textContent=kind==='love'?'♥':'✦'
 habitatBox.append(el)
 particles.push({el,x,y,birth:performance.now(),dx:(Math.random()-.5)*120,life:kind==='air'?2.8:1.1,air:kind==='air',lift:.7+Math.random()*.55})
 }
 function react(){
 const now=performance.now()
 if(now-tap<200)return
 tap=now
 if(i===0){remaining=10;lastBurst=0}
 else if(i===3||i===2)for(let j=0;j<7;j++)pop(i===3?'love':'star',px+(Math.random()-.5)*actor.offsetWidth,py-actor.offsetHeight*.35)
 }
 actor.onpointerdown=e=>{if(e.isPrimary&&e.button===0){e.preventDefault();react()}}
 actor.onclick=e=>{if(e.detail===0)react()}
 actor.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();react()}}
 function run(now){
 if(page!==9)return
 if(moving)t+=Math.min(.08,(now-previous)/1000)
 previous=now
 const f=(now-lastFed)/1000,u=Math.max(0,(now-tap)/1000)
 const w=habitatBox.clientWidth,h=habitatBox.clientHeight,ratio=actor.offsetHeight/h
 let x=.5,y=.52,angle=0,stretch=1
 const span=Math.min(.35,.49-actor.offsetWidth/w*.49)
 if(i===0){
 const a=.97*t+.18*Math.sin(1.5*t)
 x+=span*Math.sin(a);y+=.137*Math.sin(1.57*t)+.04*Math.sin(2.33*t)
 direction=Math.cos(a)>=0?1:-1;angle=direction*10*Math.cos(1.57*t)
 stretch=1+.035*Math.sin(9*t)
 }else if(i===2&&stage()<4){
 const leap=u<.95?4*(u/.95)*(1-u/.95):0
 x+=Math.min(.24,span)*Math.sin(2*t);y=.49+.061*Math.cos(4*t)-leap*(moving?.19:.035)
 angle=-22*Math.sin(2*t)+leap*12
 const a=angle*Math.PI/180,unit=actor.offsetWidth/180
 const handX=x+unit*(-53*Math.cos(a)+47*Math.sin(a))/w
 const handY=y+unit*(-53*Math.sin(a)-47*Math.cos(a))/h
 rope.setAttribute('d','M200 190 Q'+(200+leap*40)+' 200 '+handX*400+' '+handY*800)
 }else{
 const a=t*(i===4?.57:i===1?.82:.91)
 x+=span*Math.sin(a);direction=Math.cos(a)>=0?1:-1
 const bounce=Math.abs(Math.sin(t*(i===1?6:3.7)))
 y=.745-.45*ratio-(i===1||i===2||i===4?.019:.09)*bounce
 angle=i===1?3*Math.sin(t*6):direction*6*Math.cos(t*7.4)
 if(i===4){
 y=.73-.44*ratio-.018*Math.sin(5*t)
 angle=7*Math.sin(t*3)
 if(u<1){stretch+=.18*Math.sin(Math.PI*u);y-=.07*Math.sin(Math.PI*u);actor.style.filter='drop-shadow(0 0 16px #abff59)'}else actor.style.filter=''
 }else if(i===1){
 const wide=u<1.25?Math.min(1,u*12,(1.25-u)*4):0
 for(const eye of pupils)eye.setAttribute('r',5+6.5*wide)
 for(const dot of glints)dot.setAttribute('r',1.7+1.65*wide)
 y-=wide*.012
 }else if(u<1.05){
 const jump=Math.abs(Math.sin(Math.PI*2*u/1.05))
 y-=(moving?.14:.025)*jump;angle+=14*Math.sin(12*u)
 }
 }
 if(f<1.2&&moving)y-=.025*Math.sin(Math.PI*f/1.2)
 px=w*x;py=h*y
 actor.style.transform='translate('+px+'px,'+py+'px) translate(-50%,-50%) rotate('+angle+'deg) scaleX('+(direction*stretch)+')'
 if(remaining&&now-lastBurst>78){
 pop('air',px+direction*actor.offsetWidth*(stage()>=4?.31:.25),py+actor.offsetHeight*.035)
 remaining--;lastBurst=now
 }
 particles=particles.filter(p=>{
 const age=Math.max(0,(now-p.birth)/1000/p.life)
 if(age>=1){p.el.remove();return false}
 const drift=p.air?Math.sin(12*age)*15:0
 const lift=moving?(p.air?h*.81:120*p.lift):40
 p.el.style.transform='translate('+(p.x+p.dx*age+drift)+'px,'+(p.y-lift*age)+'px) translate(-50%,-50%) scale('+(.48+age)+')'
 p.el.style.opacity=Math.min(1,(1-age)*4)
 return true
 })
 food.style.opacity=f<.55?1:0
 food.style.transform='translate('+px+'px,'+(80+(py-80)*Math.min(f/.55,1))+'px) translate(-50%,-50%)'
 heartEl.style.opacity=f>.5?Math.max(0,1-(f-.5)/1.3):0
 heartEl.style.transform='translate('+px+'px,'+(py-actor.offsetHeight*.4-55*Math.min(f,2))+'px) translate(-50%,-50%)'
 worldFrame=requestAnimationFrame(run)
 }
 run(previous)
}

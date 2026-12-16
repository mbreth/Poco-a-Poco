const names=['Word match','Sentences','Memory','Quick pick','Listening','Spelling']
const descriptions=['Pair translations','Build a sentence','Flip the cards','Choose a meaning','Hear Spanish','Type the word']
const icons=[
'M4 4h6v6H4z M14 14h6v6h-6z M15 6h5l-2-2m2 2-2 2M9 18H4l2 2m-2-2 2-2',
'M4 5h16v12H9l-5 4z M8 9h8M8 13h5',
'M9 5h12v16H9z M6 17H3V2h12 M15 10l2 3-2 3-2-3z',
'M13 2L4 14h7l-1 8 10-13h-8z',
'M3 14v-2a9 9 0 0118 0v2 M3 13h5v7H5a2 2 0 01-2-2z M21 13h-5v7h3a2 2 0 002-2z',
'M4 16L17 3l4 4L8 20l-5 1z M14 6l4 4M4 16l4 4']
const level=document.querySelector('#level')
const menuEl=document.querySelector('#menu')
function readPref(k){try{return localStorage.getItem('poco-'+k)}catch{return null}}
function savePref(k,v){try{localStorage.setItem('poco-'+k,v)}catch{}}
for(const t of [...topics,'Mix it up'])topic.add(new Option(t,t))
topic.value=readPref('topic')||'Everyday';level.value=readPref('level')||'Beginner'
for(const select of [level,topic])select.onchange=()=>{savePref(select.id,select.value);openPage(page)}
names.forEach((name,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[i]+'"/></svg><b>'+name+'</b><span>'+descriptions[i]+'</span>'
 b.onclick=()=>openPage(i);menuEl.append(b)
})
function refill(size){
 const fresh=shuffle(pool().filter(p=>!deck.includes(p)))
 deck.push(...fresh)
}
function today(){return new Date().toDateString()}
function total(){return readPref('date')===today()?Number(readPref('rounds')):0}
function homeStats(){
 let n=total()
 meter(Math.min(n,3),3,'DAILY GOAL · '+n+' ROUND'+(n===1?'':'S'))
 daily.textContent=pool().length+' words'
 dailyNote.textContent=n>=3?'¡Excelente! Daily goal reached.':'Finish 3 rounds today. Progress saves on this device.'
}
let returnHome=false
win.addEventListener('beforetoggle',e=>{if(e.newState==='open')review.scrollTop=0})
win.onclose=()=>{
 savePref('rounds',total()+1);savePref('date',today())
 if(returnHome){returnHome=false;openPage(6)}else advance()
}
backMenu.onclick=()=>{returnHome=true;win.close()}
homeBtn.onclick=()=>{if(page!==6)openPage(6)}
libraryBtn.onclick=()=>{searchWords.value='';openPage(page===7?6:7)}
const normalizeWord=s=>s.trim().toLowerCase().normalize('NFC').replace(/\s+/g,' ')
const loose=s=>normalizeWord(s).normalize('NFD').replace(/[\u0301\u0308]/g,'').normalize('NFC')
function showList(){
 let list=pool().filter(p=>loose(p.join(' ')).includes(loose(searchWords.value))).sort((a,b)=>a[0].localeCompare(b[0]))
 meter(0,0,list.length+' WORDS')
 listing.replaceChildren()
 if(!list.length)listing.textContent='No matches. Try another topic or level.'
 for(const [en,es] of list){
 const b=document.createElement('button')
 b.innerHTML='<span>'+en+'</span><b lang="es">'+es+'</b><span aria-hidden="true">▶</span>'
 b.onclick=()=>say(es,()=>{b.lastChild.textContent='–'})
 listing.append(b)
 }
}
searchWords.oninput=showList
function say(es,fail){
 try{
 const synth=window.speechSynthesis;synth.cancel()
 const u=new SpeechSynthesisUtterance(es);u.lang='es-MX';u.rate=.84
 const voices=synth.getVoices()
 const voice=voices.find(v=>/^es[-_]MX/i.test(v.lang))||voices.find(v=>/^es/i.test(v.lang))
 if(voices.length&&!voice){fail();return}
 if(voice){u.voice=voice;u.lang=voice.lang}
 u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))fail()}
 synth.speak(u)
 }catch{fail()}
}
let items,index,points,locked,historyList
function beginDrill(){
 if(deck.length<5)refill(5)
 items=deck.splice(0,5);index=points=0;historyList=[];ask()
}
function ask(){
 locked=false;meter(index,5,'WORD '+(index+1)+' OF 5')
 const [en,es]=items[index]
 instruction.textContent=page===5?'WRITE IN SPANISH':page===4?'LISTEN AND CHOOSE':'CHOOSE THE MEANING'
 question.textContent=page===5?en:page===4?'What did you hear?':es
 speak.hidden=page===5;spell.hidden=page!==5;guess.value='';guess.disabled=false
 submitWord.disabled=false;accents.hidden=false;goOn.hidden=true;response.textContent=''
 options.replaceChildren()
 if(page!==5){
 const others=shuffle(pool().filter(p=>p[0]!==en&&p[1]!==es)).slice(0,3)
 for(const [choice] of shuffle([...others,items[index]])){
 const b=document.createElement('button');b.textContent=choice;b.onclick=()=>grade(choice);options.append(b)
 }
 }
 if(page===4)speak.click()
}
speak.onclick=()=>{
 const item=items[index]
 say(item[1],()=>{if(items[index]===item&&!locked){question.textContent=item[1];response.textContent='Audio unavailable. Match the written word.'}})
}
function grade(value){
 if(locked||!value.trim())return
 locked=true;earn()
 const [en,es]=items[index],target=page===5?es:en
 const correct=normalizeWord(value)===normalizeWord(target)
 if(correct)points++
 historyList.push((correct?'✓ ':'↻ ')+en+' — '+es)
 for(const b of options.children){
 b.disabled=true
 if(b.textContent===en)b.className='rightChoice'
 else if(b.textContent===value)b.className='wrongChoice'
 }
 guess.disabled=true;submitWord.disabled=true;accents.hidden=true
 speak.hidden=false
 response.textContent=(correct?'¡Muy bien! ':loose(value)===loose(target)?'Check the accent. ':'Review this pair. ')+en+' = '+es
 goOn.hidden=false;goOn.textContent=index===4?'See results':'Next word →'
 meter(index+1,5,'SCORE · '+points+' / '+(index+1))
}
spell.onsubmit=e=>{e.preventDefault();grade(guess.value)}
for(const ch of 'áéíóúñü'){
 const b=document.createElement('button');b.type='button';b.textContent=ch
 b.onmousedown=e=>e.preventDefault()
 b.onclick=()=>{guess.setRangeText(ch,guess.selectionStart,guess.selectionEnd,'end');guess.focus()}
 accents.append(b)
}
goOn.onclick=()=>{
 if(++index<5){ask();return}
 win.querySelector('h2').textContent=points===5?'¡Perfecto!':'Round complete'
 stats.textContent=points+' of 5 correct';review.innerHTML=historyList.join('<br>');win.showModal()
}

const modes=[...document.querySelectorAll('#modes button')]
const levelMenu=document.querySelector('#level'), memoryPage=document.querySelector('#memory')
let page=0,test=false,first,turns,lessonDeck=[],quiz,q,words,chosen,results,graded,assisted
function active(list,n){list.forEach((b,i)=>b.setAttribute('aria-pressed',i===n))}
function openPage(n){
 clearTimeout(timer);busy=false;page=n;round=0;deck=[];lessonDeck=[]
 if(window.speechSynthesis)speechSynthesis.cancel()
 active(modes,+test)
 ;[original,sentence,memoryPage,drill,lobby,lex,chat,zoo,profilePage].forEach((el,i)=>el.hidden=i!==(n>=3&&n<=5?3:n>=6?n-2:n))
 topic.hidden=n===1||n>=8
 scene.hidden=n!==8
 document.querySelector('article').hidden=n>=9
 document.querySelector('#filters').hidden=n>=9
 petLink.hidden=n>=9
 document.body.classList.toggle('visiting',n===9)
 petProgress.hidden=n>=9
 profileBtn.hidden=n>=9
 cancelAnimationFrame(worldFrame)
 snack.hidden=true
 homeBtn.lastChild.textContent=n===6?'Poco a Poco':'‹  Games'
 if(n===10)renderProfile()
 document.querySelector('h1').textContent=[...names,'¡Hola, amigo!','Word list','Let’s talk','My pet'][n]
 window.scrollTo(0,0)
 advance()
}
modes.forEach((b,i)=>b.onclick=()=>{if(+test!==i){test=!!i;openPage(1)}})
topic.onchange=levelMenu.onchange=()=>openPage(page)

function advance(){
 win.querySelector('h2').textContent='¡Muy bien!'
 next.textContent='Next round →'
 if(page===0)start()
 if(page===1)beginQuiz()
 if(page===2)beginMemory()
 if(page>=3&&page<=5)beginDrill()
 if(page===6)homeStats()
 if(page===7)showList();if(page===8)beginChat();if(page===9)renderPet()
}
function meter(n,total,label){
 count.textContent=label
 bar.innerHTML=Array.from({length:total},(_,i)=>i<n?'<i style="background:#54c99c"></i>':'<i></i>').join('')
}
function memoryMeter(){meter(score,6,score+'/6 PAIRS · '+turns+(turns===1?' TURN':' TURNS'))}
function beginMemory(){
 first=null;busy=false;score=turns=0;memoryMeter()
 if(deck.length<6)refill(6)
 pairs=deck.splice(0,6);cards.replaceChildren()
 memo.textContent='Flip two cards to find a translation.'
 const cactus=document.querySelector('article svg').outerHTML
 shuffle(pairs.flatMap((p,i)=>p.map((w,k)=>({w,i,k})))).forEach(({w,i,k},j)=>{
 const b=document.createElement('button')
 b.innerHTML='<span aria-hidden="true">'+cactus+'</span><span lang="'+(k?'es':'en')+'">'+w+'</span>'
 if(w.length>11)b.lastChild.style.fontSize='clamp(11px,3.1vw,15px)';b.dataset.n=i;b.dataset.label='Card '+(j+1);b.setAttribute('aria-label',b.dataset.label)
 b.onclick=()=>{
 if(busy||b===first)return
 b.className='up';b.setAttribute('aria-label',w)
 if(!first){first=b;memo.textContent='Find the matching word.';return}
 const a=first;first=null;turns++
 if(a.dataset.n===b.dataset.n){
 score++;earn();a.className=b.className='up found';a.disabled=b.disabled=true
 memo.textContent=pairs[i].join(' = ')
 if(score===6){stats.textContent='6 pairs in '+turns+' turns';review.innerHTML=pairs.map(p=>p.join(' — ')).join('<br>');timer=setTimeout(()=>win.showModal(),650)}
 }else{
 busy=true;memo.textContent='Keep going · Otra vez'
 timer=setTimeout(()=>{for(const x of [a,b]){x.className='';x.setAttribute('aria-label',x.dataset.label)}busy=false},1050)
 }
 memoryMeter()
 }
 cards.append(b)
 })
}
function beginQuiz(){
 if(!lessonDeck.length)lessonDeck=shuffle([...lessons[levelMenu.selectedIndex]])
 quiz=lessonDeck.splice(0,5);q=0;results=[];showQuestion()
}
function showQuestion(){
 graded=assisted=false;chosen=[];bank.replaceChildren()
 meter(q,5,(test?'TEST':'LEARN')+' · '+(q+1)+' OF 5')
 const [en,es]=quiz[q];window.scrollTo(0,0);promptText.textContent=en;words=es.split(' ')
 let order=shuffle([...words]);if(order.join(' ')===es)order.push(order.shift())
 order.forEach(w=>{
 const b=document.createElement('button');b.className='tile';b.textContent=w
 b.onclick=()=>{if(!graded){chosen.push(b);render()}}
 bank.append(b)
 })
 helpTile.disabled=false;helpTile.hidden=test;check.textContent='Check';render()
}
function render(){
 answer.replaceChildren()
 for(const b of bank.children)b.disabled=chosen.includes(b)
 chosen.forEach((src,i)=>{
 const b=src.cloneNode(true);b.disabled=false
 b.onclick=()=>{if(!graded){chosen.splice(i,1);render()}}
 answer.append(b)
 })
 undo.disabled=!chosen.length;check.disabled=chosen.length!==words.length
 feedback.textContent=chosen.length?'Tap a word above to put it back.':test?'One try. Only the target word order scores.':'Use every word. Tap Hint for the next word.'
}
undo.onclick=()=>{chosen.pop();render()}
function prefix(){let i=0;while(i<chosen.length&&chosen[i].textContent===words[i])i++;return i}
helpTile.onclick=()=>{
 let i=prefix();if(i===words.length)return
 assisted=true;chosen.length=i
 chosen.push([...bank.children].find(b=>!chosen.includes(b)&&b.textContent===words[i]))
 render();feedback.textContent='Hint · '+quiz[q][2]
}
check.onclick=()=>{
 if(graded){
 if(++q<5)return showQuestion()
 const total=results.filter(r=>r.correct).length
 win.querySelector('h2').textContent=test?'Test complete':'Practice complete'
 stats.textContent=total+'/5 target sentences matched'+(test?'':' · '+results.filter(r=>r.assisted).length+' assisted')
 review.innerHTML=quiz.map(([en,es],i)=>(results[i].correct?'✓ ':'↻ ')+en+'<br><b lang="es">'+es+'</b>').join('<hr>')
 review.scrollTop=0;win.showModal();return
 }
 if(chosen.length!==words.length)return
 let correct=prefix()===words.length
 if(!correct&&!test){
 assisted=true;chosen.length=prefix();render()
 feedback.textContent='Try again. Continue with “'+words[chosen.length]+'”. '+quiz[q][2];return
 }
 graded=true;earn();results.push({correct,assisted});meter(q+1,5,(test?'TEST':'LEARN')+' · '+(q+1)+' OF 5')
 feedback.textContent=(correct?'¡Muy bien! ':'Target: '+quiz[q][1]+' ')+quiz[q][2]
 undo.disabled=helpTile.disabled=true
 check.textContent=q===4?'See results':'Next →'
}


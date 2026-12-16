// Each conversational turn has a prompt, a goal in English and a model reply.
const scenes=['Restaurant','Hotel','Market']
const scripts=[
[
`¡Buenas tardes! ¿Mesa para cuántos?|Ask for a table for two.|Una mesa para dos, por favor.
¿Adentro o afuera?|Choose outside.|Afuera, gracias.
¿Qué quieren tomar?|Ask for two waters.|Dos aguas, por favor.
¿Qué van a comer?|Order chicken with rice.|Pollo con arroz, por favor.
¿Algo más?|Ask for the bill.|La cuenta, por favor.`,
`¡Hola! ¿Tiene reservación?|Say you have a reservation.|Sí, tengo una reservación.
¿A nombre de quién?|Give the name García.|A nombre de García.
¿Cuántas noches se queda?|Say two nights.|Dos noches.
¿Necesita ayuda con las maletas?|Accept help.|Sí, por favor. Muchas gracias.
Aquí tiene la llave.|Ask where the elevator is.|¿Dónde está el elevador?`,
`¡Buenos días! ¿Qué busca?|Ask for apples.|Busco manzanas.
¿Rojas o verdes?|Choose green.|Verdes, por favor.
¿Cuántas quiere?|Ask for four.|Quiero cuatro.
¿Necesita una bolsa?|Decline a bag.|No, gracias. Tengo una.
Son treinta pesos. ¿Cómo paga?|Pay in cash.|Pago en efectivo.`
],
[
`Hoy tenemos sopa y pescado. ¿Qué le gustaría saber?|Ask what comes with the fish.|¿Con qué viene el pescado?
Viene con arroz. ¿Le parece bien?|Ask to substitute vegetables.|¿Podría cambiar el arroz por verduras?
Claro. ¿Y para tomar?|Ask for lemonade without sugar.|Una limonada sin azúcar, por favor.
¿Todo bien con su comida?|Politely ask for another fork.|Sí, ¿me podría traer otro tenedor?
¿Le traigo la cuenta?|Ask to pay by card.|Sí, ¿puedo pagar con tarjeta?`,
`Su habitación todavía no está lista.|Ask when it will be ready.|¿A qué hora estará lista?
A las tres. ¿Va a esperar aquí?|Ask to leave your luggage.|¿Puedo dejar aquí mis maletas?
Claro. ¿Necesita algo más?|Ask for a nearby lunch spot.|¿Hay algún lugar cerca para comer?
Hay una cafetería enfrente.|Ask how late it stays open.|¿Hasta qué hora está abierta?
Hasta las seis. ¡Nos vemos más tarde!|Say you'll return around three.|Gracias, volveré como a las tres.`,
`Le recomiendo estos mangos.|Ask how much a kilo costs.|¿Cuánto cuesta el kilo?
Cuarenta pesos. ¿Los quiere para hoy?|Say you want them for tomorrow.|Los quiero para mañana.
Entonces le doy estos. ¿Cuántos kilos?|Ask for half a kilo.|Medio kilo, por favor.
¿Le pongo algo más?|Ask if they have ripe avocados.|¿Tiene aguacates maduros?
Sí, me quedan dos.|Ask for both and the total.|Me llevo los dos. ¿Cuánto es en total?`
],
[
`Se nos acabó el platillo que pidió. Una disculpa.|Ask what they would suggest instead.|¿Qué me recomendaría en su lugar?
Podría ofrecerle el mole de la casa.|Ask whether it contains peanuts.|¿Sabe si lleva cacahuate?
Sí, pero el caldo de verduras no lleva.|Ask how long the soup would take.|¿Cuánto tardarían en servir el caldo?
Unos veinte minutos.|Explain that you have to leave in fifteen.|Me temo que tengo que irme en quince minutos.
Podemos prepararle una ensalada enseguida.|Accept if they can pack it to go.|Perfecto, siempre y cuando me la puedan poner para llevar.`,
`Veo que su reserva se canceló ayer.|Say you hadn't requested a cancellation.|Yo no había solicitado que se cancelara.
¿Tendrá a la mano el correo de confirmación?|Offer to forward the email.|Si me da su dirección, se lo reenvío enseguida.
Ya lo recibí. Solo nos queda una suite.|Ask if they could honor the original rate.|¿Sería posible que respetaran la tarifa original?
Tendría que consultarlo con la gerente.|Ask to be notified as soon as she answers.|Le agradecería que me avisara en cuanto le responda.
Nos autorizó la tarifa. Disculpe la confusión.|Thank them for resolving the issue.|Muchas gracias por haberlo solucionado.`,
`Estas piezas se elaboran a mano.|Ask how long each one takes to make.|¿Cuánto tardan en elaborar cada pieza?
Unos tres días. Podemos personalizarlas.|Ask whether your initials could be engraved.|¿Habría manera de que grabaran mis iniciales?
Sí, aunque tendría un costo adicional.|Request a quote including shipping.|¿Me podría dar un presupuesto que incluya el envío?
Claro. ¿Para cuándo las necesita?|Say you'd like them before Friday if possible.|De ser posible, quisiera recibirlas antes del viernes.
Solo con envío urgente. ¿Le parece bien?|Agree provided they confirm the date in writing.|De acuerdo, con tal de que me confirmen la fecha por escrito.`
]]
let dialogue,turn,retries,chatReady
function beginChat(){
 dialogue=scripts[level.selectedIndex][scene.selectedIndex].split('\n').map(l=>l.split('|'))
 turn=retries=0;showTurn()
}
function showTurn(){
 chatReady=false;chatNext.hidden=true;chatTip.textContent=''
 meter(turn,5,'CONVERSATION · '+(turn+1)+' OF 5')
 const [line,goal,reply]=dialogue[turn]
 npc.textContent=line;mission.textContent=goal
 listenLine.onclick=()=>say(line,()=>chatTip.textContent='Read the line above. Your device has no available Spanish voice.')
 const other=shuffle(dialogue.filter(x=>x[2]!==reply)).slice(0,2)
 answers.replaceChildren()
 for(const [,meaning,text] of shuffle([...other,dialogue[turn]])){
 const b=document.createElement('button');b.textContent=text;b.lang='es'
 b.onclick=()=>{
 if(chatReady)return
 if(text!==reply){
 retries++;b.disabled=true
 chatTip.textContent='That’s a useful reply for a different goal — '+meaning+' Try another.'
 return
 }
 chatReady=true;earn();b.className='chosenReply'
 for(const el of answers.children)el.disabled=true
 chatTip.textContent=['¡Bien hecho!','¡Muy bien!','¡Eso es!','¡Excelente!','¡Lo lograste!'][turn]
 chatNext.hidden=false;chatNext.textContent=turn===4?'Finish conversation':'Continue →'
 meter(turn+1,5,'CONVERSATION · '+(turn+1)+' OF 5')
 }
 answers.append(b)
 }
 window.scrollTo(0,0)
}
scene.onchange=beginChat
chatNext.onclick=()=>{
 if(++turn<5){showTurn();return}
 win.querySelector('h2').textContent='¡Lo lograste!'
 stats.textContent='All 5 replies completed'+(retries?' · Your persistence paid off!':'!')
 review.innerHTML=dialogue.map(([a,,b])=>a+'<br><b>'+b+'</b>').join('<hr>')
 next.textContent='Next conversation →';scene.selectedIndex=(scene.selectedIndex+1)%3
 win.showModal()
}

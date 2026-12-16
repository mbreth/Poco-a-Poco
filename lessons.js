// English | Spanish phrase tiles | teaching note
const lessons = [
[
"I want to learn Spanish.|Quiero aprender español.|After quiero, keep aprender in the infinitive.",
"We're going to the park.|Vamos al parque.|A + el contracts to al.",
"My wife is thirsty.|Mi esposa tiene sed.|Spanish uses tener for thirst.",
"I have two brothers.|Tengo dos hermanos.|Tengo already tells us the speaker is yo.",
"The cat sleeps here.|El gato duerme aquí.|Dormir changes to duerme for él or ella.",
"I like this book.|Me gusta este libro.|Use gusta with a single thing you like.",
"We need more water.|Necesitamos más agua.|Más with an accent means more.",
"Where is the bathroom?|¿Dónde está el baño?|Use estar to ask where something is.",
"My house is small.|Mi casa es pequeña.|Pequeña agrees with casa.",
"I want to go to the store.|Quiero ir a la tienda.|After quiero, use ir. A la stays separate.",
"We eat fresh bread for breakfast.|Desayunamos pan fresco.|Desayunar means to eat breakfast.",
"My dog is very friendly.|Mi perro es muy amigable.|Muy comes before the adjective.",
"I don't understand the question.|No entiendo la pregunta.|No goes right before the verb.",
"Do you have time to practice?|¿Tienes tiempo para practicar?|Para introduces the purpose.",
"She wants to cook tonight.|Ella quiere cocinar esta noche.|Esta noche means tonight."
],
[
"I still make mistakes, but I want to keep learning.|Todavía cometo errores, pero quiero seguir aprendiendo.|Seguir + gerund means to keep doing something.",
"My wife and I want to learn Spanish together.|Mi esposa y yo queremos aprender español juntos.|A group that includes you takes queremos.",
"Even though I'm busy, I practice every day.|Aunque estoy ocupado, practico todos los días.|Use the indicative for a fact after aunque.",
"I'll do the best I can.|Haré lo mejor que pueda.|Haré is the irregular future of hacer.",
"We just got home.|Acabamos de llegar a casa.|Acabar de + infinitive describes something just completed.",
"I forgot to buy milk.|Se me olvidó comprar leche.|Se me olvidó frames forgetting as unintentional.",
"Have you eaten yet?|¿Ya has comido?|Has + past participle forms the present perfect.",
"I was reading when you called me.|Estaba leyendo cuando me llamaste.|The ongoing action sets the scene for the call.",
"We have to leave before eight.|Tenemos que salir antes de las ocho.|Tener que + infinitive expresses an obligation.",
"Could you help me find my keys?|¿Podrías ayudarme a encontrar mis llaves?|Podrías makes a polite request.",
"I used to walk to school.|Antes caminaba a la escuela.|The imperfect describes a past habit.",
"I'm going to take advantage of the weekend to rest.|Voy a aprovechar el fin de semana para descansar.|Aprovechar means to make good use of something.",
"I hope you have a good day.|Espero que tengas un buen día.|A wish for someone else uses the subjunctive tengas.",
"I don't know what I want to eat.|No sé qué quiero comer.|Qué keeps its accent in an indirect question.",
"We've been waiting for an hour.|Llevamos una hora esperando.|Llevar + duration + gerund describes an ongoing action."
],
[
"If I had more time, I would travel more often.|Si tuviera más tiempo, viajaría con más frecuencia.|Pair the imperfect subjunctive with the conditional for a hypothetical situation.",
"I would have gone if you had told me.|Habría ido si me hubieras avisado.|This pairs a conditional perfect result with an unreal past condition.",
"By the time you arrive, we'll have finished.|Para cuando llegues, ya habremos terminado.|Llegues points to a future event. Habremos terminado is future perfect.",
"I doubt they'll arrive on time.|Dudo que lleguen a tiempo.|Doubt triggers the subjunctive lleguen.",
"She asked me to call her as soon as I arrived.|Me pidió que la llamara en cuanto llegara.|A request in the past calls for the imperfect subjunctive.",
"No matter how hard I try, I can't remember his name.|Por más que lo intento, no logro recordar su nombre.|Por más que introduces an effort that fails to change the result.",
"If only we had left earlier!|¡Ojalá hubiéramos salido más temprano!|Ojalá with the past perfect subjunctive expresses regret.",
"I'll lend you my car as long as you take care of it.|Te prestaré mi carro con tal de que lo cuides.|Con tal de que introduces a condition and takes the subjunctive.",
"I don't think she realized what happened.|No creo que se haya dado cuenta de lo que pasó.|Haya dado places the doubted event in the past.",
"Even if it rains tomorrow, we'll go out.|Aunque llueva mañana, saldremos.|Llueva treats rain as a possibility.",
"I wish you were here with us.|Ojalá estuvieras aquí con nosotros.|The imperfect subjunctive can express a wish about the present.",
"Had I known, I would have stayed home.|De haberlo sabido, me habría quedado en casa.|De + perfect infinitive can introduce an unreal past condition.",
"I'll explain it to you so that you can do it yourself.|Te lo explicaré para que puedas hacerlo por tu cuenta.|Para que introduces a purpose with a different subject.",
"She spoke to me as if we had known each other for years.|Me habló como si nos conociéramos desde hacía años.|Como si takes the subjunctive even when describing an impression.",
"Whatever happens, we'll keep learning together.|Pase lo que pase, seguiremos aprendiendo juntos.|Pase lo que pase is a fixed expression meaning whatever happens."
]
].map(level=>level.map(line=>line.split('|')))

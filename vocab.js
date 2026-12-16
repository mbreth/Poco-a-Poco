// Each topic has three lists in increasing difficulty.
const topics=['Everyday','Food','Verbs','Travel','Workshop','People','Nature','Feelings','Time','Shopping']
const rows=[
['',
'pillow almohada,blanket cobija,shower regadera,mirror espejo,drawer cajón,stairs escaleras,carpet alfombra,broom escoba,towel toalla,shelf estante,soap jabón,ceiling techo',
'doorway umbral,attic ático,basement sótano,gutter canalón,latch pestillo,railing barandal,pantry despensa,drain desagüe,skylight tragaluz,landlord arrendador,tenant inquilino,lease arrendamiento'],
['',
'cucumber pepino,carrot zanahoria,garlic ajo,shrimp camarón,flour harina,lettuce lechuga,pineapple piña,beef res,peach durazno,strawberry fresa,juice jugo,dessert postre',
'yeast levadura,dough masa,broth caldo,parsley perejil,clove clavo,yolk yema,rind cáscara,filling relleno,strainer colador,whisk batidor,ladle cucharón,griddle comal'],
['',
'choose elegir,bring traer,return volver,find encontrar,lose perder,share compartir,drive manejar,forget olvidar,remember recordar,decide decidir,ask preguntar,answer responder',
'postpone aplazar,overcome superar,undertake emprender,achieve lograr,assume suponer,regret lamentar,prevent prevenir,insist insistir,require requerir,encourage fomentar,distinguish distinguir,acknowledge reconocer'],
['',
'flight vuelo,immigration migración,highway carretera,arrival llegada,platform andén,luggage equipaje,reservation reserva,seat asiento,route ruta,corner esquina,delay retraso,bridge puente',
'layover escala,customs aduana,detour desvío,roundabout glorieta,boarding embarque,toll peaje,runway pista,crossing cruce,commute trayecto diario,accommodation alojamiento,embassy embajada,consulate consulado'],
['',
'gear engrane,bearing rodamiento,shaft eje,pulley polea,belt correa,clamp abrazadera,pliers pinzas,saw sierra,level nivel,ruler regla,thickness espesor,depth profundidad',
'tolerance tolerancia,clearance holgura,thread rosca,bevel bisel,groove ranura,seal sello,gasket junta,flange brida,alloy aleación,hardness dureza,roughness rugosidad,wear desgaste'],
['mother madre,father padre,sister hermana,brother hermano,daughter hija,son hijo,wife esposa,husband esposo,baby bebé,family familia,grandfather abuelo,grandmother abuela',
'neighbor vecino,cousin primo,uncle tío,aunt tía,niece sobrina,nephew sobrino,couple pareja,relative pariente,guest invitado,boss jefe,teacher maestro,coworker compañero de trabajo',
'ancestor antepasado,descendant descendiente,heir heredero,witness testigo,guardian tutor,brother-in-law cuñado,stepdaughter hijastra,acquaintance conocido,foreigner extranjero,spokesperson portavoz,volunteer voluntario,host anfitrión'],
['tree árbol,flower flor,sea mar,river río,lake lago,sky cielo,cloud nube,rain lluvia,snow nieve,wind viento,bird pájaro,mountain montaña',
'forest bosque,waterfall cascada,leaf hoja,branch rama,seed semilla,root raíz,thunder trueno,lightning relámpago,fog niebla,wave ola,sand arena,island isla',
'drought sequía,flood inundación,landslide deslave,cliff acantilado,swamp pantano,tide marea,slope ladera,hail granizo,drizzle llovizna,dew rocío,frost escarcha,meadow pradera'],
['happy feliz,sad triste,tired cansado,angry enojado,nervous nervioso,calm tranquilo,afraid asustado,bored aburrido,excited emocionado,surprised sorprendido,love amor,fear miedo',
'proud orgulloso,worried preocupado,relieved aliviado,grateful agradecido,confused confundido,lonely solo,jealous celoso,embarrassed avergonzado,disappointed decepcionado,hope esperanza,joy alegría,trust confianza',
'longing anhelo,remorse remordimiento,resentment rencor,unease inquietud,astonishment asombro,contempt desprecio,tenderness ternura,helplessness impotencia,grief duelo,empathy empatía,bitterness amargura,uncertainty incertidumbre'],
['clock reloj,hour hora,minute minuto,week semana,month mes,year año,yesterday ayer,now ahora,later después,early temprano,noon mediodía,never nunca',
'soon pronto,already ya,while mientras,sometimes a veces,weekend fin de semana,midnight medianoche,dawn amanecer,dusk anochecer,season temporada,schedule horario,appointment cita,daily a diario',
'deadline fecha límite,fortnight quincena,interval intervalo,lifetime vida entera,meanwhile entretanto,eventually con el tiempo,beforehand de antemano,immediately enseguida,occasionally de vez en cuando,nowadays hoy en día,previously anteriormente,simultaneously simultáneamente'],
['price precio,cash efectivo,card tarjeta,bag bolsa,change cambio,cheap barato,expensive caro,size talla,market mercado,shirt camisa,shoes zapatos,pants pantalones',
'receipt recibo,discount descuento,sale oferta,cashier cajero,customer cliente,brand marca,cart carrito,counter mostrador,aisle pasillo,order pedido,delivery entrega,coin moneda',
'refund reembolso,warranty garantía,invoice factura,installment cuota,deposit anticipo,wholesale mayoreo,retail menudeo,inventory inventario,supplier proveedor,shortage escasez,purchase compra,exchange rate tipo de cambio']
]
const multi=['exchange rate']
const vocabulary=rows.map((row,i)=>row.map((line,j)=>line?line.split(',').map(item=>{
 const en=multi.find(m=>item.startsWith(m+' '))||item.split(' ')[0]
 return [en,item.slice(en.length+1)]
}):groups[i]))
function pool(){
 const all=vocabulary.map(v=>v[level.selectedIndex])
 return all[topic.selectedIndex]||all.flat()
}

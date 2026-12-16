const forms=[
 ['Fish','Striped fish','Reef fish','Flying fish','Dolphin','Orca','Blue whale'],
 ['Dinosaur','Spiked dino','Raptor','Horned raptor','Allosaurus','T. rex','Titan rex'],
 ['Monkey','Tufted monkey','Capuchin','Macaque','Ape','Gorilla','Silverback gorilla'],
 ['Bunny','Spotted bunny','Rabbit','Snow rabbit','Hare','Moon hare','Celestial jackalope'],
 ['Zombie','Crawler','Ghoul','Grave stalker','Revenant','Wraith','Lich king']
]
const widths=[27,37,47,57,67,78,90]
const formName=(i,s)=>forms[i][Math.min(6,s)]
const ellipse=(x,y,a,b,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'"/>'
const line=(c,w,d)=>'<path fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" d="'+d+'"/>'
function evolved(i,s){
 const gold='#ffd361',cream='#fff6da'
 if(i===0){
 const skin=['#29b9bf','#232548','#3e83b6'][s-4]
 return draw(s===6?'#265885':skin,'M48 74Q6 85 4 46Q26 47 33 61Q35 39 59 37Q61 58 42 70Z','wiggle')+
 draw(skin,'M24 68Q55 75 86 47Q134 20 168 56Q194 101 142 111Q62 126 24 68')+
 draw('#c0f2ed','M53 91Q112 102 173 79Q167 120 89 110Z')+
 (s===6?line('#87bcbf',1.6,'M114 94q4 12 12 17M127 92l11 17M140 90l9 16M151 87l8 14')+line('#90f4fa',5,'M110 32Q111 9 97 16M112 31Q124 6 132 18M111 30V8')+circles('#a5f4ff',[[93,19,4],[132,20,4],[115,5,3]]):draw(skin,'M67 61Q73 27 54 18Q86 16 100 53Z'))+
 (s===5?ellipse(114,58,14,7,'white'):circles('#8cdce6',[[67,73,3],[78,64,4],[87,58,2]]))+
 draw(s===5?skin:'#245686','M102 87Q111 112 66 125Q84 101 80 92Z','wiggle')+eyes(143,69,13)
 }
 if(i===1){
 const skin=['#72b343','#257d63','#345375'][s-4]
 return draw('#fe914b','M15 91L20 72L33 79L41 60L52 69L57 45L69 55L79 23L94 37L112 8L133 33Z')+
 draw(skin,'M2 83Q42 96 65 51Q71 18 114 20Q172 15 175 51L174 68L118 67L164 83Q153 99 112 87L105 111L122 129H91L82 105L67 114L68 129H37L49 108Q11 110 2 83')+
 draw(cream,'M119 66L126 78L133 66L143 78L149 67L160 80L166 67ZM128 83L136 76L142 86L149 80L155 89Z')+
 ellipse(72,93,18,22,skin)+line('#19394a',6,'M97 80l16 12 9 -3')+circles(ink,[[161,50,3]])+
 circles(gold,[[108,47,11],[151,44,8]])+eyes(131,46,22)+
 (s===6?draw(gold,'M85 31L76 6L101 19L114 2L123 20L144 7L137 30Z')+line('#bdd9e7',5,'M46 85l12 9M56 75l13 9M66 65l12 8'):'')
 }
 if(i===2){
 const fur=['#865437','#423947','#2e2b42'][s-4],silver=s===6?'#afbed4':fur
 return ellipse(90,79,65,48,silver)+ellipse(90,90,45,39,fur)+
 circles(fur,[[90,51,41],[37,84,28],[143,84,28],[26,106,20],[154,106,20],[65,121,15],[115,121,15]])+
 ellipse(90,96,29,20,'#786d80')+ellipse(90,56,34,27,'#ad8990')+ellipse(90,69,27,20,'#c29d96')+
 circles('#29263b',[[84,64,3],[96,64,3]])+eyes(90,52,19)+
 line(fur,7,'M62 37l23 6M118 37l-23 6')+circles('#665c75',[[19,119,6],[31,119,6],[149,119,6],[161,119,6]])+
 (s===6?draw(silver,'M54 29L60 11L75 20L90 3L104 19L121 10L125 31Q88 18 54 29'):'')
 }
 if(i===3){
 return (s===6?line('#875743',6,'M73 64L41 39L32 10M41 39L17 30L12 17M34 18L46 8M107 64L139 39L148 10M139 39L163 30L168 17M146 18L134 8'):'')+
 ellipse(69,39,12,38,cream)+ellipse(111,39,12,38,cream)+ellipse(69,34,6,26,'#ffacbb')+ellipse(111,34,6,26,'#ffacbb')+
 circles(cream,[[50,107,21],[90,100,34],[90,72,39],[68,123,14],[112,123,14]])+
 draw('#874ba5','M56 89Q87 109 124 89L116 106L138 121L119 130L106 107Q84 114 57 101Z')+
 (s>=5?draw(gold,'M90 39L94 48L104 51L94 55L90 63L86 55L76 51L86 48Z'):'')+eyes(90,70,17)
 }
 const skin=s<3?'#8dba82':'#9bb8ab',fire=s<4?'#ff624c':'#abff59'
 return (s>=3?draw('#482652','M26 130L47 51L62 25L90 8L135 37L145 94L170 133L136 119L109 133L83 115L50 137Z'):'')+
 line('#28243c',14,'M76 102L64 130M103 99L112 130')+
 draw('#674056','M53 78L110 64L130 115L110 107L97 123L80 111L57 119Z')+
 line(skin,11,'M65 86L39 100L20 82M112 83L145 85L161 64')+
 line(skin,4,'M20 82L9 82M20 82L14 70M20 82L26 71M160 64L156 53M161 64L171 52M161 64L174 65')+
 draw(skin,'M44 49L51 23L77 15L93 29L108 13L132 27L138 62L124 66L117 89L74 94L62 75L48 70Z')+
 draw('#213331','M44 53L38 22L55 29L55 9L64 13L77 7L94 27L72 22L62 38L56 32Z')+
 ellipse(70,54,18,15,'#151327')+ellipse(112,49,15,18,'#151327')+
 circles(fire,[[73,52,6],[110,47,5]],'undeadEye')+circles('white',[[75,50,2],[111,45,2]])+
 draw('#221829','M77 73L111 68L116 80L83 84ZM89 64L93 54L98 64Z')+line(cream,4,'M84 73v5M94 71v4M107 70v6')+
 line('#39453c',2,'M95 32L117 23M99 25L104 34M109 21L114 29')+
 (s>0?line('#593248',3,'M58 65L69 73M63 64L59 71M67 68L64 75'):'')+
 (s>=2?draw('#3f394b','M78 23L66 3L77 0L86 22Z'):'')+
 (s>=5?draw('#393046','M47 64L30 29L60 11L84 6L119 8L152 31L138 71L122 31L91 37L64 32Z'):'')+
 (s===6?draw(gold,'M54 31L44 5L75 19L91 0L109 18L134 4L125 32Z')+circles(fire,[[91,21,6]]):'')
}
function petArt(i,s=stage()){
 s=Math.min(6,s)
 if(s>=4||i===4)return '<svg viewBox="0 0 180 140" aria-hidden="true">'+evolved(i,s)+'</svg>'
 let base=babyArt(i)
 if(!s)return base
 const palette=[['#ff883e','#ff6a60','#d65e97','#578ad5'],['#75da88','#96cf52','#40c7ac','#56a4a2'],['#a75b32','#b4714b','#604037','#513733'],['#fff7e0','#ffd6c6','#f5ba83','#fff']]
 const extras=[
 circles('#fff9c2',[[108,46,4],[117,42,3],[126,39,2]])+(s>=2?draw('#ffce52','M49 67L23 26L67 47Z'):'')+(s===3?draw('#bbf5ff','M99 85Q73 110 28 117L46 89L34 77Z','wiggle'):''),
 draw('#fe8c35','M56 59L34 34L67 40L61 12L94 30Z')+(s>=2?line('#206459',5,'M55 78l7 8M65 67l6 7M73 55l7 7'):'')+(s===3?draw('#fff4d1','M130 42L161 13L147 53Z'):''),
 draw('#5b3632','M67 29L56 9L80 15L99 2L120 11L111 24Z')+(s>=2?line('#f8d69b',6,'M65 35Q91 17 115 35'):'')+(s===3?circles('#cf6956',[[65,68,8],[117,68,8]]):''),
 circles('#be806d',[[70,57,7],[85,49,4]])+(s>=2?draw('#ae3660','M51 89Q91 111 128 89L118 105L133 121L115 125L105 108L57 103Z'):'')+(s===3?circles('#fbb33d',[[92,104,7]]):'')
 ]
 return base.replaceAll(palette[i][0],palette[i][s]).replace('</svg>',extras[i]+'</svg>')
}
function previewForm(){
 const s=+growthSlider.value,i=journey.pet
 previewArt.innerHTML=petArt(i,s)
 previewArt.firstChild.style.width=widths[s]+'%'
 previewLabel.textContent=formName(i,s)+' · '+5*(2**s-1)+' meals'
 growthSlider.setAttribute('aria-valuetext',previewLabel.textContent)
}
function graveyard(){
 let art='<defs><linearGradient id="night" x2="0" y2="1"><stop stop-color="#100e24"/><stop offset=".55" stop-color="#603462"/><stop offset="1" stop-color="#132a30"/></linearGradient></defs><rect width="400" height="800" fill="url(#night)"/>'
 art+=circles('#fe684f33',[[277,201,103]])+circles('#fa795f',[[277,201,78]])+circles('#d95353',[[293,153,14],[310,187,7],[241,212,21]])
 art+=draw('#211930','M0 461L32 345L43 345V299H24L66 241L109 299H87V334L133 315V248H118L160 143L200 248H183V354H204V310L245 271L271 310V475Z')
 art+=line('#e56c3d',6,'M156 240v27M173 240v27M52 316v15M71 316v15M234 320v24')
 art+=draw('#191729','M0 405Q196 332 400 434V800H0Z')
 art+=line('#150f20',10,'M385 502L351 349L377 273L348 198L335 123M366 244L307 229L282 191M353 353L297 303L266 291M371 262L410 207M10 534L36 400L8 324M34 395L77 337L89 305')
 art+=repeatArt(10,j=>'<g transform="translate('+(j*51%413)+' '+(433+j*79%140)+') rotate('+(j%3*12-10)+')">'+draw('#423449','M-22 21V-32Q0 -61 22 -32V21Z')+line('#1c1326',5,'M0 -27V4M-10 -17H10')+'</g>')
 art+=draw('#10202a','M0 519Q176 475 400 543V800H0Z')
 art+=repeatArt(5,j=>'<g class="clouds">'+ellipse(j*99,525+j*31,175,27,'#8cbdba20')+'</g>')
 art+=repeatArt(3,j=>'<g transform="translate(0 '+(130+j*71)+')"><g class="shoal" style="animation-delay:-'+j*4+'s">'+draw('#130e20','M0 0Q15 -8 23 4L25 -3L30 1L34 -4L36 5Q49 -9 62 0Q52 1 49 12Q39 8 31 19Q20 9 12 12Q11 4 0 0','flutter')+'</g></g>')
 return '<svg viewBox="0 0 400 800" preserveAspectRatio="none" aria-hidden="true">'+art+'</svg>'
}

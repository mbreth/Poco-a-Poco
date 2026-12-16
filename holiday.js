const evergreen='<svg viewBox="0 0 200 40" aria-hidden="true">'+repeatArt(27,j=>{
 const x=j*8-4,y=3+13*Math.sin(j*Math.PI/26)
 return '<g transform="translate('+x+' '+y+') rotate('+(j*7)+')">'+ellipse(0,0,16,8,j%2?'#106146':'#1b8057')+draw('#48a16b','M-15 0L-6 -4L-4 -10L0 -4L14 -3L5 1L9 6L0 3L-4 8L-6 2Z')+'</g>'
})+repeatArt(8,j=>circles(['#ffd873','#ed4356','#fff2bb'][j%3],[[12+j*25,8+15*Math.sin((j+.5)*Math.PI/8),4]]))+'</svg>'
const wreath='<svg viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="26" r="19" fill="none" stroke="#0a6045" stroke-width="9"/>'+repeatArt(13,j=>'<g transform="rotate('+j*360/13+' 27 26)">'+ellipse(27,7,7,5,j%2?'#248558':'#37764b')+circles(j%2?'#ffcc54':'#cb2541',[[26,7,2.7]])+'</g>')+draw('#c91f37','M26 42L12 35L12 49L23 46L18 54L27 51L33 54L31 46L43 49L42 35Z')+'</svg>'
garland.innerHTML=evergreen.repeat(8)
homeBtn.insertAdjacentHTML('afterbegin',wreath)
flakes.innerHTML=repeatArt(67,j=>'<i style="left:'+((j*43)%100)+'%;animation-delay:-'+(j*.71)+'s;animation-duration:'+(5+j%9)+'s;font-size:'+(8+j%10)+'px">'+(j%6?'•':'❄')+'</i>')
growthSlider.oninput=previewForm

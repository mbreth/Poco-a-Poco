const keys=['topic','level','date','rounds']
function exportProgress(){
 const data={journey,...Object.fromEntries(keys.map(k=>[k,readPref(k)]))}
 return 'POCO1-'+btoa(encodeURIComponent(JSON.stringify(data)))
}
function parseProgress(raw){
 const code=raw.replace(/\s/g,'')
 if(!code.startsWith('POCO1-')||code.length>4000)throw Error()
 const data=JSON.parse(decodeURIComponent(atob(code.slice(6))))
 const {items,feeds,pet,growthTestCredit=0}=data.journey
 if(![items,feeds,pet].every(v=>Number.isSafeInteger(v)&&v>=0&&v<=100000000)||pet>=animals.length||![0,50].includes(growthTestCredit)||feeds>Math.floor(items/10)+growthTestCredit)throw Error()
 if(data.topic&&![...topics,'Mix it up'].includes(data.topic))throw Error()
 if(data.level&&!['Beginner','Intermediate','Advanced'].includes(data.level))throw Error()
 if(data.rounds&&!/^\d{1,9}$/.test(data.rounds))throw Error()
 if(data.date&&(!Number.isFinite(Date.parse(data.date))||typeof data.date!=='string'))throw Error()
 return {...data,journey:{pet,items,feeds,growthTestCredit}}
}
copySave.onclick=async()=>{
 saveData.value=exportProgress()
 try{await navigator.clipboard.writeText(saveData.value);saveStatus.textContent='Progress copied.'}
 catch{saveData.focus();saveData.select();saveStatus.textContent='Select and copy the code above.'}
}
restoreSave.onclick=()=>{
 let data
 try{data=parseProgress(saveData.value)}catch{saveStatus.textContent='Check that you pasted the whole progress code.';return}
 const j=data.journey
 if(!confirm('Replace progress in this browser with '+j.items+' exercises, '+animals[j.pet]+' and '+j.feeds+' meals fed?'))return
 try{
 localStorage.setItem('poco-pet1',JSON.stringify(j))
 for(const k of keys)savePref(k,data[k]||'')
 location.reload()
 }catch{saveStatus.textContent='Storage unavailable. Please allow site data.'}
}

const lands=sites
const $=id=>document.getElementById(id)
const key='wordmender.v1'
let data
try{data=JSON.parse(localStorage.getItem(key))}catch{}
data ||= {zone:0,known:[],review:[],wins:0,muted:false,avatar:0}
data.robotUnlocked ??= !!data.chosen
delete data.memory // Retire the global preview override from existing saves.
// K–8 saves already use stable site IDs. Only the original six-site map needs remapping.
if(data.repairs?.length===6){
 const prior=data.repairs||[]
 const move=[0,1,8,9,16,17]
 data.zone=move[data.zone]??0
 data.repairs=Array(lands.length).fill(0)
 move.forEach((z,i)=>data.repairs[z]=prior[i]||0)
}
// Existing construction is grandfathered in. Reviews cannot undo completed building work.
data.repairs=lands.map((_,i)=>Math.min(8,data.repairs?.[i]||0))
let earned=0
const here=z=>WORDS.filter(v=>v.z===z)
function reportIssue(){
 const label=mapView?.name || gradeLabel(regionOf(item.z).grade)+' · '+lands[item.z]+' · '+item.w
 show('<h2>Report a problem</h2><p id="where"></p><p>Choose what went wrong. Share the report with the person who invited you.</p><div id="issues"></div><p id="reportText" style="user-select:text"></p>')
 $('where').textContent=label
 for(const kind of ['Pronunciation','Sentence','Controls','Repair or scene','Difficulty','Something else']){
  const b=document.createElement('button')
  b.textContent=kind
  b.onclick=async()=>{
   const text='WordMender • '+label+' • '+(mapView?'Map':challenge?'Recall':modes[item.z%6])+' • '+kind+' • '+innerWidth+'×'+innerHeight
   $('reportText').textContent=text
   try{
    if(navigator.share&&location.protocol==='https:'){await navigator.share({title:'WordMender feedback',text});return}
    await navigator.clipboard.writeText(text)
    if($('reportText'))$('reportText').textContent='Copied. Send this to your playtest host. '+text
   }catch{}
  }
  $('issues').append(b)
 }
}
function wallet(){
 data.paid ||= Object.fromEntries(Object.entries(data.records||{}).map(([w,v])=>[w,v.level===4?4:v.level?1:0]))
 data.bolts ??= Object.values(data.paid).reduce((a,b)=>a+b,0)
 $('bolts').textContent='⚙ '+data.bolts
}
function rewardWord(w){
 const value=record(w)?.level===4?4:1
 const amount=Math.max(0,value-(data.paid[w]||0))
 if(amount){data.paid[w]=value;earned+=amount;data.bolts+=amount;wallet()}
 return amount
}
let round,step,item,used,letters,helped,busy=false,practice=false,ctx
function save(){
 try{localStorage.setItem(key,JSON.stringify(data))}
 catch{$('feedback').textContent='Storage unavailable. Progress lasts this session.'}
}
function shuffle(list){
 for(let i=list.length-1;i>0;i--){
  let j=Math.floor(Math.random()*(i+1))
  ;[list[i],list[j]]=[list[j],list[i]]
 }
 return list
}
function tone(notes){
 if(data.muted||!window.AudioContext)return
 ctx ||= new AudioContext()
 notes.forEach((f,i)=>{
  let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.105
  o.frequency.value=f
  g.gain.setValueAtTime(.08,t)
  g.gain.exponentialRampToValueAtTime(.001,t+.36)
  o.connect(g).connect(ctx.destination)
  o.start(t);o.stop(t+.4)
 })
}
const narrator=new Audio()
let voiceToken=0,blockedVoice
function stopVoice(){
 voiceToken++
 blockedVoice=null
 narrator.onended=null
 narrator.pause()
 soundtrack.duck(false)
 window.speechSynthesis?.cancel()
}
function mute(){
 data.muted=!data.muted
 stopVoice()
 soundLabel();save()
 if(!data.muted&&!busy&&!mapView)say(true)
}
function toggleMusic(){
 data.musicOff=!data.musicOff
 save();soundLabel()
}
function soundLabel(){
 soundtrack.sync()
 for(const button of document.querySelectorAll('[data-music]')){
  button.textContent=data.musicOff?'♫ Music off':'♫ Music on'
  button.setAttribute('aria-pressed',String(!data.musicOff))
  button.disabled=data.muted
  if(data.muted)button.textContent='♫ Music muted'
 }
 for(const button of document.querySelectorAll('#sound,#menuSound'))button.textContent=data.muted?'Sound off':'Sound on'
}
function readClips(files){
 stopVoice()
 if(data.muted)return
 soundtrack.duck(true)
 const token=voiceToken
 const next=()=>{
  if(token!==voiceToken)return
  if(!files.length)return soundtrack.duck(false)
  const file=files.shift()
  narrator.src=file.endsWith('.mp3')?file:file+'.wav'
  narrator.onended=next
  narrator.play().catch(e=>{
   if(token!==voiceToken)return
   if(e.name==='NotAllowedError'){
    soundtrack.duck(false)
    blockedVoice=()=>readClips([file,...files])
    return
   }
   if(!window.speechSynthesis){soundtrack.duck(false);$('feedback').textContent='Sound unavailable.';return}
   const id=file.split('/').pop()
   const text=file.startsWith('academy/')?(file.includes('/read-')?passage().replace('___','blank'):item.w+'. '+item.s.replace('___',item.w)+' '+item.w):({'find.mp3':'Find your robot friend. Tap the robot in the workshop.','online.mp3':'Pip is awake! Pick a region on the world map.','wake.mp3':'Spell bot to wake Pip. Tap B, O, T.','buddy.mp3':'Pip is ready! Tap Pip for a hint.','retry.mp3':'Try the glowing letter.'})[id] || (file.startsWith('voice/')?id:id==='scene-'+item?.w?item.s.replace('___',item.w):id.startsWith('mode')?instructions[Number(id.slice(-1))]:'')
   if(!text){next();return}
   const u=new SpeechSynthesisUtterance(text)
   u.lang='en-US';u.rate=.88;u.onend=u.onerror=next
   speechSynthesis.speak(u)
  })
 }
 next()
}
for(const event of ['click','keydown'])document.addEventListener(event,()=>blockedVoice?.(),true)
function say(withDirections=false){
 if(busy)return
 if(data.muted){$('feedback').textContent='Turn sound on to hear the prompt.';return}
 if(reading)return readClips(['academy/read-'+item.w+'.mp3'])
 const files=[]
 if(withDirections)files.push('narration/'+(practice?'recall':!$('ready').hidden?'mode4':'mode'+item.z%6))
 if(item.academy)return readClips([...files,'academy/'+item.w+'.mp3'])
 files.push('voice/'+item.w,'narration/scene-'+item.w,'voice/'+item.w)
 readClips(files)
}
const day=86400000
data.records ||= Object.fromEntries(data.known.map(w=>[w,{level:1,due:0,last:0}]))
data.history ||= []
const record=w=>Object.hasOwn(data.records,w)?data.records[w]:null
const due=w=>record(w)?.due<=Date.now()
function schedule(pool){
 const recent=data.history.slice(-5)
 const available=pool.filter(v=>!recent.includes(v.w))
 const reviews=available.filter(v=>due(v.w)).sort((a,b)=>record(a.w).due-record(b.w).due)
 const fresh=available.filter(v=>!record(v.w))
 const rest=pool.slice().sort((a,b)=>(record(a.w)?.last||0)-(record(b.w)?.last||0))
 return shuffle([...new Set([...reviews.slice(0,2),...fresh,...reviews,...rest.filter(v=>available.includes(v)),...rest])].slice(0,available.length>=3?Math.min(5,available.length):5))
}
function logResult(w,miss,recall){
 const now=Date.now(),previous=record(w)
 let level=previous?.level||0
 if(miss)level=0
 else if(!level)level=1
 else if(recall&&due(w))level=Math.min(4,level+1)
 const next=!miss&&level===previous?.level&&(!recall||!due(w))?previous.due:now+[0,1,3,7,30][level]*day
 data.records[w]={level,due:next,last:now}
 data.history=[...data.history.filter(x=>x!==w),w].slice(-10)
}
let challenge,clean
function start(z,review=false){
 if(busy)return
 $('modal').close()
 mapView=null
 data.awaitingMap=false
 practice=review
 data.zone=z;earned=0;step=0;wallet()
 clean=0
 const local=here(z)
 const waiting=local.filter(v=>v.part>data.repairs[z])
 if(review){
  round=WORDS.filter(v=>(review===true||v.z===z)&&v.part<=data.repairs[v.z]&&(due(v.w)||!record(v.w)||data.review.includes(v.w))).sort((a,b)=>(record(a.w)?.last||0)-(record(b.w)?.last||0)).slice(0,5)
  if(!round.length)return start(z)
 }else if(waiting.length){
  round=waiting.slice(0,5)
 }else{
  if(!review&&districtProgress(z).ready)return start(z,'local')
  round=schedule(shuffle(local))
 }
 save();draw()
}
const modes=['Tile scramble','Missing letters','Word train','Signal match','Memory relay','Radio dictation']
const instructions=['Tap the letters in order.','Fill the glowing gaps from left to right.','Swap two cars to put the word in order.','Choose the correct spelling.','Tap the hidden cards in spelling order.','Listen or read the clue, then spell it.']
let targets,positions,typed=''
function puzzle(z,w){
 const all=[...w].map((_,i)=>i)
 positions=all
 targets=[...w]
 let pool=shuffle([...'aeiourstln'].filter(c=>!w.includes(c)))
 letters=[...targets,...pool.slice(0,z===4?2:1)]
 if(z===1){
  positions=shuffle([...all]).slice(0,step<2?1:2).sort((a,b)=>a-b)
  targets=positions.map(i=>w[i])
  letters=[...targets,...pool.slice(0,3)]
 }
 if(z===2){
  targets=w.match(/tion|sion|ight|ough|tch|dge|ing|ous|ment|ch|sh|th|ck|ll|wh|ph|ee|ea|ai|oo|oa|ou|er|ar|or|ir|ur|ow|ay|qu|../g)||[w];if(targets.join('').length<w.length)targets.push(w.slice(targets.join('').length));if(targets.length===1)targets=[w[0],w.slice(1)]
  letters=[...targets]
  shuffle(letters)
  if(letters.join('')===w)letters.reverse()
  if(letters.join('')===w){targets=[w.slice(0,1),w.slice(1)];letters=[...targets].reverse()}
  return
 }
 if(z===3){
  const vowel=Math.max(0,w.search(/[aeiou]/))
  targets=[w]
  letters=[w,w.slice(0,vowel)+w[vowel]+w.slice(vowel),w.slice(0,vowel)+(w[vowel]==='a'?'o':'a')+w.slice(vowel+1)]
 }
 if(z===4){
  const count=Math.min(w.length,Math.min(5,3+Math.floor(item.z/18)))
  targets=Array.from({length:count},(_,i)=>w.slice(Math.floor(i*w.length/count),Math.floor((i+1)*w.length/count)))
  letters=shuffle([...targets]);return
 }
 if(z===5){letters=[...'qwertyuiopasdfghjklzxcvbnm'];return}
 let tries=0
 do{shuffle(letters)}while(++tries<50&&(/shat|shit|fuck|cunt|dick|piss|crap|ass|slut|twat|cock|damn|sex|tit|fart/.test(letters.join(''))||letters.join('').startsWith(w)))
}
let selectedCar=-1,swaps=[]
function cars(){
 const rack=$('rack')
 rack.replaceChildren(...letters.map((piece,i)=>{
  const b=document.createElement('button')
  b.textContent=piece.toUpperCase()
  b.setAttribute('aria-pressed',selectedCar===i)
  b.onclick=()=>swapCar(i)
  b.draggable=true
  b.ondragstart=e=>e.dataTransfer.setData('text/plain',String(i))
  b.ondragover=e=>e.preventDefault()
  b.ondrop=e=>{
   e.preventDefault()
   const v=e.dataTransfer.getData('text/plain')
   if(/^\d+$/.test(v)&&letters[+v]){selectedCar=+v;swapCar(i)}
  }
  return b
 }))
 document.querySelector('footer button:last-child').disabled=!swaps.length
}
function swapCar(i){
 if(busy)return
 if(selectedCar<0){selectedCar=i;cars();return}
 if(selectedCar!==i){
  swaps.push([...letters])
  ;[letters[i],letters[selectedCar]]=[letters[selectedCar],letters[i]]
  tone([330,494])
 }
 selectedCar=-1;cars()
 if(letters.join('')===item.w){
  targets=[...letters]
  used=letters.slice(1).map((_,j)=>j)
  pick(letters.length-1)
 }
}
function memoryCards(){
 for(const [i,b] of Array.from($('rack').children).entries()){
  b.classList.toggle('covered',$('ready').hidden&&!used.includes(i)&&!busy)
  b.textContent=b.classList.contains('covered')?'?':letters[i].toUpperCase()
  b.setAttribute('aria-label',b.classList.contains('covered')?'Card '+(i+1):b.textContent)
  b.disabled=busy||used.includes(i)||!$('ready').hidden
 }
}
function studyAgain(){
 $('clue').textContent=item.w.toUpperCase()
 $('ready').hidden=false;$('ready').textContent='Hide cards'
 $('slots').hidden=true
 $('feedback').textContent='Memorize the cards. Find the pieces in order.'
 memoryCards()
}

let reading=false
function passage(){
 return item.exam==='SAT'?item.s:item.s.replace('___',item.w)
}
// A first reading stays separate from spelling mastery and repeat attempts.
function recordReading(correct){
 data.firstReading ||= {}
 if(Object.hasOwn(data.firstReading,item.w))return
 data.firstReading[item.w]=correct
 save()
}
function readingSummary(){
 if(!data.firstReading)return ''
 const scores=[]
 for(const exam of ['SAT','ACT']){
  const played=WORDS.filter(v=>v.exam===exam&&Object.hasOwn(data.firstReading,v.w))
  if(played.length)scores.push(exam+' '+played.filter(v=>data.firstReading[v.w]).length+'/'+played.length)
 }
 return scores.length?'<p>Context answers correct on the first try · '+scores.join(' · ')+'</p>':''
}
function contextQuestion(){
 $('mode').textContent=item.exam==='SAT'?'SAT · Which word best fits the blank?':'ACT · What does “'+item.w+'” mean here?'
 $('clue').textContent=passage()
 $('feedback').textContent='Use the clues in the passage.'
 $('slots').hidden=true
 $('ready').hidden=true
 $('rack').hidden=false
 $('rack').className='contextChoices'
 document.querySelector('footer button:last-child').disabled=true
 const buttons=shuffle([...item.options]).map(option=>{
  const b=document.createElement('button')
  b.textContent=option
  b.onclick=()=>{
   recordReading(option===item.options[0])
   if(option!==item.options[0]){
    assist();arena.miss();tone([220,196])
    b.disabled=true
    $('feedback').textContent='Try again. '+item.why
    return
   }
   stopVoice()
   reading=false
   $('clue').textContent=item.s.replace('___',item.w)
   $('mode').textContent=item.exam+' · '+item.w+(item.exam==='ACT'?' · '+option:'')
   $('feedback').textContent=item.why
   const next=document.createElement('button')
   next.textContent='Spell it'
   next.onclick=()=>draw(true)
   $('rack').replaceChildren(next)
   next.focus({preventScroll:true})
  }
  return b
 })
 $('rack').replaceChildren(...buttons)
 if(!data.muted)say()
}
function draw(answered=false){
 document.querySelector('article').classList.remove('reward','finished')
 stopVoice()
 item=round[step];used=[];typed='';busy=false
 if(!answered)helped=false
 reading=!!item.exam&&!answered
 document.querySelector('article').classList.toggle('context',reading)
 let z=item.z
 challenge=!!practice
 const kind=challenge?5:z%6
 selectedCar=-1;swaps=[];puzzle(kind,item.w)

 $('region').textContent=(practice?'Practice · ':'')+shortGrade(regionOf(z).grade)+' · '+lands[z]
 $('stars').textContent='★'.repeat(step)+'☆'.repeat(round.length-step)
 $('mode').textContent=(challenge?'Recall check':modes[z%6])+(practice?'':item.part<=data.repairs[z]?' · Replay':item.part>5?' · '+['Clean','Grow','Beautify'][item.part-6]:'')
 arena.reset(z,step,round.length)
 if(reading)return contextQuestion()
 document.body.style.setProperty('--count',Math.max(item.w.length,Math.min(letters.length,10)))
 $('rack').className='realm'+kind;document.querySelector('article').dataset.mode=kind;document.body.classList.toggle('long',item.w.length>7)
 $('rack').replaceChildren(...letters.map((c,i)=>{
  let b=document.createElement('button')
  b.textContent=c.toUpperCase();b.onclick=()=>pick(i)
  return b
 }))
 if(kind===5){
  const keys=Array.from($('rack').children)
  $('rack').replaceChildren(...[keys.slice(0,10),keys.slice(10,19),keys.slice(19)].map(row=>{
   let line=document.createElement('div');line.append(...row);return line
  }))
 }
 render()
 if(kind===4){$('rack').hidden=false;studyAgain()}
 else {reveal();if(kind===2)cars()}
 if(!data.muted&&data.chosen&&data.robotUnlocked)say(step===0)
}
function reveal(){
 $('ready').hidden=true
 $('rack').hidden=false
 $('slots').hidden=[2,3].includes(item.z%6)&&!challenge
 if(item.z%6===4&&!challenge)memoryCards()
 $('clue').textContent=item.s
 $('feedback').textContent=instructions[challenge?5:item.z%6]
}
function render(){
 const filled=targets.slice(0,used.length).join('').length
 $('slots').replaceChildren(...[...item.w].map((c,i)=>{
  let s=document.createElement('span'),index=positions.indexOf(i)
  if(index<filled)s.textContent=item.z%6===4&&!challenge&&!busy?'●':c.toUpperCase()
  if(index<0)s.className='given'
  else if(index===filled)s.className='next'
  return s
 }))
 Array.from($('rack').querySelectorAll('button')).forEach((b,i)=>b.disabled=(!challenge&&item.z%6<5&&used.includes(i))||busy)
 if(item.z%6===4&&!challenge)memoryCards()
 document.querySelector('footer button:last-child').disabled=!used.length||busy
}
function assist(){
 if(!helped)logResult(item.w,true,false)
 helped=true
 if(!data.review.includes(item.w))data.review.push(item.w)
 data.known=data.known.filter(w=>w!==item.w)
 save()
}
function hint(){
 if(document.querySelector('article').classList.contains('context')){
  if(reading){recordReading(false);assist();$('feedback').textContent=item.why}
  return
 }
 if(!$("ready").hidden)return
 if(busy)return
 assist()
 if(!challenge&&item.z%6===4){studyAgain();return}
 if(!challenge&&item.z%6===2){$('feedback').textContent=targets.join(' · ').toUpperCase();return}
 $('feedback').textContent='Choose '+targets[used.length].toUpperCase()+' • '+(item.d)
}
function undo(){ if(!$("ready").hidden)return
 if(busy)return
 if(!challenge&&item.z%6===2){if(swaps.length)letters=swaps.pop();selectedCar=-1;cars();return}
 typed='';used.pop();arena.charge(used.length/targets.length);render();$('feedback').textContent=''
}
function pick(i){
 if(busy||!$("ready").hidden||(!challenge&&item.z%6<5&&used.includes(i)))return
 typed='';if(letters[i]!==targets[used.length]){
  assist();arena.miss();tone([220,196]);if(item.z%6===4&&!challenge){studyAgain();return}
  $('feedback').textContent='Try another tile. '+(item.d)
  return
 }
 used.push(i);arena.charge(used.length/targets.length)
 $('feedback').textContent=''
 if(used.length<targets.length){tone([330*1.12**used.length]);render();return}
 stopVoice();busy=true;render()
 $('slots').hidden=false
 if(!helped){clean++;logResult(item.w,false,challenge||item.z%6===5)}
 if(!helped){
  data.review=data.review.filter(w=>w!==item.w)
  if(!data.known.includes(item.w))data.known.push(item.w)
 }
 if(step+1===round.length&&!practice)data.wins++
 const gain=helped?0:rewardWord(item.w)
 const built=!practice&&item.part===data.repairs[item.z]+1
 if(built)data.repairs[item.z]=item.part
 const result=built?(item.part===8?lands[item.z]+' restored!':milestone(item.z,item.part)):record(item.w)?.level===4?'Word mastered!':practice?'Recall saved!':'Practice complete!'
 save()
 $('feedback').textContent=item.w.toUpperCase()+(gain?' +'+gain+' ⚙':'')+' • '+result
 $('stars').textContent='★'.repeat(step+1)+'☆'.repeat(round.length-step-1)
 tone([523,659,784,1047])
 const last=step+1===round.length
 arena.fire(last,item.w,built,item.part)
 if(last)setTimeout(()=>{
  document.querySelector('article').classList.add('reward')
  $('mode').textContent=lands[item.z]+' · +'+earned+' bolts'
  $('clue').textContent=result
  $('feedback').textContent=round.map(v=>v.w).join('  ·  ')
  tone([523,659,784,1047,1319])
 },1520)
 setTimeout(()=>{
  
  step++
  if(step<round.length)return draw()
  document.querySelector('article').classList.add('reward','finished')
  $('feedback').innerHTML='<button onclick="restart()">Play again</button><button onclick="atlas(true)">Next</button>'
  readClips(['narration/done'])
 },last?6500:1500)
}
function restart(){busy=false;start(data.zone)}
function reviewButton(){const count=WORDS.filter(v=>v.part<=data.repairs[v.z]&&(due(v.w)||data.review.includes(v.w))).length;return count?'<button onclick="busy=false;start(data.zone,true)">Recall practice ('+count+')</button>':''}
// Keep the map that opened the journal or menu until a shift starts or resumes.
let mapView=null
function show(html,{map=null,keepAudio=false}={}){
 if(!keepAudio)stopVoice()
 if(map)mapView=map
 $('page').innerHTML=html
 $('close').textContent=map?'Resume':mapView?'Back to map':'Back to work'
 $('close').hidden=!!map&&keepAudio
 const dialog=$('modal')
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 const title=$('page').querySelector('h2')
 title.tabIndex=-1
 title.focus({preventScroll:true})
}
function dismissPanel(){
 if(busy||$('close').hidden)return
 if(mapView&&!$('page').querySelector('.atlas'))return mapView.restore()
 mapView=null
 stopVoice()
 $('modal').close()
}
$('modal').oncancel=e=>{e.preventDefault();dismissPanel()}
function mapMenu(){
 show('<div class="mapMenu"><h2>Game menu</h2>'+
  '<button onclick="book()">Field journal</button>'+
  '<button onclick="chooseCrew()">Change technician</button>'+
  '<button id="menuSound" onclick="mute()"></button>'+
  '<button data-music onclick="toggleMusic()"></button>'+
  '<button onclick="workshop.open(true)">Replay robot tutorial</button>'+
  '<a href="./guide.html" target="_blank" rel="noopener">How to play</a></div>')
 soundLabel()
}
function nextLesson(){
 const group=mapView?.region??regionOf(data.zone).grade
 if(group>=9){
  const offset=group*6
  const local=data.repairs.slice(offset,offset+6).findIndex(n=>n<8)
  return offset+Math.max(0,local)
 }
 const next=data.repairs.findIndex(n=>n<8)
 return next<0?data.zone:next
}
function askReset(){
 show('<h2>Reset progress?</h2><p>This erases all bolts, repairs, finished shifts and word practice in this browser. You will choose a technician and repair Pip again. Your sound and music settings stay the same. This cannot be undone.</p><button onclick="book()">Cancel</button><button class="erase" onclick="resetProgress()">Erase progress</button>')
 $('page').querySelector('button').focus()
}
function resetProgress(){
 const {muted,musicOff}=data
 const fresh={robotUnlocked:false,avatar:0,chosen:false,bolts:0,muted,musicOff,known:[],review:[],records:{},history:[],wins:0,zone:0,repairs:Array(lands.length).fill(0)}
 try{localStorage.setItem(key,JSON.stringify(fresh))}
 catch{$('page').textContent='Could not save the reset. Your progress is unchanged.';return}
 data=fresh
 start(0);chooseCrew()
}
function book(){
 if(busy)return
 show('<h2>Field journal</h2><button data-music onclick="toggleMusic()"></button><button onclick="workshop.open(true)">Replay robot tutorial</button><a href="./guide.html" target="_blank" rel="noopener">How to play</a> <button onclick="reportIssue()">Report a problem</button><p>'+data.repairs.filter(n=>n===8).length+' / '+lands.length+' sites repaired · '+data.wins+' shifts finished · '+WORDS.filter(v=>record(v.w)?.level===4).length+' / '+WORDS.length+' words mastered</p>'+readingSummary()+'<p>'+data.bolts+' bolts saved for future robot upgrades. Earn 1 per new word solved without help and 3 more for mastery.</p><button onclick="start('+nextLesson()+')">Explore '+lands[nextLesson()]+'</button><p>Master a word by solving it, then spelling it from memory after 1, 3 and 7 more days. A hint or mistake restarts that word.</p>'+reviewButton()+'<button onclick="chooseCrew()">Change technician</button><button onclick="askReset()">Reset progress</button>')
 soundLabel()
}

document.addEventListener('keydown',e=>{
 if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||$('modal').open||$('crew').open||busy)return
 if(document.querySelector('article').classList.contains('context'))return
 if(e.key==='Backspace')undo()
 if(/^[a-z]$/i.test(e.key)){

 if(!$('ready').hidden||(!challenge&&item.z%6===2))return
 const c=e.key.toLowerCase(),target=targets[used.length]
 if(target[typed.length]!==c){pick(-1);return}
 typed+=c
 if(typed===target)pick(letters.findIndex((a,i)=>a===target&&(challenge||item.z%6===5||!used.includes(i))))
 else $('feedback').textContent=typed.toUpperCase()+'…'
 }
})
soundtrack.init()
soundLabel();if(data.awaitingMap){wallet();worldMap(true)}else start(data.zone)


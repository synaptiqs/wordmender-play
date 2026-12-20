// A self-contained first repair. No curriculum or wallet writes.
const workshop=(()=>{
 const panel=document.createElement('dialog')
 panel.id='workshop'
 panel.setAttribute('aria-labelledby','wakeTitle')
 panel.innerHTML='<section><div class="bay"><small>TECHNICIAN TRAINING</small><h2 id="wakeTitle">Wake up Pip</h2><div class="workbench"><button id="findPip" aria-label="Find the sleeping robot"></button><canvas width="760" height="436" aria-hidden="true"></canvas></div></div><div class="lesson"><h3 id="lessonText" aria-live="polite"></h3><div id="powerCells"></div><div id="botKeys"></div><button id="joinCrew" hidden></button><div class="lessonNav"><button id="repeatLesson">♪ Replay</button><button id="lessonAudio"></button><button id="exitLesson">Back</button></div></div></section>'
 document.body.append(panel)
 const c=panel.querySelector('canvas').getContext('2d')
 const still=matchMedia('(prefers-reduced-motion:reduce)')
 const word='BOT'
 let count=0,started=0,woke=0,frame=0,returning=false
 let searching=false,goMap
 const ids=['wake','buddy','retry','find','online']
 function speak(i=searching?3:count===3?(returning?1:4):0){readClips(['narration/'+ids[i]+'.mp3'])}
 function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function glow(x,y,r,f){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,f);g.addColorStop(1,'#72ffcc00');box(x-r,y-r,r*2,r*2,g)
 }
 function paint(t){
  const live=count===3,age=live?t-woke:Infinity
  const time=still.matches?1450:t
  const k=still.matches?1:Math.min(1,(t-started)/450)
  const ink='#102f39',teal='#356269',sun='#ffc166',mint='#87ffce'
  box(0,0,760,436,ink)
  for(let x=0;x<760;x+=95){
   box(x+3,0,89,337,'#214752');box(x+7,16,81,6,teal)
   box(x+12,304,8,8,teal)
  }
  // Workshop window with the ruined skyline beyond.
  box(384,28,310,239,ink)
  const sky=c.createLinearGradient(0,40,0,250)
  sky.addColorStop(0,'#489ca5');sky.addColorStop(1,'#ffd699')
  box(397,41,284,214,sky)
  c.fillStyle='#fff2b7';c.beginPath();c.arc(621,94,35,0,Math.PI*2);c.fill()
  for(let i=0;i<10;i++){
   let x=397+i*28,y=127+(i*37)%82
   box(x,y,27,255-y,'#567b81');box(x+6,y-10,14,10,'#567b81')
   for(let j=y+9;j<240;j+=20)box(x+8,j,8,9,'#33505a')
  }
  box(526,41,10,215,ink);box(397,152,284,9,ink)
  box(0,328,760,108,'#456564');box(0,328,760,9,'#72908b')
  for(let j=357;j<436;j+=37)box(0,j,760,3,'#2c4a50')
  // Charging cradle, with a separate cable for each restored cell.
  box(66,47,254,281,ink);box(75,56,236,250,teal)
  box(92,72,202,235,ink)
  for(let i=0;i<3;i++){
   let x=112+59*i,f=i<count?mint:'#a56c4e'
   box(x+15,107,13,183,i<count?'#51b99c':'#315563')
   box(x,88,43,26,f);if(i<count)glow(x+20,99,43,'#92ffd766')
  }
  if(live)glow(189,232,190,'#91ffb57a')
  box(64,309,261,58,ink);box(74,315,241,9,live?mint:sun)
  for(let a=0;a<3;a++)box(102+65*a,337,52,14,a<count?mint:teal)
  const slide=live&&!still.matches?Math.min(1,age/1050):live?1:0
  const x=193+112*slide,y=304+76*slide-108*Math.sin(Math.PI*slide)
  c.save()
  if(!live)c.filter='grayscale(85%) brightness(70%)'
  troupe(c,live?time:0,x,y,live?364-64*slide:364,data.avatar,live?age+820:Infinity,Infinity,0,false,0,2)
  c.restore()
  if(searching){
   // A few discarded packing crates obscure the dock, leaving Pip's ears visible.
   function crate(x,y,w,h){
    box(x,y,w,h,ink);box(x+5,y+5,w-10,h-10,'#996343')
    for(let i=10;i<w-6;i+=30)box(x+i,y+7,4,h-14,'#71483a')
    for(let k of [7,h-20])box(x+5,y+k,w-10,12,'#df9c5b')
    box(x+w*.38,y+h*.38,w*.24,24,'#f4cf8e')
   }
   crate(0,232,106,122);crate(258,194,102,143);crate(93,258,169,110)
   const pulse=still.matches?1:.75+.25*Math.sin(t*.005)
   for(let [a,b] of [[129,156],[231,103],[260,161]]){
    glow(a,b,30*pulse,'#ffdb78cc');box(a-2,b-11*pulse,4,22*pulse,sun);box(a-10*pulse,b-2,20*pulse,4,sun)
   }
  }
  if(live&&!still.matches&&age<1450)for(let i=0;i<16;i++){
   const d=90+age*.06
   box(x+d*Math.cos(i*2.4),y-82+d*Math.sin(i*2.4),7,7,i%2?mint:sun)
  }
  const cast=live&&!still.matches?age+800:Infinity
  c.save();c.translate(486+35*slide,381);c.scale(-1,1)
  troupe(c,time,0,0,313,data.avatar,cast,Infinity,count/3,live,0,1)
  c.restore()
  if(!live&&count>0&&k<1)glow(132+59*(count-1),100,58,'#ffffbeaa')
 }
 function animate(t){if(!panel.open)return;paint(t);if(!still.matches)frame=requestAnimationFrame(animate)}
 function update(){
  const live=count===3
  $('lessonAudio').textContent=data.muted?'Sound off':'Sound on'
  $('findPip').hidden=!searching
  $('powerCells').hidden=searching
  if(searching){
   $('wakeTitle').textContent='Find your robot friend'
   $('lessonText').textContent='Tap the sleeping robot in the workshop.'
   $('botKeys').hidden=true;$('joinCrew').hidden=true
   $('exitLesson').hidden=!returning
   paint(performance.now());return
  }
  $('wakeTitle').textContent=live?'Pip is online!':'Wake up Pip'
  $('lessonText').textContent=live?'Tap Pip for a hint during repairs.':'Spell BOT to power up your robot.'
  $('powerCells').innerHTML=Array.from(word,(l,i)=>'<span class="'+(i<count?'charged':i===count?'nextCell':'')+'">'+l+'</span>').join('')
  $('botKeys').hidden=live
  $('joinCrew').hidden=!live
  $('joinCrew').textContent=returning?'Back to work':'Open world map'
  $('exitLesson').hidden=!returning||live
  for(const b of $('botKeys').children){
   b.disabled=word.indexOf(b.textContent)<count
   b.classList.toggle('guideKey',word[count]===b.textContent)
  }
  if(live)$('joinCrew').focus({preventScroll:true})
  paint(performance.now())
 }
 function press(l){
  if(searching||count>=3)return
  if(l!==word[count]){
   $('lessonText').textContent='Try the glowing letter · '+word[count]
   speak(2);return
  }
  started=performance.now()
  count++
  if(count===3){
   woke=started;data.robotUnlocked=true
   if(!returning){data.awaitingMap=true;goMap=setTimeout(finish,5500)}
   save()
   tone([392,523,659,784]);speak()
  }else tone([330+count*90])
  update()
 }
 function finish(){
  if(!panel.open)return
  clearTimeout(goMap);cancelAnimationFrame(frame)
  if(returning)stopVoice()
  panel.close()
  arena.refresh()
  if(!returning)worldMap(true)
 }
 for(const l of 'TBO'){
  const b=document.createElement('button')
  b.textContent=l;b.onclick=()=>press(l);$('botKeys').append(b)
 }
 $('findPip').onclick=()=>{
  searching=false;tone([330,440]);update();speak()
  $('botKeys').querySelector('.guideKey').focus({preventScroll:true})
 }
 $('joinCrew').onclick=finish
 $('exitLesson').onclick=finish
 $('repeatLesson').onclick=()=>speak()
 $('lessonAudio').onclick=()=>{data.muted=!data.muted;save();soundLabel();update();speak()}
 panel.oncancel=e=>{e.preventDefault();if(returning||count===3)finish()}
 panel.onkeydown=e=>{
  e.stopPropagation()
  if(!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&/^[a-z]$/i.test(e.key))press(e.key.toUpperCase())
 }
 function open(replay=false){
  if(!mapView)$('modal').close()
  returning=replay;searching=true;count=0;started=performance.now()
  panel.showModal();panel.scrollTop=0;update();$('findPip').focus({preventScroll:true});animate(started);speak()
 }
 return {open}
})()
if(data.chosen&&data.robotUnlocked===false)workshop.open()


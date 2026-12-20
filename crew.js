const crewNames=['Finn','Nova','Kai','Sunny']
let candidate,crewFrame
function chooseCrew(){
 candidate=data.avatar
 const picker=$('crew')
 if(!mapView)$('modal').close()
 picker.showModal()
 readClips(['narration/choose'])
 selectCrew(candidate)
}
function selectCrew(i){
 candidate=i
 const buttons=[...document.querySelectorAll('#crewList button')]
 buttons.forEach((button,k)=>button.setAttribute('aria-pressed',String(i===k)))
 $('confirmCrew').textContent='Play as '+crewNames[i]
 $('cancelCrew').hidden=!data.chosen
 buttons[i].focus({preventScroll:true})
 cancelAnimationFrame(crewFrame)
 const portraits=buttons.map(b=>b.querySelector('canvas').getContext('2d'))
 const ctx=$('crewPreview').getContext('2d')
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches
 function animateCrew(t){
  if(!$('crew').open)return
  if(still)t=900
  ctx.clearRect(0,0,720,390)
  troupe(ctx,t,392,354,320,i,Infinity,Infinity,0,false,0,data.robotUnlocked?0:1)
  portraits.forEach((g,k)=>{
   g.clearRect(0,0,220,210)
   troupe(g,t+k*410,92,191,178,k,Infinity,Infinity,0,false,0,1)
  })
  if(!still)crewFrame=requestAnimationFrame(animateCrew)
 }
 animateCrew(performance.now())
}
function confirmCrew(){
 if(!data.chosen)data.robotUnlocked=false
 data.avatar=candidate
 data.chosen=true
 save();arena.refresh();$('crew').close()
 if(!data.robotUnlocked)workshop.open()
 else if(!mapView)say(true)
}
$('crew').addEventListener('close',()=>{if(mapView)stopVoice()})
$('crew').addEventListener('cancel',()=>{if(data.chosen)stopVoice()})
$('crew').oncancel=e=>{if(!data.chosen)e.preventDefault()}
$('crew').onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault()
  selectCrew((candidate+(e.key==='ArrowRight'?1:crewNames.length-1))%crewNames.length)
 }
}
if(!data.chosen)chooseCrew()

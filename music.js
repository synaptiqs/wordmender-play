// "First Light" — a 32-bar loop in D, played on soft keys and glass bells.
// The same audio clock drives the score and repair chimes, including on phones.
const soundtrack=(()=>{
 const beat=60/80
 // Bass, three inner voices and a high color tone, in MIDI notes.
 const chords=[
  [50,57,62,66,76],[45,57,61,64,71],[47,54,62,66,73],[43,55,59,62,69],
  [50,57,61,66,76],[42,57,61,64,69],[43,55,59,66,74],[45,55,62,64,71],
  [47,54,57,62,73],[43,55,59,62,69],[50,57,62,66,76],[45,57,61,64,71],
  [40,55,59,62,66],[43,55,59,62,74],[45,57,62,64,71],[45,55,61,64,69]
 ]
 // Phrases leave two bars of space for listening and spelling.
 const tune=[
  [0,74,0,0,69,0,0,66],[0,64,0,0,0,0,0,0],
  [0,66,0,69,0,71,0,0],[0,0,0,0,0,0,0,0],
  [76,0,0,74,0,0,69,0],[0,0,66,0,0,0,0,0],
  [0,67,0,0,71,0,69,0],[0,0,0,0,0,0,0,0]
 ]
 let bus,timer,next=0,step=0,quiet=false,unlocked=false
 const enabled=()=>!data.muted&&!data.musicOff&&!document.hidden
 function volume(){
  if(track)track.volume=quiet ? .14:.78
  if(!bus)return
  const level=enabled()?(quiet ? .14:.78):0
  const gain=bus.gain
  gain.cancelScheduledValues(ctx.currentTime)
  gain.setTargetAtTime(level,ctx.currentTime,level>.2 ? .38:.04)
 }
 function note(pitch,t,length,level,attack){
  const osc=ctx.createOscillator(),envelope=ctx.createGain()
  osc.frequency.value=440*2**((pitch-69)/12)
  envelope.gain.setValueAtTime(0,t)
  envelope.gain.linearRampToValueAtTime(level,t+attack)
  envelope.gain.exponentialRampToValueAtTime(.00005,t+length)
  osc.connect(envelope).connect(bus)
  osc.start(t);osc.stop(t+length+.02)
 }
 function playStep(i,t){
  const bar=Math.floor(i/8),slot=i%8,chord=chords[bar%16]
  if(slot===0){
   note(chord[0],t,4.6,.046,.26)
   for(let v=1;v<=3;v++)note(chord[v],t+v*.023,4.8,.021,.58)
  }
  const pick=(bar%2?[1,0,3,0,2,0,4,0]:[1,0,2,3,0,4,0,2])[slot]
  if(pick)note(chord[pick],t,1.63,slot===0 ? .033:.025,.025)
  const phrase=bar<16?bar%8:(bar+4)%8
  const melody=tune[phrase][slot]
  if(melody&&bar%16<8){
   note(melody,t,2.1,.037,.03)
   note(melody+12,t,.73,.006,.014)
   note(melody,t+beat*.75,1.32,.009,.06)
  }
  // A small answering bell joins the music as the district comes back to life.
  if(slot===5&&bar%2&&data.repairs[data.zone]>=3)note(chord[3]+12,t,1.6,.018,.012)
 }
 function schedule(){
  if(ctx.state!=='running')return
  if(next<ctx.currentTime)next=ctx.currentTime+.035
  while(next<ctx.currentTime+.22){
   playStep(step,next)
   next+=beat/2
   step=(step+1)%256
  }
 }
 // Pre-rendered version for players without Web Audio.
 let track
 function playFile(){
  if(!enabled()){track?.pause();return}
  if(!track){track=new Audio('first-light.mp3');track.loop=true}
  track.volume=quiet ? .14:.78
  if(track.paused)track.play().catch(()=>{})
 }
 function sync(){
  if(!unlocked)return
  if(!window.AudioContext)return playFile()
  if(!enabled()){
   clearInterval(timer);timer=null
   volume()
   return
  }
  ctx ||= new AudioContext()
  if(!bus){
   bus=ctx.createGain()
   bus.gain.value=0
   bus.connect(ctx.destination)
  }
  if(ctx.state!=='running')ctx.resume().catch(()=>{})
  if(!timer){
   volume()
   schedule()
   timer=setInterval(schedule,100)
  }
 }
 function init(){
  const unlock=()=>{
   if(unlocked&&(ctx?.state==='running'||track&&!track.paused))return
   unlocked=true
   sync()
  }
  for(const event of ['click','keydown'])document.addEventListener(event,unlock,true)
  document.addEventListener('visibilitychange',sync)
 }
 return {init,sync,duck(active){quiet=active;volume()}}
})()

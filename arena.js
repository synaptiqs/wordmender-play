const arena=(()=>{
 const stage=document.getElementById('stage'),base=document.getElementById('ground'),fx=document.getElementById('magic')
 const ctx=fx.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
 let finale=false,z=0,w,h,n=0,release=-Infinity,miss=-Infinity,power=0,frame,applied=true
 let label='',building=false,part=0
 function paint(){
  landscape(base.getContext('2d'),w,h,z,n);growth(base.getContext('2d'),w,h,z,n)
  document.getElementById('guardian').textContent=(builds[z]?.name??(z===6?'Lifeguard tower':projects[z%6]))+(n>=8&&districtProgress(z).complete?' ✓':'')
  document.getElementById('life').innerHTML=Array.from({length:8},(_,i)=>'<i class="'+(i<n?'full':'')+'"></i>').join('')
 }
 function resize(){
  w=stage.clientWidth;h=stage.clientHeight
  const size=Math.min(h*.48,w*.26)
  stage.style.setProperty('--pipOffset',size*.57+'px')
  stage.style.setProperty('--pipHit',Math.max(44,size*.54)+'px')
  for(let layer of [base,fx]){
   const d=Math.min(devicePixelRatio,2)
   layer.width=w*d;layer.height=h*d;layer.getContext('2d').scale(d,d)
  }
  paint()
 }
 function draw(t){
  ctx.clearRect(0,0,w,h)
  const age=t-release,hit=t-miss,H=Math.min(h*.48,w*.26)
  const travel=Math.max(0,Math.min(1,age/440,(1500-age)/440))
  const move=travel*travel*(3-2*travel)
  const [X,Y]=repairPoint(w,h,z,part||1)
  const techX=w*.26
  const direction=X<w*.24?-1:1
  const station=Math.max(H*.32,Math.min(w-H*.49,X-direction*H*.83))
  const px=techX+(station-techX)*move
  const now=reduce.matches?1500:t
  troupe(ctx,now,px,h*.9,H,data.avatar,age,hit,power,finale,0,1)
  if(!data.robotUnlocked)return
  const size=H*(1-.3*move)
  const rx=(techX-H*.57)*(1-move)+(X-direction*size*.36)*move
  const ry=h*.9*(1-move)+(Y+size*.18)*move-H*.16*Math.sin(move*Math.PI)
  ctx.save()
  if(direction<0&&move>.25){ctx.translate(rx*2,0);ctx.scale(-1,1)}
  troupe(ctx,now,rx,ry,size,data.avatar,age,hit,power,finale,0,2)
  ctx.restore()
  if(building&&age>440&&age<1060){
   ctx.save();ctx.translate(X,Y);ctx.scale(direction,1)
   const r=size*.36
   ctx.strokeStyle='#143641';ctx.lineWidth=Math.max(6,size*.07);ctx.lineCap='round'
   ctx.beginPath();ctx.moveTo(-r*.66,size*.07);ctx.lineTo(-r*.23,0);ctx.lineTo(0,0);ctx.stroke()
   ctx.strokeStyle='#ffb546';ctx.lineWidth=Math.max(3,size*.04);ctx.stroke()
   const task=data.repairs[z]-6
   if(task===0){
    const spread=age<810?8:3
    ctx.strokeStyle='#b6ece5';ctx.lineWidth=3
    for(let side of [-1,1]){ctx.beginPath();ctx.moveTo(-7,0);ctx.lineTo(2,side*spread);ctx.lineTo(8,side*spread);ctx.stroke()}
   }else{
   ctx.rotate(Math.sin(age*.04)*.8)
   ctx.fillStyle='#edfffb';ctx.fillRect(-5,-2,10,4);ctx.fillRect(-2,-5,4,10)
   }
   ctx.restore()
  }
  if(age>0&&age<1450&&label){
   const f=Math.min(1,age/810)
   ctx.save();ctx.font='bold '+Math.min(20,w*.044)+'px system-ui'
   const wide=ctx.measureText(label).width+20
   const left=Math.max(4,Math.min(w-wide-4,w*.5+(X-w*.5)*f-wide/2))
   const top=Math.max(50,h*.85+(Y-h*.85)*f-43-Math.sin(f*Math.PI)*54)
   ctx.globalAlpha=Math.min(1,(1450-age)/300)
   ctx.fillStyle='#10343b';ctx.fillRect(left,top,wide,29)
   ctx.fillStyle=building?'#ffe093':'#96f5d9';ctx.fillText(label,left+10,top+21);ctx.restore()
  }
  if(age>=810&&!applied){n=data.repairs[z];paint();applied=true}
  if(age>830&&age<1480){
   const f=(age-830)/650
   ctx.save();ctx.globalAlpha=1-f
   for(let i=0;i<10;i++){
    ctx.fillStyle=['#ffdc59','#74ffc0','#fff'][i%3]
    ctx.fillRect(X+Math.cos(i*4)*f*H*.32,Y+H*(f*f*.4-f*(i%5*.1+.35)),5,7)
   }
   ctx.restore()
  }
  if(n>=5)for(let i=0;i<5;i++){
   let a=(t*.025+i*67)%w,b=h*.32+Math.sin(i*17+t*.001)*18
   ctx.strokeStyle='#24373c';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(a-7,b+Math.sin(t*.009+i)*5);ctx.lineTo(a,b);ctx.lineTo(a+7,b+Math.sin(t*.009+i)*5);ctx.stroke()
  }
 }
 function tick(t){draw(t);if(!reduce.matches)frame=requestAnimationFrame(tick)}
 new ResizeObserver(()=>{resize();if(reduce.matches)draw(performance.now())}).observe(stage)
 return {
  reset(zone){
   finale=false;z=zone;n=data.repairs[z];power=0;release=miss=-Infinity;applied=true
   cancelAnimationFrame(frame);resize();tick(performance.now())
  },
  refresh(){draw(performance.now())},
  charge(v){power=v;if(reduce.matches)draw(performance.now())},
  miss(){if(!reduce.matches)miss=performance.now()},
  fire(last,word,isBuild,index){label=word.toUpperCase();building=isBuild;part=index;finale=last&&!reduce.matches;release=performance.now();applied=false;if(reduce.matches){n=data.repairs[z];paint();power=0;draw(release+1800)}}
 }
})()

/* Local character coordinates: a 200-unit tall puppet, origin between its feet. */
const troupe=(()=>{
 let c,time,blink
 const ink='#19142c',gold='#ffcb61',snow='#fff7dc'
 const stage=document.getElementById('stage')
 const {sin,cos,PI}=Math
 const clamp=v=>Math.max(0,Math.min(1,v))
 function joint(x,y,r,fn,sx=1,sy=1){
  c.save();c.translate(x,y);c.rotate(r);c.scale(sx,sy);fn();c.restore()
 }
 function paint(color,width){
  if(Array.isArray(color)){
   let g=c.createLinearGradient(-24,-30,16,27)
   color.forEach((v,i)=>g.addColorStop(i/(color.length-1),v));color=g
  }
  if(color){c.fillStyle=color;c.fill()}
  if(width){c.strokeStyle=ink;c.lineWidth=width;c.stroke()}
 }
 const shapes=new Map()
 function path(d,color,w=2.5){
  if(!shapes.has(d))shapes.set(d,new Path2D(d))
  const p=shapes.get(d)
  if(Array.isArray(color)){
   const g=c.createLinearGradient(-30,-24,20,20)
   color.forEach((v,i)=>g.addColorStop(i/(color.length-1),v));color=g
  }
  if(color){c.fillStyle=color;c.fill(p)}
  if(w){c.lineWidth=w;c.strokeStyle=ink;c.stroke(p)}
 }
 function oval(x,y,a,b,color,w=0){
  c.beginPath();c.ellipse(x,y,a,b,0,0,PI*2);paint(color,w)
 }
 function line(x,y,X,Y,color,w){
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=w;c.stroke()
 }
 function gem(x,y,size,col){
  joint(x,y,0,()=>{
   path('M0 -10 L3 -3 10 0 3 3 0 10 -3 3 -10 0 -3 -3Z',col,1)
   oval(0,-1,2,3,'white')
  },size,size)
 }
 function eye(x,y,r,color,shut=blink){
  joint(x,y,0,()=>{
   if(shut){line(-6,0,0,2,ink,2);line(0,2,6,-1,ink,2);return}
   oval(0,0,6,8,snow,1.6);oval(1,1,4.9,7,ink)
   oval(1,4,3,2.5,color);oval(2,-3,2.3,2.3,'white')
  },r,r)
 }
 const wave=(t,d)=>sin(PI*clamp(t/d))
 function builder(alt,cast,hurt,energy,win){
  const suit=alt===3?['#ffb299','#f4644c','#9a343a']:alt===2?['#fff490','#ffc51d','#d67318']:alt?['#f1abff','#934ace','#38246d']:['#5de1cc','#26777d','#193440']
  const skin=alt===3?['#ffe1bc','#f4af89']:alt===2?['#ffdcaf','#df996a']:alt?['#ffc398','#bc7047']:['#ffe7bd','#f49d6b']
  const hair=alt===3?['#fffac3','#ffe16a','#da9336']:alt===2?['#354658','#172335','#111521']:alt?['#745056','#271c37']:['#ffb031','#b8451c','#5d2230']
  const breath=sin(time*3),ready=wave(cast,270),push=wave(cast-190,480)
  const lean=push*10-ready*6-hurt*13
  const jump=win*23
  for(let side of [-1,1])joint(side*14,-41-jump,side*.13+hurt*.21+side*win*.38+side*(cast<440||cast>1060&&cast<1500?sin(cast*.036)*.43:0),()=>{
   line(0,0,0,27,ink,18);line(0,0,0,26,'#394163',13)
   path('M-10 17H9L10 28Q25 29 20 39H-10Z',['#995436','#4a2431'])
   line(-9,22,9,22,gold,3)
  })
  joint(lean,-85-breath*2-jump+ready*6,lean*.011,()=>{
   joint(-23,0,breath*.03,()=>{
    path('M-22 -11Q-22 -18 -12 -18H5V39H-22Z',['#eb9950','#96482b'])
    line(-17,-17,-19,-40,ink,4);oval(-19,-40,4,4,'#9bffca',1)
    line(-20,8,-7,8,gold,4)
   })
   joint(-17,-2,.38+push*.8+win*2.1,()=>{
    oval(0,35,9,10,skin,2);path('M-9 0Q-4 -12 7 -5L14 28H-14Z',suit);line(-13,25,12,25,gold,3)
   })
   path('M-16 -12 Q0 -20 17 -10 L23 42 Q0 47 -23 42Z',suit)
   if(alt===2)line(-18,12,19,12,'#f8ffdf',5);line(7,-4,12,41,alt===2?ink:gold,2);line(-21,19,22,18,'#51293a',9)
   oval(6,18,6,6,gold,2);oval(6,18,3,3,'#40ebec')
   path('M-25 -14 Q-21 8 6 5 Q28 2 24 -15Z',['#ffdc6e','#e4622c'])
   gem(7,3,.85,snow)
   joint(2,-45,.04+breath*.034+hurt*.28-ready*.16-win*.18,()=>{
    if(alt===3)joint(-34,3,.12+breath*.1-push*.26,()=>{
     path('M0 -6Q-24 -14 -24 19Q-24 36 -38 37Q-18 51 -6 33Q3 20 0 3Z',hair,2)
     line(-13,0,-9,10,'#ee5945',6)
     path('M-19 6Q-24 25 -27 33Q-16 24 -19 6','#fff7ac',0)
    })
    if(alt===2)oval(-32,14,14,17,hair,2);oval(-3,-2,39,37,hair,3)
    oval(4,3,34,33,skin,2)
    oval(-26,10,7,9,skin,2)
    path('M-34 10 Q-45 -25 -9 -34Q32 -40 41 -6L25 -14L29 -4Q11 -7 3 -17Q1 -6 -15 1L-12 -9Q-26 5 -24 17Z',hair)
    eye(1,6,1.15,alt===2?'#945231':alt===3?'#66de94':'#4adeff',blink||hurt>.4);eye(26,5,1,alt===2?'#945231':alt===3?'#66de94':'#4adeff',blink||hurt>.4)
    oval(-8,17,6,3,'#ef886e');oval(32,15,4,2,'#ef886e')
    if(push>.2||win>.2)oval(15,20,5,5,'#8b363a',1)
    else path(hurt>.2?'M9 22Q15 14 20 21':'M9 19Q15 25 21 18',null,1.8)
    joint(-3,-26,-.08+sin(time*2)*.035,()=>{
     path('M-38 5Q-41 -36 0 -38Q39 -38 43 4Z',['#fff195','#ffb42f','#c96924'])
     line(-37,-6,38,-6,'#733928',9)
     oval(6,2,50,6,gold,2)
     for(let x of [-7,19]){
      oval(x,-10,13,12,'#6c4731',2);oval(x,-10,10,9,['#8cfff4','#234956'],2)
      line(x-5,-10,x,-15,'#e3fffc',2)
     }
    })
   })
   // Bent elbow keeps the drill level while the bit spins.
   const bore=cast>460&&cast<1030?sin(cast*.09)*2:0
   joint(18,0,-.28-push*.45,()=>{
    line(0,0,0,25,ink,24);line(0,0,0,25,suit[1],18)
   })
   const grip=39+push*5+bore
   line(25,23,grip,15,ink,21);line(25,23,grip,15,suit[0],15)
   joint(grip,13,-lean*.011,()=>{
    path('M-6 -11H7L4 15H-9Z',ink)
    path('M-12 11H12V20H-12Z','#ffac36')
    path('M-17 -26H15L20 -22V-7L12 -3H-17Z',['#ffe052','#ee741b'])
    line(-10,-21,-10,-10,ink,3);line(-4,-21,-4,-10,ink,3)
    path('M17 -23H27L30 -19V-10L27 -7H17Z','#35505c')
    line(30,-15,43,-15,ink,6);line(30,-15,43,-15,'#91b8bc',3)
    oval(7,-15,4,4,energy?'#66ffcf':'#34515a',1)
    oval(-2,4,10,8,skin,2)
    const p=c.getTransform().transformPoint({x:43,y:-15})
    builder.tip=[p.x/c.canvas.width*stage.clientWidth,p.y/c.canvas.height*stage.clientHeight]
   })
  })
 }
 function rover(t,repair,miss){
  const jump=wave(repair-820,550),nod=wave(miss,650)
  for(const side of [-1,1]){
   joint(side*22,-25,side*(.1+jump*.7),()=>{
    line(0,-9,0,13,ink,14)
    oval(0,15,14,10,'#47586a',3)
   })
  }
  joint(0,-49+sin(time*4)*2,-.06+nod*.3,()=>{
   oval(0,3,32,29,['#fff9dc','#b0c1b1'],3)
   oval(-3,6,14,14,ink);gem(-3,6,.85,'#7fffd5')
   for(let side of [-1,1]){
    joint(side*27,-4,-side*(.55+jump*1.5+.16*sin(time*4)),()=>{
     line(0,0,0,24,ink,12);oval(0,23,10,12,gold,2)
    })
   }
   joint(-6,-37,sin(time*2)*.07-nod*.42,()=>{
    for(let side of [-1,1])joint(side*29,-18,side*(.45+.14*sin(time*6)),()=>{
     oval(0,-12,8,23,gold,3)
    })
    oval(0,0,42,33,['#fff6cd','#ffc14b','#ed812e'],3)
    oval(-5,0,34,23,'#142d38',3)
    for(let side of [-1,1]){
     oval(-6+side*14,-2,5,blink?1:9,'#70ffda')
    }
    path('M-11 8Q-7 14 -2 8',null,2)
    line(-10,9,-5,11,'#70ffda',2)
   })
  })
 }
 return (ctx,t,x,y,h,alt,cast,miss,charge,final,travel=0,layer=0)=>{
  c=ctx;c.lineCap='round';c.lineJoin='round';time=t/1000
  blink=t%3900<110
  let scale=h/200,joy=final?Math.max(wave(cast-1510,660),.8*wave(cast-2230,550)):0
  if(layer!==2){
  oval(x,y,scale*53,scale*8,'#102b3899')
  joint(x,y,0,()=>builder(alt,cast,wave(miss,500)*.32,charge,joy),scale,scale)
  }
  if(layer===1)return
  const trip=0
  const rx=layer===2?x:x-h*.57+trip*travel
  if(layer!==2)oval(rx,y,scale*34,scale*6,'#102b3888')
  joint(rx,y-h*.18*joy+scale*6,joy*.24,()=>{
   rover(t,cast,miss)
   if(cast<790){
    path('M-25 -27H26V6H-25Z','#f4a134')
    line(-7,-10,10,-10,ink,4);line(2,-18,2,-2,ink,4)
   }
  },-scale*.74,scale*.74)
  return builder.tip
 }
})()


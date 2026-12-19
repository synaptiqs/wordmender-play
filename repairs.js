// A repair stage binds its artwork, work position and spoken-world milestone.
const builds={}
function build(ids,name,draw){
 for(const id of ids)builds[id]={name,draw}
}
function parts(c,z,n){
 const stages=[]
 const ink='#153643',white='#fff2cb',gold='#ffb548',red='#d95637',steel='#487587',glass='#8cebe6',green='#86cf64'
 const box=(x,y,w,h,f=ink)=>{c.fillStyle=f;c.fillRect(x,y,w,h)}
 function dot(x,y,r,f=ink){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=f;c.fill()}
 function line(x,y,X,Y,w=6,f=ink){c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 function poly(f,...a){c.beginPath();for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1]);c.closePath();c.fillStyle=f;c.fill()}
 function stage(x,y,label,paint){stages.push([x,y,label]);if(n>=stages.length)paint()}
 function panel(x,y,w,h,f=gold){box(x,y,w,h);box(x+5,y+5,w-10,h-10,f)}
 function lamp(x,y,f=gold){dot(x,y,19,f+'45');dot(x,y,10,ink);dot(x,y,7,f)}
 function grid(x,y,w,h){
  panel(x,y,w,h,'#235280')
  for(let i=1;i<4;i++)line(x+i*w/4,y+4,x+i*w/4,y+h-4,2,glass)
  line(x+4,y+h/2,x+w-4,y+h/2,2,glass)
 }
 function post(x,h){box(x-8,-h,16,h-10);box(x-5,-h,5,h-10,steel);box(x-17,-26,34,16)}
 if(c){c.save();c.lineCap='round';box(-128,-14,256,12)}
 builds[z].draw({z,stage,box,dot,line,poly,panel,lamp,grid,post,ink,white,gold,red,steel,glass,green})
 if(c)c.restore()
 return stages
}
build([7,19,37,43],'Growing beds',({z,box,dot,line,panel,stage,green,white,red,glass,gold})=>{
 const crop={7:'Kelp',19:'Floating garden',37:'Mushroom farm',43:'Cactus nursery'}[z]
 stage(0,-36,'Growing trays installed',()=>{panel(-127,-48,254,35,'#a4613a');box(-131,-47,262,8,white)})
 for(let i=0;i<3;i++){
  const x=(i-1)*77
  stage(x,-91,['Left bed planted','Center bed planted','Right bed planted'][i],()=>{
   for(let k=-1;k<2;k++){
    const a=x+k*19,h=-93-i*6+Math.abs(k)*23
    if(z===37){
     line(a,-51,a,h,10,white);dot(a,h,17,i===1?glass:red);box(a-19,h,38,5,white);dot(a-5,h-9,3,white)
    }else if(z===43){
     line(a,-54,a,h-15,15,'#328572');line(a,h+13,a+9,h+4,7,green);dot(a,h-21,6,red)
    }else{
     line(a,-51,a,h,6,'#236d61')
     for(let j=0;j<3;j++)line(a,h+9*j,a+(j%2?12:-12),h+9*j-13,8,j%2?green:'#40b887')
    }
   }
  })
 }
 stage(0,-176,crop+' thriving!',()=>{
  for(let a of [-121,121])line(a,-43,a,-178,7)
  panel(-135,-190,270,22,gold)
  for(let a=-100;a<=100;a+=50){dot(a,-170,8,white);dot(a,-149,4,glass)}
 })
})
build([14,26],'Cable car',({z,post,line,box,panel,stage,lamp,glass,red,gold,white})=>{
 stage(-110,-125,'West pylon raised',()=>post(-110,205))
 stage(112,-153,'East pylon raised',()=>post(112,256))
 stage(0,-220,'Cable tensioned',()=>{
  for(let h of [0,13])line(-153,-181+h,158,-251+h,6)
 })
 stage(0,-147,'Gondola attached',()=>{
  line(0,-216,0,-163,8);panel(-58,-168,116,85,z===26?red:gold)
  for(let a of [-48,3])panel(a,-158,45,45,glass)
  box(-59,-93,118,6,white)
 })
 stage(110,-256,'Cable cars are running!',()=>{lamp(-110,-205);lamp(110,-256);lamp(0,-100,white)})
})
build([15],'Airship dock',({stage,post,dot,box,line,panel,poly,glass,white,red,gold})=>{
 stage(100,-67,'Mooring mast raised',()=>post(100,145))
 stage(0,-96,'Passenger cabin rebuilt',()=>{panel(-63,-125,126,54,red);for(let x=-53;x<50;x+=28)box(x,-115,18,20,glass)})
 stage(0,-174,'Lift balloon inflated',()=>{
  for(let x of [-50,50])line(x,-120,x,-168)
  for(let i=-5;i<=5;i++)dot(i*16,-195,60-i*i*1.25,i%2?gold:white)
  box(-99,-204,194,12,red)
 })
 stage(-110,-192,'Tail fins repaired',()=>poly(red,-85,-194,-149,-242,-141,-151))
 stage(100,-143,'Airship cleared for takeoff!',()=>{line(100,-143,56,-100,4);dot(100,-145,11,gold)})
})
build([18],'Floodgate',({post,line,box,panel,stage,lamp,glass,gold,red})=>{
 for(let i of [-1,1])stage(i*112,-93,i<0?'West wall braced':'East wall braced',()=>{post(i*112,201);panel(i*112-21,-190,42,180,'#7096a2')})
 stage(0,-181,'Hoist installed',()=>{panel(-140,-209,280,32,gold);for(let a of [-70,70])line(a,-175,a,-45,6)})
 stage(0,-83,'Gate lowered',()=>{for(let k=0;k<5;k++)panel(-94,-142+26*k,188,28,'#39778c')})
 stage(0,-192,'Floodwater diverted!',()=>{lamp(0,-193,glass);for(let a of [-80,-40,0,40,80])line(a,-17,a+20,16,8,glass)})
})
build([21],'Rescue ferry',({box,line,panel,stage,lamp,poly,white,red,gold,glass})=>{
 stage(0,-40,'Hull sealed',()=>{poly(red,-145,-63,143,-63,99,-11,-107,-11);box(-126,-47,245,8,white)})
 stage(-5,-87,'Wheelhouse rebuilt',()=>{panel(-87,-131,156,68,white);for(let x=-75;x<50;x+=36)panel(x,-120,34,39,glass)})
 stage(0,-132,'Sun deck installed',()=>panel(-100,-148,184,20,gold))
 stage(-63,-164,'Funnel connected',()=>{panel(-78,-199,38,55,red);box(-76,-187,34,12,white)})
 stage(46,-180,'The rescue ferry is ready!',()=>{line(46,-146,46,-192);lamp(46,-193)})
})
build([22,34,40],'Turbine',({z,dot,line,poly,panel,stage,lamp,gold,glass,steel,white})=>{
 const wheel=z===22
 stage(0,-40,'Support frame rebuilt',()=>{for(let a of [-85,85])line(a,-14,0,-119,17);panel(-115,-36,230,22,steel)})
 stage(0,-117,'Rotor housing mounted',()=>{dot(0,-117,102);dot(0,-117,91,wheel?'#b57848':steel);dot(0,-117,79)})
 for(let j=0;j<2;j++)stage(j?58:-58,-119,j?'Right blades fitted':'Left blades fitted',()=>{
  for(let a=0;a<5;a++){
   let t=a*.628-1.25+(1-j)*Math.PI
   line(0,-117,Math.cos(t)*78,-117+Math.sin(t)*78,wheel?10:23,wheel?gold:glass)
  }
 })
 stage(0,-117,wheel?'The mill is turning!':z===40?'Fresh air reaches the tunnels!':'The generator is online!',()=>{dot(0,-117,24);lamp(0,-117,white)})
})
build([12,24,30,31,33,36,42],'Utility plant',({z,stage,post,box,line,dot,poly,panel,lamp,grid,glass,steel,white,red,gold})=>{
 const solar=z===42,heat=[24,30,33].includes(z),filter=z===31
 stage(-64,-47,'Support legs reinforced',()=>{for(let i of [-64,64])post(i,86)})
 stage(0,-114,filter?'Filter chamber fitted':heat?'Heat chamber fitted':'Storage tank sealed',()=>{
  panel(-82,-172,164,121,heat?'#af5435':steel);for(let y of [-159,-70])box(-85,y,170,8,white)
 })
 stage(106,-98,filter?'Intake vent connected':'Pipe connected',()=>{
  line(82,-112,118,-112,22);line(118,-112,118,-20,22);line(118,-112,118,-20,9,steel)
 })
 stage(0,-197,solar?'Solar cells aligned':heat||filter?'Chimney lined':'Collector connected',()=>{
  if(solar)grid(-97,-242,194,72)
  else if(heat||filter){panel(-44,-245,47,77,steel);box(-50,-245,59,11,gold);box(-44,-217,47,12,white)}
  else poly(glass,-116,-225,116,-225,41,-173,-41,-173)
 })
 stage(0,-113,({12:'Rainwater collected!',24:'The ice is melting!',30:'Steam pressure restored!',31:'Clean air flows again!',33:'The kiln is firing!',36:'Fresh water stored!',42:'The solar pump is running!'})[z],()=>{
  if(heat){panel(-40,-145,80,67,'#541e29');for(let i=-1;i<=1;i++)poly(i?red:gold,i*19-13,-87,i*18,-134+Math.abs(i)*14,i*19+14,-87)}
  else if(filter){for(let i=0;i<4;i++)box(-52,-141+i*16,104,8,glass)}
  else{panel(-42,-144,84,67,glass);box(-36,-137,72,16,'#d5ffff')}
  lamp(62,-117)
 })
})
build([29,47],'Tracking dish',({stage,line,box,poly,lamp,steel,white,gold})=>{
 stage(0,-28,'Base anchored',()=>box(-98,-42,196,29,steel))
 stage(0,-93,'Tracking arm raised',()=>{for(let a of [-68,68])line(a,-38,21,-144,15)})
 stage(-11,-148,'Reflector assembled',()=>poly(white,-131,-165,101,-260,93,-199,48,-144,-9,-120,-74,-125))
 stage(-31,-238,'Receiver fitted',()=>{line(-95,-178,-49,-269);line(67,-239,-49,-269);box(-61,-279,24,24,gold)})
 stage(-49,-269,'Tracking signal received!',()=>lamp(-49,-269,white))
})
build([32],'Loading crane',({stage,line,box,panel,lamp,glass,red,gold})=>{
 stage(-75,-115,'Crane mast raised',()=>{panel(-93,-214,42,202,gold);for(let y=-194;y<-30;y+=32)line(-89,y,-55,y+26,5)})
 stage(0,-218,'Lifting beam locked',()=>{panel(-130,-239,281,28,gold);line(-75,-263,133,-239);line(-75,-263,-75,-239)})
 stage(-37,-173,'Operator cab rebuilt',()=>panel(-59,-211,72,64,glass))
 stage(105,-114,'Hook attached',()=>{line(106,-212,106,-108);line(106,-108,93,-95,10);line(93,-95,84,-104,9)})
 stage(93,-59,'The crane can lift cargo!',()=>{panel(35,-89,110,62,red);lamp(-74,-261)})
})
build([38],'Ore cart',({stage,line,box,dot,panel,poly,white,steel,gold})=>{
 stage(0,-17,'Track replaced',()=>box(-151,-24,302,12,steel))
 for(let a of [-64,64])stage(a,-49,a<0?'Left wheel fitted':'Right wheel fitted',()=>{dot(a,-49,27);dot(a,-49,14,white)})
 stage(0,-104,'Cart rebuilt',()=>{panel(-103,-147,206,80,gold);for(let a of [-75,0,75])dot(a,-110,5)})
 stage(0,-170,'Ore shipments resumed!',()=>{for(let a of [-75,-20,35,72])poly('#8eeacd',a-23,-147,a,-200+a%19,a+23,-147)})
})
build([39],'Cave lights',({post,line,lamp,panel,stage,glass,white,gold})=>{
 stage(0,-190,'Light rail installed',()=>{for(let x of [-123,123])post(x,193);line(-123,-190,123,-190,10)})
 for(let i=0;i<4;i++){
  let x=-90+i*60,y=-90-(i%2)*43
  stage(x,y,i===3?'The cave path is lit!':'Lantern '+(i+1)+' restored',()=>{line(x,-186,x,y,4);panel(x-17,y-20,34,40,gold);lamp(x,y,glass)})
 }
})
build([45,46],'Solar array',({stage,post,grid,lamp,box,white})=>{
 stage(0,-47,'Foundations secured',()=>{for(let i of [-98,0,98])post(i,100)})
 for(let i=0;i<3;i++)stage((i-1)*98,-128,['West panel aligned','Center panel aligned','East panel aligned'][i],()=>grid((i-1)*98-46,-193,92,121))
 stage(0,-40,'Solar power restored!',()=>{box(-62,-62,124,40);for(let i of [-36,0,36])lamp(i,-42,white)})
})
build([48],'City fountain',({stage,box,dot,line,poly,glass,white,steel})=>{
 stage(0,-30,'Basin sealed',()=>poly(steel,-145,-61,145,-61,102,-15,-102,-15))
 stage(0,-78,'Water column rebuilt',()=>box(-18,-148,36,94,white))
 stage(0,-141,'Upper bowl mounted',()=>poly(white,-93,-162,93,-162,53,-119,-53,-119))
 stage(0,-184,'Nozzle connected',()=>box(-9,-202,18,43,steel))
 stage(0,-220,'The fountain flows again!',()=>{
  for(let k of [-1,1]){
   line(0,-204,36*k,-238,8,glass);line(36*k,-238,66*k,-202,8,glass)
   for(let i=0;i<3;i++)dot(66*k,-197+i*14,4,glass)
   line(k*81,-153,k*95,-61,7,glass)
  }
 })
})
build([52],'Clock tower',({stage,box,line,panel,poly,dot,lamp,white,red,gold,steel})=>{
 stage(0,-58,'Stone base rebuilt',()=>{panel(-64,-121,128,108,steel);panel(-23,-80,46,67,gold)})
 stage(0,-159,'Bell chamber rebuilt',()=>panel(-77,-215,154,111,red))
 stage(0,-239,'Copper roof sealed',()=>poly('#398877',-95,-212,0,-290,95,-212))
 stage(0,-159,'Clock face mounted',()=>{dot(0,-159,51);dot(0,-159,45,white);for(let j=0;j<12;j++)dot(Math.cos(j*.524)*38,-159+Math.sin(j*.524)*38,3)})
 stage(0,-159,'The city clock is ticking!',()=>{line(0,-159,-19,-174,7);line(0,-159,20,-186,5);dot(0,-159,6,red);lamp(0,-290)})
})
const localNames={
 7:'Kelp nursery',12:'Rain collector',19:'Floating garden',22:'Waterwheel',24:'Snow melter',26:'Ski lift',29:'Weather radar',
 30:'Steam boiler',31:'Air scrubber',33:'Brick kiln',34:'Generator',36:'Cistern',37:'Mushroom farm',40:'Ventilation fan',
 42:'Solar pump',43:'Cactus nursery',45:'Solar charger',47:'Satellite dish'
}
for(const [z,entry] of Object.entries(builds)){
 entry.name=localNames[z]||entry.name
 entry.steps=parts(null,+z,0)
 if(entry.steps.length!==5)throw Error('Incomplete repair '+z)
}


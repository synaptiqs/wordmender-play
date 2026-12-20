const lifeguardSteps=[
 [-105,-62,'Beach stairs rebuilt'],
 [0,-167,'Lookout cabin restored'],
 [8,-222,'Sun canopy fitted'],
 [62,-117,'Rescue ring mounted'],
 [95,-275,'The lifeguard station is open!']
]
function drawLookout(c,p){
 const navy='#173849',white='#fff5d8',aqua='#50cfcd',red='#ea503c',shade='#bd4331'
 const box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)}
 const line=(x,y,X,Y,f,w)=>{c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 const poly=(f,...a)=>{c.fillStyle=f;c.beginPath();for(let k=0;k<a.length;k+=2)c.lineTo(a[k],a[k+1]);c.closePath();c.fill()}
 c.save();c.lineCap='butt'
 for(let x of [-64,59])box(x,-100,13,94,navy)
 for(const i of [-1,1])line(i*59,-94,-i*59,-14,'#996b43',9)
 box(-97,-104,203,14,navy);box(-96,-103,200,6,white)
 if(p>=1){
  for(let a of [0,36])line(-153+a,-13,-93+a,-101,navy,8)
  for(let j=0;j<7;j++)box(-152+j*9,-23-j*12,44,7,white)
  line(-150,-55,-88,-143,white,6)
  for(let j of [0,1])line(-150+j*62,-55-j*88,-150+j*62,-18-j*88,white,6)
 }
 if(p>=2){
  box(-71,-207,151,102,navy);box(-66,-202,141,94,white)
  for(let i=0;i<3;i++){
   const x=-60+i*44
   box(x,-196,40,46,navy);box(x+3,-193,34,39,aqua)
   poly('#c2ffffa6',x+3,-170,x+20,-193,x+32,-193,x+3,-155)
  }
  box(-66,-145,141,31,red)
  c.fillStyle=white;c.font='bold 22px sans-serif';c.textAlign='center';c.fillText('GUARD',-7,-122)
 }
 if(p>=3){
  poly(shade,-97,-202,-65,-233,76,-233,104,-202)
  for(let i=0;i<5;i++)poly(white,-88+40*i,-205,-58+28*i,-233,-44+28*i,-233,-68+40*i,-205)
  box(-98,-207,204,9,red);box(-98,-198,204,4,navy)
  for(let x of [-92,89])box(x,-139,6,36,white)
  box(-94,-142,22,5,white);box(79,-142,23,5,white)
 }
 if(p>=4){
  for(let j=0;j<8;j++){
   c.beginPath();c.arc(62,-117,22,j*Math.PI/4,(j+1)*Math.PI/4+.01)
   c.lineWidth=12;c.strokeStyle=j%2?red:white;c.stroke()
  }
 }
 if(p>=5){
  box(92,-299,6,196,navy)
  poly('#1ba775',98,-295,161,-282,98,-253)
  poly('#afff9c',98,-295,161,-282,98,-284)
  box(91,-301,9,8,'#ffd865')
 }
 c.restore()
}
const projects=['Water pump','Greenhouse','Rail bridge','Lighthouse','Wind farm','Radio tower']
const outcomes=['Clean water flows again!','The first seedlings sprouted!','The trains are back!','Ships can find the harbor!','The valley has power!','The towns can talk again!']
const skies=[['#439da9','#ffe6ae'],['#5399a1','#ffdd8c'],['#9b7894','#ffbd87'],['#446b91','#ffb296'],['#6389ab','#f6efdb'],['#282e5d','#dd88a4']]
function landscape(c,W,H,z,count){
 const site=z,region=regionOf(z),g=region.grade;z%=6;let seed=61+z*34+g*17
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const p=Math.min(5,count),s=Math.min(H/510,W/780)
 const dark='#193944',steel='#305561',cream='#fff0bb',amber='#ffad4d',rust='#b35137',green='#6baf52',mint='#8afac2'
 function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
 function oval(x,y,a,b,f){c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill()}
 function poly(f,...pts){c.fillStyle=f;c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fill()}
 function line(x,y,X,Y,f,w=3){c.strokeStyle=f;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 function lamp(x,y,r=5){oval(x,y,r*2,r*2,'#95ffbc55');oval(x,y,r,r,mint)}
 const sky=c.createLinearGradient(0,0,0,H*.77)
 sky.addColorStop(0,region.sky);sky.addColorStop(1,region.haze)
 rect(0,0,W,H,sky)
 c.save();c.translate(W*.46,H*.31);c.scale(s,s)
 for(let i=4;i>0;i--)oval(0,0,57+i*22,57+i*22,'#fff9bc12')
 oval(0,0,59,59,'#fff5cc')
 c.restore()
 for(let i=0;i<19;i++){
  const x=W*rand(),y=H*(.11+rand()*.38)
  for(let j=0;j<4;j++)oval(x+j*24*s,y-j*3*s,(20+rand()*70)*s,(2+rand()*7)*s,'#fff4d54a')
 }
 if([3,5,8].includes(g))for(let j=0;j<3;j++){
  c.save();c.globalAlpha=.21+j*.12
  for(let x=-40*s;x<W;){
   let w=(25+rand()*74)*s,y=H*(.74-rand()*.39+j*.045)
   let f=j===0?'#996765':steel
   rect(x,y,w,H*.85-y,f)
   rect(x+w*.2,y-9*s,w*.66,10*s,f)
   if(rand()>.45)line(x+w*.6,y,x+w*.6,y-50*s,f,2*s)
   for(let a=x+4*s;a<x+w-5*s;a+=10*s)for(let b=y+6*s;b<H*.75;b+=14*s)
    if(rand()>.45)rect(a,b,4*s,7*s,rand()<.04*p?cream:'#143441')
   x+=w+rand()*24*s
  }
  c.restore()
 }
 regionScenery(c,W,H,g,rand,p)
 c.save()
 c.translate(0,H*.83);c.scale(s,s)
 const width=W/s
 if([3,5,8].includes(g))for(let side of [-1,1]){
  c.save();if(side===1){c.translate(width,0);c.scale(-1,1)}
  const f='#2b5058'
  for(let i=0;i<3;i++){
   let x=i*56-38,y=-325+i*70-rand()*54
   rect(x,y,58,-y,f);rect(x+39,y,19,-y,'#193740')
   for(let k=0;k<6;k++)rect(x+rand()*45,y-25*rand(),8,28,f)
   for(let k=0;k<9;k++){
    rect(x+4,y+9+k*26,29,16,'#173541')
    if(p>2&&k%3===1)rect(x+6,y+11+k*26,10,12,amber)
   }
   for(let k=0;k<6;k++)rect(x+rand()*45,y-4,6,10+rand()*57,'#557954')
  }
  c.strokeStyle=dark;c.lineWidth=3;c.beginPath();c.moveTo(75,-259);c.quadraticCurveTo(148,-155,248,-201);c.stroke()
  rect(244,-221,7,219,steel);rect(224,-208,47,6,dark)
  c.restore()
 }
 rect(0,-86,width,87,[3,6,7,8,9,10,11,18,19,20,21,22,23,27,39,51].includes(site)||(g>=9&&(z===2||z===3))?region.sea:region.soil)
 for(let i=0;i<30;i++)rect(rand()*width,-84+rand()*80,rand()*64,2,'#fff2ce50')
 const x=width*.716
 c.save();c.translate(x,-37)
 if(z!==2&&!builds[site]){
  rect(-147,-10,294,16,dark);rect(-147,-12,294,5,'#c99c64')
  for(const j of [-1,1])rect(j*117-8,6,16,32,steel)
 }
 const live=p===5
 const frame=p>0?'#427478':'#684e48',panel=p>=2?'#eb9b45':'#80584c'
 if(builds[site])parts(c,site,p)
 else if(g===1&&z===0)drawLookout(c,p)
 else if(z===0){
  for(let i of [-1,1]){
   rect(i*56-7,-128,14,120,frame)
   if(p>=1)line(i*56,-110,-i*56,-14,frame,8)
  }
  rect(-80,-204,160,112,dark);rect(-75,-200,150,103,panel)
  rect(-75,-197,27,98,'#ffffff25');rect(43,-200,32,104,'#4f282758')
  for(let i=0;i<3;i++)rect(-82,-189+i*40,164,7,frame)
  poly(p>=2?rust:steel,-94,-203,-4,-241,94,-203)
  rect(-30,-170,60,48,dark)
  oval(0,-144,11,11,p>=3?mint:cream);poly(p>=3?mint:cream,-10,-148,0,-161,10,-148)
  if(p>=3){line(70,-138,117,-138,dark,18);line(117,-138,117,-32,dark,18)
  line(117,-32,155,-32,dark,18)}
  if(live)for(let k=0;k<10;k++)line(152+k,-30,164+k,31,'#8feded',3)
  if(p>=4){oval(117,-138,20,20,rust);lamp(117,-138,11)}
 }else if(z===1){
  for(let k=-2;k<=2;k++){
   const x=k*48
   rect(x-23,-132,46,120,k+2<p?'#85efd69e':'#40394585')
   if(k+2<p)for(let j=0;j<4;j++)oval(x+rand()*37-20,-22-rand()*41,13,26,green)
   rect(x-24,-137,5,127,frame)
  }
  poly('#81bfb5ae',-124,-133,0,-221,124,-133)
  for(let k of [-1,1])line(0,-221,128*k,-133,frame,10)
  rect(-126,-137,252,8,frame);rect(116,-136,7,125,frame)
 }else if(z===2){
  // Continuous piers and empty space under the unfinished spans.
  for(const side of [-1,1]){
   const a=side*107
   rect(a-14,-203,28,240,dark)
   rect(a-10,-203,13,240,'#657d77')
   rect(a-18,-210,36,12,rust)
   rect(a-24,15,48,22,'#435960')
   line(a,-193,0,-97,rust,7)
   line(a,-193,167*side,-89,rust,7)
   for(let j=1;j<5;j++)line(a-side*j*20,-193+j*18,a-side*j*20,-84,steel,3)
  }
  for(let i=0;i<p;i++){
   const a=-165+i*66
   rect(a,-83,66,17,dark);rect(a,-86,66,5,amber)
   line(a,-66,a+33,-43,steel,5);line(a+33,-43,a+66,-66,steel,5)
  }
  if(live){
   rect(-85,-122,154,35,rust);rect(-85,-126,154,5,dark)
   for(let j=0;j<6;j++)rect(-79+j*24,-117,17,15,cream)
  }
 }else if(z===3){
  poly(p>=1?cream:steel,-57,-10,-25,-205,25,-205,57,-10)
  for(let i=0;i<3;i++)rect(-45+i*6,-55-i*58,90-12*i,27,panel)
  if(p>=3){rect(-38,-203,76,10,dark);rect(-26,-244,52,41,p>=4?cream:steel)
  poly(rust,-41,-244,0,-274,41,-244)}
  if(live)poly('#fffbb859',0,-222,-410,-279,-410,-160)
 }else if(z===4){
  for(let i=-1;i<=1;i++){
   let h=i?-121:-200
   rect(i*105-5,h,10,-h-11,cream)
   c.save();c.translate(i*105,h)
   for(let j=0;j<3;j++){c.rotate(2.094);if(p>=i+2)poly(cream,0,0,10,-26,1,i?-62:-93,-4,-26)}
   oval(0,0,11,11,live?mint:rust);c.restore()
   if(p>=4){rect(i*105-12,-55,24,42,dark);rect(i*105-8,-51,16,34,amber)}
  }
 }else{
  for(let i=0;i<5;i++){
   const w=78-i*13,y=-10-i*46
   for(let side of [-1,1]){
    line(w*side,y,(w-13)*side,y-46,frame,9)
    line(w*side,y,-(w-13)*side,y-46,frame,4)
   }
   rect(-w,y-46,2*w,8,i<p?amber:frame);if(i<p){lamp(-w,y-42,6);lamp(w,y-42,6)}
  }
  line(0,-240,0,-292,dark,6);if(live)lamp(0,-292,10)
 }
 c.restore()
 rect(0,0,width,H/s,live?region.land:region.soil)
 for(let i=0;i<70;i++){
  let x=rand()*width,y=rand()*90
  if(i%5===0)rect(x,y,rand()*28,3,'#412e3238')
  if(i<8&&[0,2,3].includes(g)){
   for(let j=-1;j<=1;j++)poly(j===0?'#a7cf56':'#558a47',x,y,x+10*j,y-9-rand()*21,x+3,y)
   if(i%3===0)oval(x,y-14,4,4,cream)
  }
 }
 c.restore()
}


const milestones=[
 ['Tower legs reinforced','Tank and roof sealed','Water pipes connected','Valve installed',outcomes[0]],
 ['Herbs planted','Beans planted','Carrots planted','Tomatoes planted',outcomes[1]],
 ['West ramp fitted','First span fitted','Center span fitted','East span fitted',outcomes[2]],
 ['Tower patched','Warning stripes painted','Lantern room rebuilt','Reflector installed',outcomes[3]],
 ['West turbine restored','Center turbine restored','East turbine restored','Generators connected',outcomes[4]],
 ['Lower brace replaced','Second brace replaced','Third brace replaced','Upper brace replaced',outcomes[5]]
]
function milestone(z,n){
 if(n>5)return aftercare(z,n)
 if(builds[z])return builds[z].steps[n-1][2]
 if(z===6&&n>=1&&n<=5)return lifeguardSteps[n-1][2]
 return milestones[z%6][n-1]
}
const workPoints=[
 [[0,-60],[0,-208],[116,-85],[117,-138],[154,-32]],
 [[-96,-50],[-48,-50],[0,-50],[48,-50],[96,-50]],
 [[-132,-78],[-66,-78],[0,-78],[66,-78],[132,-78]],
 [[-27,-68],[0,-104],[0,-254],[0,-224],[-25,-222]],
 [[-105,-121],[0,-200],[105,-121],[0,-45],[0,-200]],
 [[0,-53],[0,-99],[0,-145],[0,-191],[0,-292]]
]
function repairPoint(w,h,z,n){
 const s=Math.min(w/780,h/510)
 if(n<=5){
  const [x,y]=(builds[z]?.steps??(z===6?lifeguardSteps:workPoints[z%6]))[Math.max(0,n-1)]
  return [w*.716+x*s,h*.83+(y-37)*s]
 }
 return taskPoint(w,h,n)
}

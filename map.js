const routes={
 wide:[[175,415],[212,154],[497,282],[805,486],[1014,246],[761,155]],
 tall:[[161,739],[498,706],[215,455],[519,397],[151,169],[464,142]]
}
function paintMap(canvas,tall,region){
 const w=tall?680:1200,h=tall?940:650
 const pts=tall?routes.tall:routes.wide
 canvas.width=w*2;canvas.height=h*2
 const c=canvas.getContext('2d');c.scale(2,2);c.lineCap='round';c.lineJoin='round'
 let seed=7841+region.grade*1301
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const sea=region.sea,deep='#183f47',sand=region.haze,light='#fff1bf',red='#d6603d',grass=region.land
 function poly(f,...xy){c.beginPath();for(let i=0;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);c.closePath();c.fillStyle=f;c.fill()}
 function dot(x,y,a,b,f){c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill()}
 function path(d,color,size,dash=[]){c.strokeStyle=color;c.lineWidth=size;c.setLineDash(dash);c.stroke(new Path2D(d));c.setLineDash([])}
 function line(x,y,a,b,f,s=3){path('M'+x+' '+y+'L'+a+' '+b,f,s)}
 function box(x,y,a,b,f){c.fillStyle=f;c.fillRect(x,y,a,b)}
 const coastline=tall?'M123 113Q255 166 332 89T577 142L520 264Q401 306 497 401T443 542Q360 628 495 717L533 812 357 824Q247 786 140 794L95 674Q207 587 110 521T122 306Z':'M142 135Q272 21 437 139T677 99Q782 41 898 157L1061 179 1097 298 959 361Q792 293 858 454L757 512Q537 530 432 465T188 509L96 360 170 281Z'
 box(0,0,w,h,sea)
 for(let i=0;i<680;i++){
  const x=w*rand(),y=h*rand()
  line(x,y,x+rand()*26,y,'#b3f8e747',1+rand()*2)
 }
 const coast=new Path2D(coastline)
 for(const [size,color] of [[144,'#6bc0b5'],[124,'#c4eabf'],[112,'#957445'],[102,sand],[70,grass]])path(coastline,color,size)

 c.fillStyle=grass;c.fill(coast)
 c.save();c.clip(coast)
 for(let i=0;i<390;i++)dot(rand()*w,rand()*h,12+rand()*90,7+rand()*45,['#e1cb773d','#70a97039','#ffe49b33'][i%3])
 c.restore()
 const river=tall?'M296 54Q343 200 223 321T216 455Q343 505 279 661T256 936':'M496 28Q419 154 568 257T561 408Q493 480 577 635'
 path(river,'#fff1bf',46);path(river,'#77c9bb',38);path(river,'#398e9c',25);path(river,'#c3ffff90',3,[14,24])
 for(let i=0;i<2100;i++){
  const x=rand()*w,y=rand()*h
  if(!c.isPointInPath(coast,x*2,y*2)||c.isPointInStroke(new Path2D(river),x*2,y*2))continue
  if(pts.some(([a,b])=>Math.abs(x-a)<84&&y>b-84&&y<b+88))continue
  if(i%5!==0){dot(x,y,3,1.8,'#497a4955');continue}
  const r=5+rand()*10
  dot(x+4,y,r,4,'#25463542')
  if(region.grade===8||region.grade===3||region.grade===5){
   box(x-r*.5,y-r*2.4,r,r*2.4,region.sea)
   box(x-r*.5,y-r*2.4,r,3,region.grade===5?'#ffb454':'#90eee6')
   box(x-r*.3,y-r*1.5,r*.6,3,'#ffcc86')
  }else if(region.grade===6){
   poly(i%3?'#87e9d9':'#ae82fc',x-r,y,x,y-3*r,x+r,y)
  }else if(region.grade===7){
   box(x-r,y-r,r*2,r,'#ac5e43');box(x-r,y-r,r*2,4,'#ffec95')
  }else if(region.grade===4||y<h*.29&&i%3===0){
   poly('#607d70',x-26,y,x,y-44,x+29,y)
   poly('#899879',x-26,y,x,y-44,x+3,y)
   poly('#f0edcd',x-11,y-25,x,y-44,x+12,y-26,x+2,y-30,x-4,y-23)
  }else{
   box(x-1.5,y-10,3,11,'#614931')
   poly(region.sea,x-r,y-4,x,y-r*2.7,x+r,y-4)
   poly(region.soil,x-r,y-5,x,y-r*2.7,x+2,y-6)
  }
 }
 const trail=tall?'M161 739C281 845 399 642 498 706Q409 557 320 589T215 455Q310 350 519 397C466 255 216 348 151 169Q334 224 464 142':'M175 415Q301 338 212 154C420 246 430 149 497 282S565 503 805 486Q898 447 1014 246Q901 91 761 155'
 path(trail,'#956643',19);path(trail,'#ffdc94',14);path(trail,'#9e623e',4,[6,11])
 for(const [i,[x,y]] of pts.entries()){
  c.save();c.translate(x,y)
  dot(3,4,76,21,'#24473866')
  dot(0,0,74,19,'#776046');dot(0,-6,74,19,sand)
  const site=region.grade*6+i
  if(builds[site]){
   c.scale(.44,.44);parts(c,site,5)
  }else if(i===0&&region.grade===1){
   c.scale(.45,.45);drawLookout(c,5)
  }else if(i===0){
   for(const a of [-1,1]){
    line(a*27,-46,a*27,-4,deep,7);line(a*27,-40,-a*27,-4,deep,4)
   }
   box(-43,-84,86,47,deep);box(-39,-80,78,39,'#ed9949')
   poly(red,-51,-84,0,-108,51,-84)
   dot(0,-58,9,9,deep);poly(deep,-9,-60,0,-75,9,-60)
   path('M41 -62H54V-17H64',deep,8)
  }else if(i===1){
   poly(deep,-65,-4,-65,-54,0,-93,65,-54,65,-4)
   poly('#84e0bf',-60,-9,-60,-52,0,-87,60,-52,60,-9)
   for(let a=-2;a<=2;a++){line(a*23,-8,a*23,-57,deep,4);dot(a*22,-16,9,11,'#448e52')}
   line(-64,-55,64,-55,deep,6);box(-12,-39,24,34,deep)
  }else if(i===2){
   for(let a of [-44,44]){
    line(a,-83,a,0,deep,10);line(a,-79,0,-34,red,6)
    line(a,-79,a*1.69,-31,red,6)
   }
   for(let a=-3;a<=3;a++)line(a*13,-29,a*13,-29-Math.abs(a)*13,deep,3)
   box(-80,-33,160,12,deep);box(-81,-34,162,5,'#ffb056')
  }else if(i===3){
   poly(light,-32,-6,-17,-83,17,-83,32,-6)
   box(-24,-50,48,17,red);box(-24,-85,48,8,deep);box(-17,-106,34,21,'#ffe47c')
   poly(red,-26,-106,0,-124,26,-106);box(-6,-24,12,19,deep)
   poly('#ffe89099',-15,-96,-111,-118,-111,-81)
  }else if(i===4){
   for(let k of [-1,1,0]){
    const a=k*49,b=k?-46:-76
    line(a,b,a,-6,deep,6)
    for(let j=0;j<3;j++){
     const r=j*2.094+.5+k*.5
     line(a,b,a+Math.cos(r)*(k?26:39),b+Math.sin(r)*(k?26:39),light,8)
    }
    dot(a,b,7,7,red)
   }
  }else{
   for(let k of [-1,1]){
    line(k*39,-4,0,-97,deep,8);line(k*30,-21,-k*14,-61,deep,4)
    for(const r of [21,33]){
     c.strokeStyle=red;c.lineWidth=5;c.beginPath();c.arc(0,-94,r,k<0?2.35:-.8,k<0?3.94:.8);c.stroke()
    }
   }
   dot(0,-94,10,10,red);dot(0,-94,5,5,light)
  }
  c.restore()
 }
 const cx=w-55,cy=h-56
 dot(cx,cy,35,35,'#154e5eaa')
 for(let i=0;i<4;i++){
  c.save();c.translate(cx,cy);c.rotate(i*Math.PI/2)
  poly(i===0?red:light,-7,0,0,-32,7,0);c.restore()
 }
 dot(cx,cy,6,6,deep)
}
function districtProgress(z){
 const words=here(z)
 const mastered=words.filter(v=>record(v.w)?.level===4).length
 const repairs=data.repairs[z],complete=repairs===8
 const ready=words.filter(v=>v.part<=repairs&&(!record(v.w)||due(v.w)||data.review.includes(v.w))).length
 const next=Math.min(...words.map(v=>record(v.w)?.due||Infinity))
 const when=ready?ready+' due':isFinite(next)?new Date(next).toLocaleDateString('en-US',{month:'short',day:'numeric'}):''
 return {complete,ready,mastered,when,badge:complete?'✓':repairs+'/8',
  description:repairs+' of 8 repairs, '+mastered+' of 8 words mastered, '+when}
}
const skillPorts=[[201,610],[489,820],[770,575],[275,266],[678,242]]
function worldMap(afterShift=false,upper=data.zone>=54){
 if(busy)return
 const tall=innerWidth<700&&innerHeight>innerWidth
 const w=tall?700:1200,h=tall?932:640
 const pinsOnMap=upper?skillPorts:ports
 const offset=upper?9:0
 const coords=pinsOnMap.map(([x,y])=>[x*w/1000,y*h/1000])
 const pins=regions.slice(offset,offset+coords.length).map((r,i)=>{
  const [x,y]=coords[i],stats=r.sites.map((_,j)=>districtProgress(r.grade*6+j))
  const stars=stats.filter(s=>s.mastered===8).length,count=stats.filter(s=>s.complete).length
  return '<button class="continent" style="left:'+x*100/w+'%;top:'+y*100/h+'%" onclick="atlas('+afterShift+','+r.grade+')"><strong>'+(upper?shortGrade(r.grade):r.name)+'</strong><small>'+(upper?r.name+'<br>':shortGrade(i)+' · ')+count+'/6 · ★ '+stars+'</small></button>'
 }).join('')
 const tabs='<div class="mapTracks" role="group" aria-label="World maps"><button aria-pressed="'+!upper+'" onclick="worldMap('+afterShift+',false)">K–8</button><button aria-pressed="'+upper+'" onclick="worldMap('+afterShift+',true)">High school &amp; exams</button></div>'
 show('<div class="atlas globe '+(upper?'upper':'')+'"><div class="mapbar"><button onclick="book()">Journal</button><h2>World map</h2><button onclick="mapMenu()">Menu</button></div>'+tabs+'<div class="terrain"><canvas id="island"></canvas>'+pins+'</div><p>'+(upper?'Choose a skill or exam':'Choose a region')+' · '+data.bolts+' bolts saved</p></div>',{keepAudio:afterShift,map:{name:'World map',restore:()=>worldMap(afterShift,upper)}})
 mainland($('island'),w,h,pinsOnMap,offset)
 if(!afterShift)readClips(['narration/mapIntro'])
}
function atlas(afterShift=false,g=regionOf(data.zone).grade){
 if(afterShift)busy=false
 if(busy)return
 const r=regions[g]
 const tall=innerWidth<700&&innerHeight>innerWidth
 const coords=tall?routes.tall:routes.wide
 const w=tall?680:1200,h=tall?940:650
 const pins=coords.map(([x,y],i)=>{
  const z=g*6+i,{complete,badge,description,when,mastered}=districtProgress(z)
  return '<button class="land" style="left:'+100*x/w+'%;top:'+100*y/h+'%" onclick="start('+z+')" aria-label="'+lands[z]+', '+modes[i]+', '+description+'"><strong>'+lands[z]+' <span class="'+(complete?'complete':'progress')+'">'+badge+'</span></strong><em>'+(complete?when:modes[i])+'</em><small class="master">'+(mastered===8?'★ Mastered':'★ '+mastered+'/8')+'</small></button>'
 }).join('')
 show('<div class="atlas '+(tall?"tall":"wide")+'"><div class="mapnav"><button onclick="worldMap('+afterShift+','+(g>=9)+')">World map</button><h2>'+r.name+'<small>'+gradeLabel(g)+'</small></h2><button onclick="mapMenu()">Menu</button></div><div class="terrain"><canvas id="island"></canvas>'+pins+'</div><p>✓ Repaired · ★ Mastery · Return for recall and bonus bolts</p></div>',{keepAudio:afterShift,map:{name:r.name,region:g,restore:()=>atlas(afterShift,g)}})
 paintMap($('island'),tall,r)
 if(!afterShift)readClips(['narration/mapIntro'])
}
// One coordinate space for the coastline, transport routes and selectable landmarks.
const ports=[[191,820],[521,867],[746,686],[336,579],[195,209],[799,445],[484,337],[778,143],[485,135]]
function mainland(canvas,w,h,ports,offset){
 canvas.width=w*2;canvas.height=h*2
 const c=canvas.getContext('2d');c.scale(w/500,h/500)
 let seed=1729
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function path(d,color,n=0){const p=new Path2D(d);if(n){c.strokeStyle=color;c.lineWidth=n;c.stroke(p)}else{c.fillStyle=color;c.fill(p)}return p}
 function dot(x,y,a,b,f){c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill()}
 function box(x,y,a,b,f){c.fillStyle=f;c.fillRect(x,y,a,b)}
 function tri(x,y,r,H,f){path('M'+(x-r)+' '+y+'l'+r+' '+(-H)+' '+r+' '+H+'Z',f)}
 c.lineJoin='round';c.lineCap='round'
 let ocean=c.createLinearGradient(0,0,0,1000);ocean.addColorStop(0,'#235774');ocean.addColorStop(1,'#268c97');c.fillStyle=ocean;c.fillRect(0,0,1000,1000)
 for(let i=0;i<1350;i++)box(rand()*1000,rand()*1000,6+rand()*32,1.7,'#b9f2e543')
 const shore='M55 792 Q30 732 110 692L176 652L146 603L180 554L108 511L119 442L60 399L105 346L75 261L143 131L278 79L326 111L428 35L560 25L625 86L766 55L888 119L871 191L918 262L872 321L954 391L926 514L861 549L903 639L861 756L738 783L670 743L615 786L657 869L573 939L421 926L399 861L302 873L221 931L102 902Z'
 for(let [f,n] of [['#53c6bb55',85],['#9ce4ce',54],['#23606a',29],['#ffdc93',21]])path(shore,f,n)
 c.save();c.clip(path(shore,'#a3c46f'))
 for(let [i,[x,y]] of ports.entries()){
  const gradient=c.createRadialGradient(x,y,90,x,y,340)
  gradient.addColorStop(0,regions[offset+i].land);gradient.addColorStop(1,regions[offset+i].land+'00')
  c.fillStyle=gradient;c.fillRect(x-350,y-350,700,700)
 }
 for(let i=0;i<950;i++)dot(rand()*1000,rand()*1000,6+rand()*41,4+rand()*18,i%2?'#fff8c322':'#00364713')
 const river='M180 130Q315 239 253 369T335 532Q519 577 505 664T610 786L549 970M351 540Q535 491 683 555T978 557'
 for(const [f,n] of [['#fbe3a1',42],['#318995',29],['#78cdbf',16]])path(river,f,n)
 for(let i=0;i<500;i++){
  const x=rand()*1000,y=rand()*1000,k=rand()*13+7
  if(c.isPointInStroke(new Path2D(river),x*w/500,y*h/500))continue
  if(ports.some(([X,Y])=>Math.abs(x-X)<113&&Math.abs(y-Y)<68))continue
  dot(x,y,k,5,'#12333540')
  if(y<310&&x<390||Math.abs(x-550)<87&&y<700){
   tri(x,y,k*2,k*3,'#596879');tri(x-k*.4,y,k*1.45,k*3,'#8d9b9d');tri(x,y-k*1.76,k*.8,k*1.25,'#ebffff')
  }else if(x>643&&y<556){
   box(x-k,y-k,k*1.6,k,'#b96444');box(x-k,y-k,k*1.6,4,'#ffcb75')
  }else{
   box(x-2,y-k,4,k,'#62403b');tri(x,y-3,k,k*2,'#245851');tri(x-3,y-9,k*.7,k*1.6,'#519259')
  }
 }
 const route=offset?'M201 610Q413 614 489 820Q613 660 770 575Q573 470 275 266Q462 110 678 242':'M191 820 Q355 751 521 867 Q596 700 746 686 Q589 615 336 579 Q90 475 195 209 Q195 448 444 449 L799 445 Q715 310 484 337 Q662 333 778 143 Q686 68 485 135'
 path(route,'#664a42',16);path(route,'#ffd494',11);c.setLineDash([9,14]);path(route,'#975635',4);c.setLineDash([])
 c.restore()
 for(let [i,[x,y]] of ports.entries()){
  c.save();c.translate(x,y-10)
  c.scale(1,Math.min(.93,w/h))
  const done=regions[offset+i].sites.filter((_,j)=>districtProgress((offset+i)*6+j).complete).length
  dot(0,2,83,25,'#12384677');dot(0,-5,77,23,done===6?'#7fffc4':'#ffe09b');dot(0,-9,71,19,regions[offset+i].soil)
  const dark='#253c4b',pale='#ffedbf',red='#cd533b'
  if(offset&&i===3){
   box(-63,-14,126,14,pale)
   for(let j=-2;j<=2;j++)box(j*24-5,-68,10,55,pale)
   path('M-74 -67L0 -111L74 -67Z','#246071');dot(0,-84,9,9,'#ffdf8b')
  }else if(offset&&i===4){
   for(let j of [-1,1]){
    box(j===1?0:-66,-63,66,56,red)
    box(j===1?2:-61,-72,59,58,pale)
    for(let k=0;k<4;k++)box(j===1?10:-53,-62+k*11,42,3,dark)
   }
   box(-3,-75,6,69,dark)
  }else if(i===0){
   for(let a of [-54,48])tri(a,-11,25,77,'#25664a')
   box(-30,-58,60,51,pale);tri(0,-55,45,41,red);box(-9,-36,18,29,dark)
  }else if(i===1){
   box(-19,-91,38,82,pale);box(-19,-61,38,19,red);box(-25,-103,50,22,dark);box(-14,-100,28,16,'#ffd854');tri(0,-101,34,22,red)
  }else if(i===2){
   for(let a of [-44,28]){box(a,-76,7,68,dark);for(let j=0;j<3;j++){c.save();c.translate(a+3,-76);c.rotate(2.094*j);box(-5,-42,10,42,pale);c.restore()}dot(a+3,-76,7,7,red)}
  }else if(i===3){
   for(let j=-1;j<=1;j++){box(j*35-13,-68-j*23,28,61+j*23,dark);for(let v=0;v<3;v++)box(j*35-10,-40-v*10,20,5,pale)}
   for(let j=0;j<3;j++)box(-62,-22+8*j,124,5,'#63d7ea')
  }else if(i===4){
   for(let j of [-33,31,0]){const a=j?77:126;tri(j,-8,54,a,'#45708b');tri(j,-8-a*.5,27,a*.5,'#fff')}
  }else if(i===5){
   for(let j of [-37,0,37]){box(j-11,-96,22,89,'#773c39');for(let k=0;k<3;k++)box(j-11,-91+k*19,22,8,pale);dot(j+6,-105,16,10,'#fdeed197')}
   box(-58,-49,116,42,dark);for(let a=-47;a<48;a+=24)box(a,-37,15,17,'#ffa554')
  }else if(i===6){
   dot(0,-26,66,62,'#523b69');dot(0,-25,41,40,'#221e3e');for(let a of [-58,-32,50])tri(a,-10,18,60,'#80e9e4')
  }else if(i===7){
   dot(0,-81,32,32,'#fff299');box(-64,-61,128,49,'#244677');for(let a=-61;a<=61;a+=24)box(a,-60,3,47,'#9edbed');box(-64,-38,128,3,'#9edbed')
  }else{
   for(let j of [-1,1,0]){let a=j?65:94;box(j*40-16,-a,32,a-7,dark);tri(j*40,-a,16,23,'#f4c171');for(let k=0;k<4;k++)box(j*40-11,-a+7+k*13,22,6,'#88efe5')}
  }
  for(let j=0;j<done;j++)dot(-40+j*16,0,6,6,'#8affe2')
  c.restore()
 }
}


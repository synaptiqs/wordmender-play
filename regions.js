const regions=[
 ['Green Valley','Sunwell|Seed Vault|Moss Rail|Firefly Bay|Clover Hill|Oak Signal','#49a9b4','#ffe39d','#91c66b','#256e67','#568a4e'],
 ['Coastal Settlements','Tide Pool|Kelp Beds|Highline|Harbor|Gull Point|Coral Cape','#287bbb','#ffe8b0','#edd17a','#247588','#d6a85e'],
 ['Windlands','Rainwell|Sky Farm|Kite Pass|Cloud Port|Wind Ridge|Beacon Hill','#7d7fd0','#ffc58c','#e2af76','#765682','#b08168'],
 ['Flooded City','Low Lock|Float Farm|Canal Line|East Pier|Delta Mill|Roof Station','#32618a','#91e3da','#62b5a1','#174d69','#367e81'],
 ['Frozen Frontier','Ice Spring|Snow Dome|Glacier Run|Frost Bay|Polar Peak|Aurora Post','#234085','#dafcf8','#d5f6ff','#557aab','#accfe5'],
 ['Industrial Wasteland','Boiler Row|Ash Grove|Ironworks|Kiln Port|Copper Rise|Forge Mast','#8e4540','#ffba64','#cd8854','#65404b','#a15c42'],
 ['Underground Network','Deep Well|Glow Beds|Ore Line|Crystal Lake|Vent Shaft|Echo Hall','#151534','#725593','#987cc6','#342756','#534776'],
 ['Solar Highlands','Sun Basin|Mesa Bloom|Dune Rail|Mirage Bay|Solar Crest|Zenith Post','#2194bc','#ffdf8b','#efa358','#ab5946','#d08047'],
 ['Lost Metropolis','Civic Well|Glass Park|Sky Line|Star Quay|Crown Hill|Spire Nine','#191943','#e984ad','#8679bd','#423a79','#61557d'],
 ['Timber Reach','Elm Well|Acorn House|Grove Line|Otter Bay|Briar Hill|Pine Relay','#3286a3','#fff1bd','#8ebd73','#245a64','#a29260'],
 ['Delta Works','River Bend|Market Beds|Steel Run|Tern Point|Port Wind|Yard Mast','#286383','#ffc68b','#d6a257','#275774','#a57359'],
 ['Crescent Sound','Moon Wells|Indigo Glass|Night Line|Lunar Cape|Star Ridge|Halo Relay','#151743','#9565bc','#887bbf','#27395e','#6b6299'],
 ['Meridian','Survey Well|Field Lab|Proof Bridge|Lens Point|Vector Hill|Data Mast','#587bac','#fff6b6','#cbbf77','#1d666d','#ae8452'],
 ['Story Coast','Page Spring|Ink Garden|Tale Rail|Fable Bay|Verse Hill|Echo Spire','#a05073','#ffdaa3','#e9ac92','#625379','#916166']
].map(([name,names,sky,haze,land,sea,soil],grade)=>({name,sites:names.split('|'),sky,haze,land,sea,soil,grade}))
const sites=regions.flatMap(r=>r.sites)
const skillNames=['Foundations','Proficient','Advanced','SAT','ACT']
const gradeLabel=g=>g<9?(g?'Grade '+g:'Kindergarten'):skillNames[g-9]+(g>=12?' · In context':'')
const shortGrade=g=>g<9?(g?'G'+g:'K'):skillNames[g-9]
const regionOf=z=>regions[Math.floor(z/6)]

// Depth layers share the map palette. All scenery stays behind the work site.
function regionScenery(c,W,H,g,r,p){
 const {land,sea,soil}=regions[g]
 c.save();c.scale(W/800,H/600)
 const box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)}
 function shape(f,...a){c.fillStyle=f;c.beginPath();for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1]);c.closePath();c.fill()}
 function disk(x,y,a,b,f){c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill()}
 if(g>=9){
  // Five waterfront districts share a shoreline, each with its own skyline.
  if(g===11){
   for(let i=0;i<90;i++)disk(r()*800,r()*300,1.7,1.7,'#fff7ca')
   for(let j=0;j<3;j++)for(let x=0;x<800;x+=5){
    const y=146+25*j+Math.sin(x/96+j)*37
    box(x,y,5,25+r()*62,j===1?'#96fbe238':'#c7a3ff35')
   }
  }
  for(let i=-1;i<11;i++){
   const x=i*89,y=186+r()*105
   if(g===9||g===11){
    shape(soil,x-158,430,x,y,x+186,430)
    shape(sea,x, y,x+176,430,x+57,430)
    if(g===9)for(let a=0;a<4;a++){
     const X=x+a*24,Y=277+r()*75
     box(X-3,Y,6,100,'#614d43')
     shape(a%2?sea:'#396d59',X-40,386,X,Y-18,X+40,386)
    }
   }else if(g===10){
    box(x,y,76,440-y,sea);box(x+10,y-12,47,12,soil)
    for(let k=0;k<5;k++)box(x+8,y+13+19*k,60,6,k<p?'#ffd177':'#518199')
    if(i%3===0){box(x+3,y-68,7,80,soil);box(x-24,y-68,97,7,soil);box(x+62,y-66,3,34,soil)}
   }else if(g===12){
    box(x,y+51,85,188,'#e8c893')
    for(let k=0;k<4;k++)box(x+10+19*k,y+59,9,117,'#fff2c3')
    shape(sea,x-4,y+55,x+42,y+18,x+91,y+55)
    if(i%3===1){disk(x+43,y+20,38,44,'#3d9396');box(x+41,y-41,4,20,'#ffdc77')}
   }else{
    box(x,y+43,81,190,soil)
    shape(sea,x-2,y+48,x+39,y,x+84,y+48)
    for(let k=0;k<3;k++)box(x+12+k*21,y+64,11,25,k<p?'#ffdf89':sea)
    if(i%3===0){disk(x,y-62,25,31,'#fdac76');disk(x,y-62,11,31,'#ffebca');box(x-8,y-31,16,12,sea)}
   }
  }
  box(0,380,800,126,sea)
  for(let i=0;i<65;i++)box(r()*800,387+r()*103,10+r()*52,2,'#ffeec555')
  if(g===10||g===13)for(const x of [67,382,742]){
   shape('#25374a',x-42,420,x+52,420,x+31,432,x-26,432)
   if(g===13)shape('#ffefbd',x-36,416,x+7,360,x+7,416)
   else box(x-21,404,41,16,'#e0794c')
  }
 }
 if([0,1,2,4,7].includes(g)){
  for(let j=0;j<3;j++)for(let i=-1;i<8;i++){
   let x=i*148+j*53,y=205+j*72+r()*70,f=[sea,soil,land][j]
   c.globalAlpha=.48+j*.22
   if(g===7){
    shape(f,x-135,500,x-72,y+50,x-57,y,x+42,y,x+56,y+48,x+92,500)
    box(x-57,y,99,9,'#ffe6a4')
    box(x-69,y+45,118,6,'#893d4066')
   }else if(g===4||g===2){
    shape(f,x-210,500,x,y,x+210,500)
    shape('#21396440',x,y,x+210,500,x+15,500)
    if(g===4)shape('#f5fcff',x-47,y+(500-y)*.225,x,y,x+47,y+(500-y)*.225,x+11,y+29,x-12,y+44)
   }else disk(x,504,225,470-y,f)
  }
  c.globalAlpha=1
 }
 if(g===0||g===4)for(let i=0;i<26;i++){
  const x=r()*800,y=402+r()*47,h=40+r()*84
  box(x-4,y-h,8,h,'#593e41')
  for(let j=0;j<3;j++)shape(j===2?land:sea,x-28,y-15-j*21,x,y-h-j*14,x+28,y-15-j*21)
 }
 if(g===1||g===3){
  box(0,332,800,154,sea)
  for(let i=0;i<90;i++)box(r()*800,338+r()*115,r()*80+8,2,'#caffff65')
  for(const x of [60,300,720]){
   shape('#3c3b50',x-48,363,x+44,363,x+27,375,x-35,375)
   box(x,278,4,86,'#5d4453')
   if(g===1)shape('#fff1c5',x-4,283,x-4,355,x-44,355)
   else box(x-35,341,65,22,'#c76540')
  }
 }
 if(g===2)for(let j=0;j<4;j++){
  const x=105+j*200,y=113+r()*120
  disk(x,y,25,30,j%2?'#e76853':'#ffcb66');disk(x,y,11,30,'#fff1bd')
  shape('#703f49',x-12,y+28,x+12,y+28,x+7,y+41,x-7,y+41)
  for(let i=0;i<6;i++)box(x-130+r()*85,y+r()*42,42,2,'#fff7ef99')
 }
 if(g===5)for(const x of [104,245,676]){
  const y=150+r()*78
  for(let i=0;i<8;i++)disk(x+16+i*11,y-i*17,18+i*5,24,'#59384936')
  box(x,y,34,290,'#62373a')
  for(let i=0;i<3;i++)box(x,y+i*38,34,15,'#f09c5c')
  box(x-7,y,48,8,'#272f40')
 }
 if(g===6){
  box(0,0,800,500,'#241637bb')
  for(let i=0;i<24;i++){
   const x=i*37,h=r()*129+25
   shape('#191732',x-42,0,x+31,0,x+5,h)
   const y=260+r()*165
   shape(i%2?'#68cfca':land,x-48,470,x,y,x+25,y+40,x+38,470)
   shape('#48296085',x,y,x+25,y+40,x+38,470,x-14,470)
  }
 }
 if(g===7)for(let i=0;i<6;i++){
  let x=i*140
  shape('#243e63',x,368,x+101,368,x+126,419,x+25,419)
  for(let j=0;j<5;j++)shape('#88c6dd',x+j*24,368,x+2+j*24,368,x+27+j*24,419,x+25+j*24,419)
 }
 if(g===8||g===6){
  for(let i=0;i<120;i++)box(r()*800,r()*350,r()*4+1,3,'#fffabe99')
  if(g===8)for(let i=0;i<8;i++){
   const x=i*111,y=100+r()*150
   box(x,y,52,320,sea);box(x+25,y-50,2,52,'#fe8bd3')
   for(let j=0;j<10;j++)box(x+6,y+9+j*18,40,3,j%3<=p?'#84f8f5':'#bf84e2')
  }
 }
 c.restore()
}


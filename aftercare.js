// Every prop is rooted on the foreground strip below the shoreline (83%).
const districts=[
 ['trail bench','meadow grass','wildflowers','#518641','#ffc954'],
 ['rescue post','dune grass','beach daisies','#63865a','#fff1c8'],
 ['wind vane','prairie grass','poppies','#5b8752','#ef6d42'],
 ['rescue post','flood reeds','marsh flowers','#489665','#ffb5ce'],
 ['trail lantern','snow moss','snowdrops','#408579','#fffde1'],
 ['sorting bin','hardy grass','marigolds','#769442','#ffbb3e'],
 ['mine lamp','cave moss','glow caps','#6bd1bd','#9eeffd'],
 ['shade shelter','aloe','desert blooms','#338b75','#ff8e81'],
 ['park bench','street garden','festival lights','#43976c','#ffd574'],
 ['trail bench','woodland grass','asters','#478050','#ffbc8b'],
 ['sorting bin','sedge','iris','#679652','#9cb9ff'],
 ['trail lantern','moon grass','moonflowers','#69bd9c','#ffdf88'],
 ['direction sign','rye','poppies','#608049','#e9664c'],
 ['park bench','coastal grass','roses','#477956','#fff29c']
]
function aftercare(z,n){
 return ['Litter removed','New growth','Finishing touches'][n-6]
}
function plot(w,h,index){
 const col=index%4,row=Math.floor(index/4)%2
 return [w*(.445+col*.156),h*(row?.98:.907),Math.min(w/790,h/770)]
}
function taskPoint(w,h,n){
 const [x,y,s]=plot(w,h,0)
 return [x+(n===6?-15:26)*s,y-(n===6?11:n===7?16:30)*s]
}
function growth(c,w,h,z,n){

 const g=Math.floor(z/6),[,,,leaf,petal]=districts[g]
 const cycle=0
 const ink='#173743',paper='#ffedc6',teal='#38787a'
 const box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)}
 const dot=(x,y,r,f)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=f;c.fill()}
 const line=(x,y,X,Y,f,b)=>{c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=b;c.stroke()}
 function litter(x,scrap){
  c.save();c.translate(x,-6)
  box(-22,3,43,4,'#37212b42')
  c.rotate(-.38)
  if(scrap){
   box(-16,-11,22,15,ink);box(-13,-9,16,10,'#a5603e')
   dot(10,-4,10,ink);dot(10,-4,5,'#859497');dot(10,-4,3,ink)
  }else{
   box(-13,-16,12,19,ink);box(-12,-14,10,16,'#db5c3b');box(-12,-9,10,5,paper)
   c.rotate(1.05);box(-3,-16,23,11,teal);box(-8,-14,6,6,ink);box(6,-15,6,9,'#c5f1e4')
  }
  c.restore()
 }
 function fixture(index){
  const name=amenity(g,index)
  const accent=['#ec6241','#ffb446','#68c7c0','#e6a2db'][(index+Math.floor(cycle/8))%4]
  box(-43,-3,53,5,'#20304255')
  if(name.includes('sign')){
   box(-18,-45,6,45,ink);box(-38,-43,46,18,accent)
   line(-30,-34,0,-34,ink,3);line(0,-34,-6,-39,ink,3);line(0,-34,-6,-29,ink,3)
  }else if(name==='bird feeder'){
   box(-19,-39,7,39,ink);box(-32,-45,34,26,paper);box(-38,-53,46,9,accent);dot(-15,-33,7,ink)
  }else if(name==='footpath'||name==='stepping stones'){
   for(let j=0;j<3;j++){
    const y=j*12-32
    box(-38+j%2*10,y,37,11,ink);box(-37+j%2*10,y,35,8,j%2?paper:'#c79376')
   }
  }else if(name==='path lights'){
   for(let x of [-30,1]){box(x-5,-26,10,26,ink);dot(x,-25,14,'#ffe29666');dot(x,-25,7,'#ffe296')}
  }else if(name.includes('bench')){
   for(let x of [-34,1])box(x,-35,5,35,ink)
   box(-42,-36,54,13,'#934e32');box(-42,-34,54,5,'#ffc37a');box(-44,-18,57,7,'#ae5834')
  }else if(name==='rescue post'){
   box(-19,-50,8,50,ink);box(-32,-49,34,7,paper)
   dot(-15,-30,16,'#e4472c');dot(-15,-30,8,ink)
   for(let a of [-1,1]){box(-18,-33+12*a,6,6,paper);box(-18+12*a,-33,6,6,paper)}
  }else if(name==='wind vane'){
   box(-18,-49,6,49,ink);line(-15,-41,12,-30,accent,12);line(-5,-37,2,-34,paper,11);dot(-15,-51,5,paper)
  }else if(name.includes('bin')){
   box(-35,-35,39,35,ink);box(-32,-33,33,29,teal);box(-38,-42,45,9,accent);box(-27,-28,22,7,ink)
  }else if(name==='shade shelter'){
   box(-18,-36,5,36,ink);dot(-16,-34,22,accent);box(-40,-34,49,22,regionOf(z).land);box(-39,-37,46,5,paper);box(-18,-34,5,34,ink)
  }else{
   box(-19,-43,8,43,ink);box(-29,-52,28,28,ink);box(-24,-47,18,18,petal);dot(-15,-38,23,petal+'42')
  }
 }
 const unlocked=n>=8?Math.floor(districtProgress(z).mastered*3/8):0
 for(let i=0;i<4;i++){
  const current=i===cycle%8
  const progress=n<6?0:n===6?2:n===7?4:5
  const [x,y,s]=plot(w,h,i)
  c.save();c.translate(x,y);c.scale(s,s)
  if(progress>=2&&i<=unlocked)fixture(i)
  if(progress>=4||cycle>=8){
   for(let j=-(i%2);j<=1;j++){
    const X=26+j*13,Y=(j===0?-32:-22)+Math.sin(i*5+j)*6
    line(26+j*7,-1,X,Y,leaf,5)
    if(progress>=5||cycle>=8){
     if(g===8||[3,5,17,23,29,32,35,39].includes(z)){dot(X,Y,14,petal+'55');dot(X,Y,7,ink);dot(X,Y,5,'#fff5ac')}
     else if(g===6){dot(X,Y,9,petal);box(X-10,Y,20,5,leaf)}
     else {dot(X,Y,7,petal);dot(X,Y,3,'#f59048')}
    }
   }
  }
  if(progress===0&&i===0)litter(-15,false)
  if(progress<2&&i===0)litter(22,true)
  if(z===1&&n===8&&i===0){dot(35,-45,6,'#ffb33a');box(34,-51,3,12,ink);dot(32,-54,4,paper)}
  if(z===2&&n===8&&i===0){dot(24,-37,6,'#e75439');dot(25,-38,2,ink)}
  c.restore()
 }
}

function amenity(g,i){
 return [districts[g][0],g===1?'shade shelter':'direction sign',g===0?'bird feeder':'rest bench',g===1?'beach sign':'trail lantern'][i]
}

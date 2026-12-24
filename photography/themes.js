// 主题名 → 底色、辅助色、背景样式、可识别的中英文关键词
const themes = {
  alpine: ['#061da4','#115995','mist','山 山脉 山景 雪山 mountain mountains alps snow'],
  coast: ['#063d64','#137778','horizon','海 海岸 湖泊 湖 水 海边 lake sea ocean water beach'],
  dusk: ['#341663','#a12b59','glow','蓝调 黄昏 暮色 twilight bluehour'],
  sunset: ['#782237','#c3430c','glow','日出 日落 夕阳 朝霞 晚霞 sunrise dawn'],
  forest: ['#003e33','#326538','mist','草地 绿植 森林 树林 meadow woods trees'],
  desert: ['#913409','#6d2023','slope','沙漠 公路 岩石 redrock road canyon'],
  city: ['#232637','#484b60','slope','建筑 城市 街头 街拍 urban architecture street'],
  night: ['#090e27','#302360','mist','星空 夜景 夜晚 stars galaxy'],
  portrait: ['#6c153d','#a62556','glow','人像 人物 people'],
  mono: ['#202020','#202020','flat','黑白 极简 bw monochrome']
}
const words=new Map()
for(const [name,row] of Object.entries(themes))
  for(const key of [name,...row[3].split(' ')]) words.set(key,name)

function matchTheme({theme,tags=[]}){
  if(Object.hasOwn(themes,theme)) return theme
  for(const tag of [tags].flat().join(' ').toLowerCase().split(/[\s,，、;；#]+/)){
    if(words.has(tag)) return words.get(tag)
  }
}
// No tag match: sample local pixels only. Bias toward saturated midtones.
function sample(img){
  const c=document.createElement('canvas')
  c.width=c.height=24
  const g=c.getContext('2d')
  g.drawImage(img,0,0,24,24)
  const data=g.getImageData(0,0,24,24).data
  let x=0,y=0,total=0
  for(let i=0;i<data.length;i+=4){
    const [r,g,b,a]=data.subarray(i,i+4)
    if(a<128)continue
    x+=2*r-g-b;y+=Math.sqrt(3)*(g-b);total++
  }
  if(Math.hypot(x,y)<total*16||!total)return themes.mono
  const h=Math.round(Math.atan2(y,x)*180/Math.PI)
  return ['hsl('+h+' 68% 21%)','hsl('+(h+24)+' 65% 32%)','mist']
}
let ticket=0
async function paint(photo,img){
  const current=++ticket
  const name=matchTheme(photo)
  let colors=themes[name]
  if(!colors){
    try{await img.decode();colors=sample(img)}catch{colors=themes.mono}
  }
  if(ticket!==current)return
  const [base,accent,type]=colors
  const fills={
    mist:'radial-gradient(ellipse at 50% 68%,'+accent+',transparent 71%)',
    horizon:'linear-gradient(180deg,transparent 15%,'+accent+' 62%,transparent 100%)',
    glow:'radial-gradient(ellipse at 73% 80%,'+accent+',transparent 77%)',
    slope:'linear-gradient(125deg,'+accent+',transparent 65%)',
    flat:'none'
  }
  const layer=document.createElement('div')
  layer.className='wash'
  layer.style.background=fills[type]+' '+base
  document.body.style.setProperty('--bg',base)
  document.body.dataset.theme=name||'auto'
  const previous=document.querySelectorAll('.wash')
  document.body.prepend(layer)
  layer.style.zIndex=-1
  previous.forEach((el,i)=>{if(i>0)el.remove();else{el.style.zIndex=-2;setTimeout(()=>el.remove(),800)}})
  requestAnimationFrame(()=>layer.style.opacity=1)
}

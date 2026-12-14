const $ = selector => document.querySelector(selector)
const pages = [...document.querySelectorAll('section')]
const song = $('#song')
let page = 0

function show(index) {
  pages[page].hidden = true
  page = index
  pages[page].hidden = false
  $('#back').hidden = !page
  window.scrollTo(0,0)
  if (page === 4 && song.paused) toggleMusic()
  if (page === 8) celebrate()
}
function celebrate() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  for(let i=0;i<22;i++){
    const heart = document.createElement('span')
    heart.className = 'spark'
    heart.textContent = '♥'
    heart.setAttribute('aria-hidden','true')
    heart.style.left = Math.random()*95+'%'
    heart.style.top = 55+Math.random()*45+'%'
    heart.style.animationDelay = Math.random()*.45+'s'
    document.body.append(heart)
    setTimeout(()=>heart.remove(),2200)
  }
}
$('#back').onclick = ()=>show(page-1)
document.querySelectorAll('.next').forEach(button=>button.onclick=()=>show(page+1))
$('form').onsubmit = event=>{
  event.preventDefault()
  const input = $('input')
  const pin = input.value.replace(/[০-৯]/g,n=>'০১২৩৪৫৬৭৮৯'.indexOf(n))
  input.value = ''
  $('[role=alert]').textContent = pin==='1234' ? '' : 'আরেকবার চেষ্টা করো, ১ ২ ৩ ৪'
  if(pin==='1234') show(1)
  else input.focus()
}
for(const selector of ['.gift','.mail']){
  const button = $(selector)
  button.onclick = ()=>{
    button.hidden = button.nextElementSibling.hidden = true
    button.parentElement.querySelectorAll('div[hidden],article[hidden],.next[hidden]').forEach(el=>el.hidden=false)
    celebrate()
  }
}
document.querySelectorAll('.notes button').forEach(button=>{
  button.onclick=()=>{
    button.disabled=true
    if(!$('.notes button:enabled')){
      $('.notes + button').hidden=false
      celebrate()
    }
  }
})
$('#wish').onclick=()=>{
  $('#wish i').hidden=true
  $('#wish').disabled=true
  $('#wish + p').textContent='আমার ইচ্ছে একটাই, তোমার সঙ্গে আরও হাজারটা এমন দিন।'
  $('#wish ~ button').hidden=false
  celebrate()
}
async function toggleMusic(){
  if(!song.paused) return song.pause()
  try{await song.play()}catch{
    $('#status').textContent='গান চালাতে রেকর্ডে চাপ দাও।'
  }
}
function musicState(){
  $('#sound').textContent=song.paused?'♫　গান চালাও':'Ⅱ　গান থামাও'
  $('#record').classList.toggle('playing',!song.paused)
  $('#status').textContent=song.paused?'রেকর্ডে চাপ দিলে গান বাজবে।':'ছবি দেখার সময়ও গানটা বাজবে।'
}
song.onplaying=song.onpause=musicState
$('#sound').onclick=$('#record').onclick=toggleMusic
musicState()

const photoCount = 12
let current=0
function slide(delta){
  current=(current+delta+photoCount)%photoCount
  $('#photo').src='images/'+String(current+1).padStart(2,'0')+'.jpg'
  $('.album figcaption').textContent=['Us, just us','My favorite person','With you','A moment to keep','My happy place','Better together','My love','You & me','My whole world','Close to you','My forever','To many more…'][current] || 'With you'
  $('output').textContent=(current+1)+' / '+photoCount
}
slide(0)
$('.controls button').onclick=()=>slide(-1)
$('.controls button:last-child').onclick=()=>slide(1)
let start
$('#photo').ontouchstart=e=>start=e.touches[0].clientX
$('#photo').ontouchend=e=>{
  const dx=e.changedTouches[0].clientX-start
  if(Math.abs(dx)>40) slide(dx<0?1:-1)
}

const canvas=$('canvas')
function reveal(){
  canvas.hidden=$('#reveal').hidden=true
  $('#reveal + button').hidden=false
  pages[7].querySelector('h2').textContent='আমার সবচেয়ে প্রিয় ঠিকানা'
  celebrate()
}
$('#reveal').onclick=reveal
const ctx=canvas.getContext('2d')
if(ctx){
  const gold=ctx.createLinearGradient(0,0,300,320)
  ;['#c38c49','#ffedbc','#d79c54','#ffe6a8'].forEach((color,i)=>gold.addColorStop(i/3,color))
  ctx.fillStyle=gold
  ctx.fillRect(0,0,300,320)
  ctx.fillStyle='#873938'
  ctx.font='64px Georgia'
  ctx.fillText('♡',120,180)
  ctx.globalCompositeOperation='destination-out'
  const rubbed=new Set()
  function scratch(event){
    const box=canvas.getBoundingClientRect()
    const x=(event.clientX-box.left)*300/box.width
    const y=(event.clientY-box.top)*320/box.height
    ctx.beginPath()
    ctx.arc(x,y,32,0,Math.PI*2)
    ctx.fill()
    rubbed.add(Math.floor(x/30)+10*Math.floor(y/32))
    if(rubbed.size>=24) reveal()
  }
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);scratch(e)}
  canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))scratch(e)}
}

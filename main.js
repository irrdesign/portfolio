const $=s=>document.querySelector(s)
const feature=$('#feature')
const card=feature.closest('aside')
const featured=projects.slice(0,4)
const covers=featured.map(([,slug],index)=>{
 const image=index===0?feature.querySelector('img'):new Image()
 if(index){
   image.alt=''
   image.src='work/'+slug+'-1.webp'
   feature.prepend(image)
 }
 return image
})
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
let current=0
let timer
function scheduleSlide(){
 clearTimeout(timer)
 if(reducedMotion.matches || document.hidden || card.querySelector(':focus-visible') ||
    (matchMedia('(hover: hover)').matches && card.matches(':hover'))) return
 timer=setTimeout(nextSlide,5000)
}
function nextSlide(){
 const next=(current+1)%featured.length
 if(covers[next].naturalWidth){
   const [name,slug]=featured[next]
   covers[current].classList.remove('active')
   covers[next].classList.add('active')
   feature.href='work/'+slug+'.html'
   feature.querySelector('span').textContent=name
   current=next
 }
 scheduleSlide()
}
$('#next').onclick=nextSlide
for(const event of ['mouseenter','mouseleave','focusin','focusout']){
 card.addEventListener(event,()=>queueMicrotask(scheduleSlide))
}
document.addEventListener('visibilitychange',scheduleSlide)
reducedMotion.addEventListener('change',scheduleSlide)
scheduleSlide()
projects.forEach(([name,slug,tag,color],i)=>{
 const tile=document.createElement('a')
 tile.id='project-'+slug
 tile.href='work/'+slug+'.html'
 tile.style.setProperty('--wash','#'+color)
 tile.innerHTML='<span>'+name+'<small>'+tag+' ↗</small></span><div><img loading="lazy" src="work/'+slug+'-1.webp" alt=""></div>'
 $('#gallery').append(tile)
})
const toggle=$('#all')
function expand(open){
 $('#gallery').classList.toggle('expanded',open)
 toggle.textContent=open?'Свернуть':'Все проекты ('+projects.length+')'
 toggle.setAttribute('aria-expanded',open)
}
function restoreProject(){
 const tile=document.getElementById(location.hash.slice(1))
 const project=tile?.parentElement===$('#gallery')?tile:null
 expand(location.hash==='#archive' || Boolean(project))
 if(project){
   document.fonts.ready.then(()=>{
     if(location.hash!=='#'+project.id)return
     project.focus({preventScroll:true})
     project.scrollIntoView({block:'center',behavior:'instant'})
   })
 }else if(location.hash==='#archive'){
   $('#work').scrollIntoView({behavior:'instant'})
 }
}
restoreProject()
window.addEventListener('hashchange',restoreProject)
toggle.onclick=()=>{
 const open=toggle.getAttribute('aria-expanded')!=='true'
 expand(open)
 history.replaceState(null,'',open?'#archive':'#work')
}
function fit(){
 const t=$('.type')
 t.style.transform='scale('+$('.hero').clientWidth*.91/t.offsetWidth+','+$('.hero').clientHeight*(innerWidth<730?.26:.55)/t.offsetHeight+')'
}
fit();window.addEventListener('resize',fit)
const title=$('.type')
title.replaceChildren(...Array.from(title.textContent,(char,i)=>{
 const letter=document.createElement('span')
 letter.style.setProperty('--i',i)
 letter.textContent=char
 return letter
}))
fit()
if('IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>{
   entries.forEach(({target,isIntersecting})=>{
     if(!isIntersecting)return
     target.classList.add('visible')
     reveal.unobserve(target)
   })
 },{threshold:.04})
 document.querySelectorAll('#about h2,#about p,article,.heading,#gallery a,footer h2').forEach(el=>reveal.observe(el))
}

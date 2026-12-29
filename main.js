const $=s=>document.querySelector(s)
let current=0
function show(){
 const [name,slug]=projects[current]
 $('#feature').href='work/'+slug+'.html'
 $('#feature img').src='work/'+slug+'-1.webp'
 $('#feature span').textContent=name
}
$('#next').onclick=()=>{current=(current+1)%4;show()}
show()
projects.forEach(([name,slug,tag,color],i)=>{
 const tile=document.createElement('a')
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
expand(location.hash==='#archive')
toggle.onclick=()=>{
 const open=toggle.getAttribute('aria-expanded')!=='true'
 expand(open)
 history.replaceState(null,'',open?'#archive':'#work')
}
if(location.hash==='#archive')$('#work').scrollIntoView({behavior:'instant'})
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
const featureImage=$('#feature img')
featureImage.addEventListener('load',()=>featureImage.classList.add('change'))
featureImage.addEventListener('animationend',()=>featureImage.classList.remove('change'))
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

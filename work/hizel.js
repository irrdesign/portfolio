const el=s=>document.querySelector(s)
el('.zoom').onclick=()=>el('dialog').showModal()
el('dialog').onclick=()=>el('dialog').close()
let step=0
const answers=[]
const questions=[
 ['Сколько весит собака?','До 15 кг','15–45 кг','Больше 45 кг'],
 ['Сколько ей лет?','До года','От года до семи лет','Старше семи лет'],
 ['Насколько она активна?','В основном дома','Гуляет дважды в день','Активно тренируется'],
 ['Есть ли особенности здоровья?','Нет особенностей','Чувствительное пищеварение','Склонность к аллергии','Другое']
]
const forward=el('#forward'),back=el('#back'),options=el('#options')
function render(){
 const done=step===4
 el('progress').value=Math.min(step+1,4)
 el('h3').textContent=done?'Ответы собраны':'0'+(step+1)+' / '+questions[step][0]
 options.replaceChildren()
 back.disabled=!step
 forward.disabled=!done&&!answers[step]
 forward.textContent=done?'Начать заново ↻':step===3?'Посмотреть ответы →':'Далее →'
 if(done){
  options.textContent=answers.join(' · ')+'. Это демонстрация интерфейса. Ответы никуда не отправляются.'
  return
 }
 questions[step].slice(1).forEach(choice=>{
  const b=document.createElement('button')
  b.textContent=choice
  b.setAttribute('aria-pressed',choice===answers[step])
  b.onclick=()=>{
   answers[step]=choice
   for(const option of options.children)option.setAttribute('aria-pressed',option===b)
   forward.disabled=false
  }
  options.append(b)
 })
}
function update(){render();el('h3').focus({preventScroll:true})}
forward.onclick=()=>{if(step===4){step=0;answers.length=0}else step++;update()}
back.onclick=()=>{step--;update()}
render()

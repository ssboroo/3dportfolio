let en=0
try{en=Number(localStorage.getItem('rainy.language')==='en')}catch{}
const tr=(mn,english)=>en?english:mn
function languageLabels(){
 document.documentElement.lang=en?'en':'mn'
 document.title=tr('RAINY — 24 бүтээл','RAINY — 24 projects')
 for(const id of ['introLang','lang','dialogLang']){
  const b=document.querySelector('#'+id)
  b.textContent=tr('EN','MN')
  b.ariaLabel=tr('English','Монгол')
  b.title=b.ariaLabel
 }
 document.querySelector('#audio').textContent=document.querySelector('#movie').muted?tr('Дуу нээх','Unmute'):tr('Дуу хаах','Mute')
 document.querySelector('#skip').textContent=tr('Алгасах','Skip')
 document.querySelector('progress').ariaLabel=tr('Ачаалж байна','Loading')
 document.querySelector('#close').ariaLabel=tr('Хаах','Close')
 document.querySelector('#prev').ariaLabel=tr('Өмнөх','Previous')
 document.querySelector('#next').ariaLabel=tr('Дараах','Next')
 document.querySelector('dialog').ariaLabel=tr('Бүтээлүүд','Projects')
}
function toggleLanguage(){
 en=1-en
 try{localStorage.setItem('rainy.language',en?'en':'mn')}catch{}
 languageLabels()
 if(typeof refreshLanguage==='function')refreshLanguage()
}
for(const id of ['introLang','lang','dialogLang'])document.querySelector('#'+id).onclick=toggleLanguage
languageLabels()

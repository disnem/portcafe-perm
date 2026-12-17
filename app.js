'use strict';
const q=(sel,root=document)=>root.querySelector(sel);
const all=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
const menu=q('.toggle'), bar=q('.bar');
function toggleMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');
  bar.classList.toggle('open',open);
}
menu.addEventListener('click',()=>toggleMenu(!bar.classList.contains('open')));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){toggleMenu(false);menu.focus()}});
bar.addEventListener('focusout',e=>{if(e.relatedTarget&&!bar.contains(e.relatedTarget))toggleMenu(false)});
const viewer=q('#viewer'), pics=all('.pic'), big=q('#large');
let index=0;
function showPhoto(i) {
 index=(i+pics.length)%pics.length;
 const img=q('img',pics[index]);
 big.src=img.src; big.alt=img.alt;
 q('#counter').textContent=(index+1)+' / '+pics.length;
}
pics.forEach((p,i)=>p.addEventListener('click',()=>{showPhoto(i);viewer.showModal();document.body.classList.add('locked')}));
q('#prev').onclick=()=>showPhoto(index-1);
q('#next').onclick=()=>showPhoto(index+1);
q('.close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
viewer.addEventListener('close',()=>document.body.classList.remove('locked'));
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowRight')showPhoto(index+1);if(e.key==='ArrowLeft')showPhoto(index-1)});
let downX;
big.addEventListener('touchstart',e=>downX=e.touches[0].clientX,{passive:true});
big.addEventListener('touchend',e=>{const delta=downX-e.changedTouches[0].clientX;if(Math.abs(delta)>50)showPhoto(index+Math.sign(delta))});
function chat(message){
 const url=document.body.dataset.wa+'?text='+encodeURIComponent('Здравствуйте! '+message);
 window.open(url,'_blank','noopener,noreferrer');
}
function money(n){return new Intl.NumberFormat('ru-RU').format(n)+' ₽'}

const guest=q('#guests'),date=q('#date'),slides=all('.slides button');
slides.forEach(b=>b.onclick=()=>{
 slides.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 const img=q('.land img');img.src=q('img',b).src;img.alt=b.dataset.caption;
 q('#scene').textContent=b.dataset.caption;
});
const now=new Date();
date.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
function update(){
 q('#qty').textContent=guest.value;
 q('#total').textContent='от '+money(guest.value*2500);
}
guest.oninput=update;update();
q('#budget').onsubmit=e=>{
 e.preventDefault();
 const day=date.value?' на '+date.value.split('-').reverse().join('.'):'';
 chat('Планируем банкет в Portcafe'+day+'. Число гостей — '+guest.value+'. Подскажите, пожалуйста, свободные даты и варианты меню.');
};

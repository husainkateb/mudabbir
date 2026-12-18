const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const modal=$('dialog'),form=$('#values');
let en=false;
let timer;
const title=document.title;
const labels=all('[data-en]').map(node=>[node,node.textContent]);
function language(){
 const offset=Math.abs(rail.scrollLeft);
 en=location.hash==='#en'||new URLSearchParams(location.search).get('lang')==='en';
 document.documentElement.lang=en?'en':'ar';
 document.documentElement.dir=en?'ltr':'rtl';
 document.title=en?'Mudabbir | How much can you spend until payday?':title;
 labels.forEach(([n,ar])=>n.textContent=en?n.dataset.en:ar);
 all('[data-alt]').forEach(home=>{
 home.dataset.ar??=home.alt;
 home.alt=en?home.dataset.alt:home.dataset.ar;
 });
 $('#dismiss').ariaLabel=en?'Close':'إغلاق';
 $('#previous').ariaLabel=en?'Previous':'السابق';
 $('#next').ariaLabel=en?'Next':'التالي';
 $('#previous').textContent=en?'←':'→';
 $('#next').textContent=en?'→':'←';
 $('#close').ariaLabel=en?'Close':'إغلاق';
 all('a[href^="support/"],a[href^="privacy/"]').forEach(a=>a.hash=en?'en':'ar');
 rail.scrollTo({left:en?offset:-offset,behavior:'instant'});
 resetCoffee();position();
}
$('#lang').onclick=()=>{history.replaceState(null,'',location.pathname+(en?'':'?lang=en'));language()};
const num=s=>Number(s.trim().replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/[٬,]/g,'').replace('٫','.'));
function calculate(){
 const inputs=all('#values input'),v=inputs.map(i=>num(i.value)),out=$('output');
 const [salary,spent,bills,saved,days]=v;
 if(inputs.some((i,k)=>!i.value.trim()||!Number.isFinite(v[k])||v[k]<0||v[k]>1e9)||!Number.isInteger(days)||days<1){
 out.textContent=en?'Use positive whole days and amounts of zero or more.':'أدخل عدد أيام صحيح أكبر من صفر ومبالغ غير سالبة.';return;
 }
 const left=Math.round((salary-spent-bills-saved)*100)/100;
 const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2});
 const total=fmt(Math.abs(left)),day=fmt(Math.floor(Math.round(Math.max(0,left)*100)/days)/100);
 out.textContent=left<0?(en?'Shortfall of SAR '+total:'العجز '+total+' ريال'):(en?'SAR '+total+' left':'المتاح '+total+' ريال');
 const b=document.createElement('strong');
 b.textContent=en?'SAR '+day+' per day':day+' ريال باليوم';out.append(b);
}
form.oninput=calculate;
form.onsubmit=e=>e.preventDefault();
all('.try').forEach(b=>b.onclick=()=>{calculate();modal.showModal()});
modal.onclose=()=>{form.reset();$('output').textContent=''};


function notice(title,body){
 $('#noticeTitle').textContent=title;
 $('#receipt').textContent=body;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
 $('.notice').animate([{transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:350});
}
function resetCoffee(){
 clearTimeout(timer);
 $('#coffee').disabled=false;
 $('#coffee').textContent=en?'Simulate a SAR 22 coffee':'جرّب شراء قهوة بـ 22 ريال';
 notice(en?'Before coffee':'قبل القهوة',en?'SAR 2,886 available':'المتاح 2,886 ريال');
}
$('#coffee').onclick=()=>{
 const btn=$('#coffee');
 btn.disabled=true;
 btn.textContent=en?'Simulating purchase…':'جاري عرض المثال…';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(innerWidth<800) $('.photo').scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'});
 notice(en?'Payment complete':'تم الدفع',en?'Coffee · SAR 22':'قهوة بـ 22 ريال');
 timer=setTimeout(()=>{
 notice(en?'Bank SMS':'رسالة من البنك',en?'Card purchase · SAR 22 at the café':'شراء بالبطاقة بمبلغ 22 ريال من المقهى');
 timer=setTimeout(()=>{
 notice(en?'Mudabbir · Coffee logged':'مدبّر · تسجّلت القهوة',en?'SAR 2,886 − 22 = 2,864 left':'المتاح نزل من 2,886 إلى 2,864 ريال');
 btn.textContent=en?'Replay example':'أعد المثال';btn.disabled=false;
 },1800);
 },1400);
};
function position(){
 const rail=$('.rail'),unit=$('article').offsetWidth+24;
 const n=1+Math.round(Math.abs(rail.scrollLeft)/unit);
 const end=Math.min(12,n+Math.round(rail.clientWidth/unit)-1);
 $('#count').textContent=(end>n?n+'–'+end:n)+' / 12';
 $('#previous').disabled=Math.abs(rail.scrollLeft)<2;
 $('#next').disabled=rail.clientWidth+Math.abs(rail.scrollLeft)>=rail.scrollWidth-2;
}
const rail=$('.rail');
language();
rail.onscroll=position;
window.addEventListener('resize',position);
for(const [selector,dir] of [['#previous',-1],['#next',1]]){
 $(selector).onclick=()=>rail.scrollBy({left:(en?1:-1)*dir*($('article').offsetWidth+24)});
}
all('.shot').forEach(button=>button.onclick=()=>{
 const img=button.querySelector('img'),zoom=$('.zoom img');
 zoom.src=img.src;zoom.alt=img.alt;$('.zoom').showModal();
});
$('.zoom').onclick=e=>{if(e.target===$('.zoom'))$('.zoom').close()};
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('shown');observer.unobserve(e.target)}
}),{threshold:.15});
all('.reveal').forEach(el=>observer.observe(el));

window.addEventListener("load", position);

const dock=$('#dock'),links=all('#dock a'),destinations=links.map(a=>$(a.hash));
let current=-1;
function updateDock(){
 const visible=scrollY>Math.min(165,innerHeight*.19);
 if(visible!==dock.classList.contains('up')){
  dock.classList.toggle('up',visible);
  dock.inert=!visible;
 }
 const index=destinations.reduce((active,section,i)=>section.getBoundingClientRect().top<=innerHeight*.38?i:active,0);
 if(index===current)return;
 current=index;
 links.forEach((a,i)=>{
  if(i===index)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
 });
 dock.style.setProperty('--active',(en?index:links.length-index-1)*100+'%');
 dock.setAttribute('aria-label',en?'Page sections':'أقسام الصفحة');
}
for(const event of ['scroll','resize','pageshow','hashchange'])window.addEventListener(event,updateDock,{passive:true});
$('#lang').addEventListener('click',()=>{current=-1;updateDock()});
updateDock();
all('#math .split>div:first-child,#coffeeStory>div:last-child,#features .wrap>h2,article,#trust details,.end h2').forEach(el=>{
 el.classList.add('enter');observer.observe(el);
});

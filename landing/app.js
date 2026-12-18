const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const modal=$('dialog'),form=$('#values'),screenImage=$('#screen');
let en=false;
let timer;
const title=document.title;
const labels=all('[data-en]').map(node=>[node,node.textContent]);
function select(btn){
 all('#choices button').forEach(b=>b.setAttribute('aria-expanded',String(b===btn)));
 clearTimeout(timer);
 $('#purchase').hidden=btn.dataset.image!=='02';
 $('#receipt').textContent='';
 $('#coffee').disabled=false;
 screenImage.src='landing/'+btn.dataset.image+'.jpg';
 screenImage.alt=btn.firstElementChild.textContent;
}
all('#choices button').forEach(b=>b.onclick=()=>select(b));
function language(){
 en=location.hash==='#en'||new URLSearchParams(location.search).get('lang')==='en';
 document.documentElement.lang=en?'en':'ar';
 document.documentElement.dir=en?'ltr':'rtl';
 document.title=en?'Mudabbir | How much can you spend until payday?':title;
 labels.forEach(([n,ar])=>n.textContent=en?n.dataset.en:ar);
 const home=$('[data-alt]');
 home.dataset.ar??=home.alt;
 home.alt=en?home.dataset.alt:home.dataset.ar;
 $('#close').ariaLabel=en?'Close':'إغلاق';
 all('a[href^="support/"],a[href^="privacy/"]').forEach(a=>a.hash=en?'en':'ar');
 select($('#choices [aria-expanded=true]'));
}
$('#lang').onclick=()=>{history.replaceState(null,'',location.pathname+(en?'':'?lang=en'));language()};
language();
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


$('#coffee').onclick=()=>{
 const receipt=$('#receipt'),btn=$('#coffee');
 btn.disabled=true;
 receipt.textContent=en?'Example bank SMS · Coffee purchase, SAR 22':'مثال لرسالة البنك · عملية شراء قهوة بـ 22 ريال';
 timer=setTimeout(()=>{
 receipt.textContent=en?'Logged via Shortcuts · SAR 2,886 − 22 = 2,864 left':'تسجّلت عبر الاختصارات · المتاح نزل من 2,886 إلى 2,864 ريال';
 btn.disabled=false;
 },1700);
};

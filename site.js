{
/* ========= بيانات المتجر: عدّل الأسعار والأصناف من هنا ========= */
const SHOP={phone:'201507733744',shipping:170,cleaning:20,step:0.5};
// كل صنف: [الاسم, [[المقاس, السعر, ملاحظة], ...], ينفع يتنضف؟]
const MENU=[
 {id:'fish',name:'أسماك',pics:[['img/mullet.webp','بربوني في علبة تغليف'],['img/grouper.webp','سمكة حمرا كبيرة في صندوق']],items:[
  ['بلطي',[['',120]],1],
  ['بوري بحر',[['وسط',250,'الكيلو ٣ حبات'],['كبير',320,'الكيلو حبتين'],['جامبو',380,'الكيلو حبة واحدة']],1],
  ['دنيس',[['وسط',450,'الكيلو ٥ حبات'],['كبير',550,'الكيلو ٤ حبات'],['جامبو',650,'الكيلو ٣ حبات'],['سوبر جامبو',750,'الكيلو حبتين']],1],
  ['قاروص',[['وسط',600,'٥٠٠ جرام'],['كبير',650,'١٠٠٠ جرام'],['جامبو',750,'١٥٠٠ جرام']],1],
  ['بربوني',[['عنبر',650],['فراولة',1200]],1],
  ['موسى',[['وسط',800,'الكيلو ٧ حبات'],['كبير',1300,'الكيلو ٥ حبات'],['جامبو',1700,'الكيلو ٣ إلى ٤ حبات']],1],
  ['سهلية',[['وسط',600,'الكيلو ١٥ حبة'],['كبير',700,'الكيلو ١٢ حبة'],['جامبو',800,'الكيلو ١٠ حبات']],1],
  ['طوبار مبطرخ',[['وسط',350,'الكيلو ٣ حبات'],['كبير',420,'الكيلو حبتين'],['جامبو',480,'٧٥٠ جرام']],1],
  ['سالمون',[['جزل',900],['جنب كامل',1150],['فيليه',1200]],0],
  ['مكرونة',[['كبير',280]],1],
  ['لوت',[['',400]],1],
  ['حنشان',[['',650]],1],
  ['مرجان',[['',1000]],1],
  ['وقار',[['',1400]],1]]},
 {id:'shrimp',name:'جمبري',pics:[['img/shrimp.webp','جمبري أحمر في أطباق'],['img/tiger.webp','جمبري كبير في الإيد فوق الثلج']],items:[
  ['جمبري سويسي',[['صغير',750,'٤٠ إلى ٥٠ حبة'],['وسط',850,'٣٠ إلى ٤٠ حبة'],['كبير',1150,'٢٠ إلى ٣٠ حبة'],['جامبو',1500,'١٦ إلى ٢٠ حبة'],['سوبر جامبو',2100,'١٢ إلى ١٣ حبة']],1],
  ['جمبري قزاز',[['صغير',800,'٤٠ إلى ٥٠ حبة'],['وسط',1100,'٣٠ إلى ٤٠ حبة'],['كبير',1600,'٢٠ إلى ٣٠ حبة'],['جامبو',2100,'١٦ إلى ٢٠ حبة'],['سوبر جامبو',2500,'١٢ إلى ١٥ حبة']],1],
  ['جمبري قزاز وسويسي',[['سوبر جامبو',3000,'٨ إلى ١٠ حبات']],1],
  ['جمبري لحم',[['صغير',950],['وسط',1150],['كبير',1500]],0]]},
 {id:'fillet',name:'فيليه ومكس',pics:[['img/mix.webp','علبة مكس سي فود بالليمون والروزماري'],['img/fillet.webp','فيليه متغلف بالليمون']],items:[
  ['مكس سي فود بلدي',[['',700]],0],
  ['فيليه قشر بياض',[['',700]],0],
  ['فيليه لوت',[['',700]],0],
  ['فيليه هامور',[['',1000]],0],
  ['فيليه وقار',[['',1500]],0],
  ['فيليه ناجل',[['',1500]],0]]},
 {id:'shell',name:'صدفيات ورخويات',pics:[['img/roe.webp','بطارخ بلدي في أطباق'],['img/ice.webp','سبيط وبربوني وجمبري على الثلج']],items:[
  ['كابوريا نتي',[['وسط',350],['كبيرة',450],['جامبو',550]],1],
  ['كابوريا دكر',[['كبيرة',350]],1],
  ['استاكوزا بلدي حمرا',[['',2500]],1],
  ['بلح بحر',[['صدفة كاملة',500],['نص صدفة',600]],0],
  ['كاليماري بلدي متنضف',[['',580]],0],
  ['سبيط بلدي تنضيف سوبر',[['',600]],0],
  ['أخطبوط',[['بيبي',400],['بلدي وسط',500],['بلدي كبير',650]],1],
  ['بيض سبيط',[['',1000]],0],
  ['بطارخ بلدي',[['وسط',1400],['كبيرة',1900]],0]]}
];
/* ================================================================ */
const $=i=>document.getElementById(i),n=x=>x.toLocaleString('ar-EG'),egp=x=>n(Math.round(x))+' جنيه',kg=x=>x===0.5?'نص كيلو':x===1?'١ كيلو':n(x)+' كيلو';
const norm=s=>s.replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u0652]/g,'').trim();
const P={};MENU.forEach(c=>c.items.forEach(([name,v,clean])=>v.forEach(([s,price,note])=>{const id=name+(s?' '+s:'');P[id]={id,price,note,clean}})));
let cart={};try{const o=JSON.parse(localStorage.getItem('auctioned-cart')||'{}');for(const k in o)if(P[k]&&o[k].q>0)cart[k]={q:+o[k].q,c:!!o[k].c}}catch(e){}

$('cats').innerHTML=MENU.map(c=>`<a href="#${c.id}">${c.name}</a>`).join('');
const SEL={},ITEMS={};MENU.forEach(c=>c.items.forEach(([name,v])=>{ITEMS[name]=v;const k=v.findIndex(([s])=>cart[name+(s?' '+s:'')]);SEL[name]=k<0?0:k}));
const idOf=(name,i)=>{const s=ITEMS[name][i][0];return name+(s?' '+s:'')};
$('list').innerHTML=MENU.map(c=>`<section class="cat" id="${c.id}"><div class="side"><h2>${c.name}</h2><p>${n(c.items.length)} ${c.items.length<11?'أصناف':'صنف'}</p><div class="pics">${c.pics.map(p=>`<img src="${p[0]}" alt="${p[1]}" loading="lazy">`).join('')}</div></div><div class="grid">${c.items.map(([name,v])=>{const one=v.length===1;return `<article class="item" data-name="${name}" data-k="${norm(name)}"><h3>${one?idOf(name,0):name}</h3>${one?'':`<div class="sizes" role="group" aria-label="مقاسات ${name}">${v.map(([s],i)=>`<button data-s="${i}">${s}</button>`).join('')}</div>`}<div class="foot"></div></article>`}).join('')}</div></section>`).join('');

const stepper=(id,q)=>`<div class="step"><button data-d="1" data-i="${id}" aria-label="زوّد ${id}">+</button><span aria-live="polite">${kg(q)}</span><button data-d="-1" data-i="${id}" aria-label="قلّل ${id}">−</button></div>`;
const calc=()=>{let a=0,c=0;for(const k in cart){a+=P[k].price*cart[k].q;if(cart[k].c)c+=SHOP.cleaning*cart[k].q}return{a,c,all:a+c+SHOP.shipping}};
function link(){const t=calc(),L=['السلام عليكم، عايز أطلب من الموقع:',''];
 for(const k in cart)L.push(`- ${k}: ${kg(cart[k].q)}${cart[k].c?' (مع التنظيف)':''} = ${egp(P[k].price*cart[k].q)}`);
 L.push('');if(t.c)L.push('التنظيف: '+egp(t.c));L.push('الشحن: '+egp(SHOP.shipping),'الإجمالي التقريبي: '+egp(t.all));
 const v=i=>$(i).value.trim();if(v('name')||v('addr')||v('note'))L.push('');if(v('name'))L.push('الاسم: '+v('name'));if(v('addr'))L.push('العنوان: '+v('addr'));if(v('note'))L.push('ملاحظات: '+v('note'));
 $('send').href='https://wa.me/'+SHOP.phone+'?text='+encodeURIComponent(L.join('\n'))}
function draw(){const ks=Object.keys(cart),t=calc();
 document.querySelectorAll('.item').forEach(el=>{const nm=el.dataset.name,i=SEL[nm],id=idOf(nm,i),[,price,note]=ITEMS[nm][i],c=cart[id];let any=false;
  el.querySelectorAll('.sizes button').forEach((b,j)=>{const has=!!cart[idOf(nm,j)];b.setAttribute('aria-pressed',j===i);b.classList.toggle('has',has)});
  ITEMS[nm].forEach((_,j)=>{if(cart[idOf(nm,j)])any=true});el.classList.toggle('in',any);
  el.querySelector('.foot').innerHTML=`<div><span class="p">${n(price)} <small>جنيه</small></span><span class="n">${note||''}</span></div>${c?stepper(id,c.q):`<button class="add" data-add="${id}" aria-label="ضيف ${id} للطلب">ضيف</button>`}`});
 $('go').hidden=!ks.length;$('cnt').textContent=ks.length===1?'راجع طلبك، صنف واحد':ks.length===2?'راجع طلبك، صنفين':`راجع طلبك، ${n(ks.length)} ${ks.length<11?'أصناف':'صنف'}`;$('sum').textContent=egp(t.a+t.c);
 $('lines').innerHTML=ks.map(k=>`<div class="ln"><b>${k}</b><span class="sum">${egp(P[k].price*cart[k].q)}</span>${P[k].clean?`<label><input type="checkbox" data-c="${k}" ${cart[k].c?'checked':''}>تنظيف (+${egp(SHOP.cleaning*cart[k].q)})</label>`:'<span></span>'}${stepper(k,cart[k].q)}</div>`).join('');
 $('t1').textContent=egp(t.a);$('t2').textContent=egp(t.c);$('tc').hidden=!t.c;$('t3').textContent=egp(SHOP.shipping);$('t4').textContent=egp(t.all);link();
 try{localStorage.setItem('auctioned-cart',JSON.stringify(cart))}catch(e){}
 if(!ks.length&&$('dlg').open)$('dlg').close()}
const refocus=(box,d,k)=>{const q=[...box.querySelectorAll('[data-d],[data-add]')];(q.find(b=>b.dataset.i===k&&b.dataset.d===d)||q.find(b=>b.dataset.add===k))?.focus({preventScroll:true})};
document.addEventListener('click',e=>{const s=e.target.closest('[data-d]'),a=e.target.closest('[data-add]'),z=e.target.closest('.sizes button');
 if(s){const k=s.dataset.i,d=s.dataset.d,box=s.closest('dialog,.item');cart[k].q+=d*SHOP.step;if(cart[k].q<=0)delete cart[k];draw();refocus(box,d,k)}
 else if(a){const k=a.dataset.add,box=a.closest('.item');cart[k]={q:1,c:false};draw();refocus(box,'1',k)}
 else if(z){SEL[z.closest('.item').dataset.name]=+z.dataset.s;draw()}});
$('lines').addEventListener('change',e=>{const k=e.target.dataset.c;if(k){cart[k].c=e.target.checked;draw()}});
['name','addr','note'].forEach(i=>$(i).addEventListener('input',link));
$('open').onclick=()=>$('dlg').showModal();$('close').onclick=()=>$('dlg').close();$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('q').addEventListener('input',()=>{const q=norm($('q').value);let any=0;document.querySelectorAll('.cat').forEach(c=>{let m=0;c.querySelectorAll('.item').forEach(r=>{const ok=!q||r.dataset.k.includes(q);r.hidden=!ok;m+=ok});c.hidden=!m;any+=m});$('none').hidden=!!any;if(q&&$('menu').getBoundingClientRect().top<0)$('menu').scrollIntoView({behavior:'instant'})});
const secs=[...document.querySelectorAll('.cat')];let cur;
const mark=()=>{const t=secs.filter(c=>!c.hidden&&c.getBoundingClientRect().top<innerHeight*.35).pop()||secs[0];if(t===cur)return;cur=t;
 document.querySelectorAll('#cats a').forEach(a=>{const on=a.hash==='#'+t.id;on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current');if(on){const b=$('cats'),x=a.getBoundingClientRect(),w=b.getBoundingClientRect();if(x.left<w.left||x.right>w.right)b.scrollBy({left:x.left-w.left-(w.width-x.width)/2})}})};
addEventListener('scroll',mark,{passive:true});mark();
draw();
/* رحلة الليلة: الخلفية والصورة بيتغيروا مع كل محطة */
const trip=$('trip'),legs=[...trip.querySelectorAll('.leg')],stage=$('stage');
stage.innerHTML='';legs.forEach((l,i)=>{const c=l.querySelector('img').cloneNode();c.removeAttribute('loading');c.alt='';if(!i)c.className='on';stage.append(c)});
const dots=[...$('dots').children],wide=matchMedia('(min-width:981px)');let go;
const watch=()=>{go?.disconnect();go=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const i=legs.indexOf(x.target);trip.dataset.t=i;[stage.children,dots].forEach(l=>[...l].forEach((c,j)=>c.classList.toggle('on',j===i)))}),{rootMargin:wide.matches?'-48% 0px -48% 0px':'0px -48% 0px -48%'});legs.forEach(l=>go.observe(l))};
wide.addEventListener('change',watch);watch();
}

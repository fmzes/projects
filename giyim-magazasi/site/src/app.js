import {URUNLER,RENK,BEDEN,KOMBIN,tl,UCRETSIZ,KARGO,resim} from '/urunler.mjs';
for(const o of ['pagereveal','pageswap'])addEventListener(o,e=>{e.viewTransition?.ready.catch(()=>{});e.viewTransition?.finished.catch(()=>{})});
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)],bul=s=>URUNLER.find(u=>u.slug===s);
const gecis=f=>{if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches)return f();const t=document.startViewTransition(f);t.ready.catch(()=>{});t.finished.catch(()=>{})};
import {uye,sepetGonder,kirlet,api,baslat,form} from '/uyelik.js';
/* stok: son bilinen hemen uygulanır, güncel hali arkadan gelir. Bilinmiyorsa ürün açık kalır; sunucu siparişte yine denetler. */
let stok=null;try{stok=JSON.parse(localStorage.getItem('vigos-stok'))}catch{}
const kac=(s,r,b)=>stok?stok[s]?.[r]?.[b]||0:10,renkVar=(s,r)=>BEDEN.some(b=>kac(s,r,b)),acikRenk=u=>u.renkler.filter(r=>renkVar(u.slug,r)),urunVar=s=>!!bul(s)&&acikRenk(bul(s)).length>0;
const stokla=[];const stokUygula=()=>stokla.forEach(f=>f());
const gor=(i,s,r)=>{const g=resim(s,r);if(i.getAttribute('src')===g.src)return;i.srcset=g.srcset;i.src=g.src};
/* favoriler */
let fav=[];try{fav=JSON.parse(localStorage.getItem('vigos-favori'))||[]}catch{}fav=Array.isArray(fav)?fav.filter(bul):[];
const favYaz=()=>{try{localStorage.setItem('vigos-favori',JSON.stringify(fav))}catch{}$$('[data-fav]').forEach(b=>{const v=fav.includes(b.dataset.fav);b.setAttribute('aria-pressed',v);b.setAttribute('aria-label',`${bul(b.dataset.fav).ad} ${v?'favorilerden çıkar':'favorilere ekle'}`)});
 const g=fav.filter(urunVar).length,l=$('#favlink'),n=$('b',l);n.textContent=g;n.hidden=!g;l.setAttribute('aria-label',`Favoriler, ${g} ürün`);
 const f=$('#favliste');if(f){$$('.kart',f).forEach(c=>{const i=fav.indexOf(c.dataset.s);c.hidden=i<0;c.style.order=-i});f.hidden=!g;$('#favbos').hidden=g>0;if(!g&&fav.length)$('#favm').textContent='Favorilerin şu an tükendi. Stoğa girince burada yeniden görünür.';else $('#favm').textContent='Henüz favorin yok. Beğendiğin ürünün köşesindeki kalbe dokun, burada biriksin.'}};
let favSay,favKirli=false;addEventListener('click',e=>{const b=e.target.closest('[data-fav]');if(!b)return;const s=b.dataset.fav;fav=fav.includes(s)?fav.filter(x=>x!==s):[...fav,s];favKirli=true;$('#favliste')?gecis(favYaz):favYaz();if(fav.includes(s)&&!matchMedia('(prefers-reduced-motion:reduce)').matches)b.firstElementChild.animate([{transform:'scale(1)'},{transform:'scale(1.35)'},{transform:'scale(1)'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'});
 if(uye()){clearTimeout(favSay);favSay=setTimeout(()=>api('PUT','favori',{favori:fav}).then(()=>{favKirli=false}).catch(()=>{}),400)}});
/* Tükenen ürünler kartlardan, tükenen renkler kartın renk seçeneklerinden kalkar. */
stokla.push(()=>{$$('.kart').forEach(c=>{const u=bul(c.dataset.s),r=acikRenk(u);c.classList.toggle('yok',!r.length);if(!r.length)return;$$('.noktalar a',c).forEach((a,i)=>a.hidden=!r.includes(u.renkler[i]));const im=$('.foto img',c);if(!li)gor(im,u.slug,r[0]);const iki=$('.iki',c);if(iki){iki.hidden=r.length<2;c.classList.toggle('tekrenk',r.length<2)}});favYaz()});
/* sepet */
let sepet=[];try{sepet=(JSON.parse(localStorage.getItem('vigos-sepet'))||[]).filter(x=>bul(x.slug)?.renkler.includes(x.renk)&&BEDEN.includes(x.beden)&&Number.isInteger(x.n)&&x.n>0&&x.n<100)}catch{}
const ara=()=>sepet.reduce((t,x)=>t+bul(x.slug).fiyat*x.n,0),kargo=()=>ara()>=UCRETSIZ?0:KARGO,d=$('#sepet');
const satirlar=dz=>sepet.map((x,i)=>{const u=bul(x.slug);return`<li><a href="/urun/${u.slug}?renk=${x.renk}"><img src="${resim(u.slug,x.renk).kucuk}" alt="" width="72" height="90"></a><div><b>${u.ad}</b><span>${RENK[x.renk][0]}, ${x.beden}</span>${kac(u.slug,x.renk,x.beden)<x.n?`<span class="uyari">${kac(u.slug,x.renk,x.beden)?`Yalnızca ${kac(u.slug,x.renk,x.beden)} adet kaldı`:'Tükendi'}</span>`:''}${dz?`<div class="adet"><button data-i="${i}" data-d="-1" aria-label="${u.ad} azalt">−</button><span>${x.n}</span><button data-i="${i}" data-d="1" aria-label="${u.ad} artır" ${stok&&kac(u.slug,x.renk,x.beden)<10&&x.n>=kac(u.slug,x.renk,x.beden)?'disabled':''}>+</button></div>`:`<span>${x.n} adet</span>`}</div><span class="tut">${tl(u.fiyat*x.n)}</span></li>`}).join('');
const toplam=()=>`<dl class="top"><div><dt>Ara toplam</dt><dd>${tl(ara())}</dd></div><div><dt>Kargo</dt><dd>${kargo()?tl(KARGO):'Ücretsiz'}</dd></div><div class="son"><dt>Toplam</dt><dd>${tl(ara()+kargo())}</dd></div></dl>`;
function yaz(){try{localStorage.setItem('vigos-sepet',JSON.stringify(sepet))}catch{}
 const n=sepet.reduce((t,x)=>t+x.n,0);$('#adet').textContent=n;$('#sepetac').setAttribute('aria-label',`Sepet, ${n} ürün`);
 const k=UCRETSIZ-ara();
 $('#sliste').innerHTML=n?`<div class="ilerle"><p>${k>0?`Ücretsiz kargoya ${tl(k)} kaldı.`:'Kargon ücretsiz.'}</p><i style="--y:${Math.min(1,ara()/UCRETSIZ)}"></i></div><ul class="satir">${satirlar(1)}</ul>`:'<div class="bossepet"><p>Sepetin boş.</p><a class="btn" href="/magaza">Koleksiyonu gör</a></div>';
 $('#salt').innerHTML=n?toplam()+'<a class="btn genis" href="/siparis">Siparişe geç</a>':'';siparis()}
const degisti=()=>{yaz();if(uye()){kirlet();sepetGonder(sepet)}};
/* Alışveriş için üyelik şart: misafirin seçtiği ürün bekletilir, giriş ekranı açılır, dönünce sepete eklenir. */
const girise=don=>{location.href='/giris?don='+encodeURIComponent(don)};
function ekle(...p){if(!uye()){try{sessionStorage.setItem('vigos-bekleyen',JSON.stringify({z:Date.now(),p}))}catch{}girise(location.pathname+location.search);return}for(const[slug,renk,beden]of p){const v=sepet.find(x=>x.slug===slug&&x.renk===renk&&x.beden===beden);const en=kac(slug,renk,beden);v?v.n+=en>=10||v.n<en?1:0:sepet.push({slug,renk,beden,n:1})}
 degisti();const a=$('#adet');a.classList.remove('zip');void a.offsetWidth;a.classList.add('zip');d.showModal()}
$('#sepetac').onclick=()=>d.showModal();
d.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;const i=+b.dataset.i,y=b.dataset.d;sepet[i].n+=+y;if(!sepet[i].n)sepet.splice(i,1);degisti();($(`[data-i="${i}"][data-d="${y}"]`,d)||$('[data-kapat]',d)).focus()});
$$('dialog').forEach(x=>{x.addEventListener('click',e=>{if(e.target===x||e.target.closest('[data-kapat]'))x.close()})});
addEventListener('storage',e=>{if(e.key==='vigos-sepet'){try{sepet=JSON.parse(e.newValue)||[]}catch{}yaz()}});
/* sipariş */
let bitti=false;function siparis(){if(!$('#siparis')||bitti)return;const d=sepet.length>0,u=!!uye();
 $('#sbos').hidden=d;$('#sdolu').hidden=!d;if(d&&!u){$('#sdolu').hidden=true;location.replace('/giris?don=/siparis');return}if(d)$('#sozet').innerHTML=`<ul class="satir">${satirlar(0)}</ul>${toplam()}`}
if($('#siparis'))form($('#fsiparis'),async v=>{const g=sepet.map(x=>`<img src="${resim(x.slug,x.renk).kucuk}" alt="" width="120" height="150">`).join(''),n=sepet.reduce((a,x)=>a+x.n,0),o=await api('POST','siparis',{sepet,teslimat:v}).catch(h=>{if(h.kod===409)stokAl();throw h});stokAl();bitti=true;sepet=[];yaz();
 const k=$('#stamam');k.innerHTML=`<h1>Siparişin alındı</h1><div class="kutla">${g}</div><p>Sipariş numaran <b>${o.no}</b>. ${n} parça, toplam ${tl(o.ara+o.kargo)}.</p><p id="steslim"></p><p><b>En geç 7 gün içinde elinde.</b> Hazırlanmaya başlayana kadar hesabından iptal edebilirsin.</p><a class="btn" href="/hesap">Siparişlerini gör</a>`;$('#steslim').textContent=`Teslimat: ${v.ad}, ${v.ilce} / ${v.il}`;
 gecis(()=>{$('#sdolu').hidden=true;k.hidden=false;scrollTo(0,0);k.focus({preventScroll:true})})});
const teslimatDoldur=u=>{const f=$('#fsiparis');if(!f)return;const t=u.teslimat||{ad:u.ad.includes(' ')?u.ad:''};for(const a of ['ad','telefon','il','ilce','adres'])if(t[a]&&!f.elements[a].value)f.elements[a].value=t[a]};
const li=$('#liste');
async function stokAl(){try{const s=await api('GET','stok');if(JSON.stringify(s)===JSON.stringify(stok))return;stok=s;try{localStorage.setItem('vigos-stok',JSON.stringify(s))}catch{}stokUygula()}catch{}}
stokla.push(yaz);yaz();
baslat({favori:()=>fav,favAl:f=>{if(!Array.isArray(f))return;if(favKirli)return;fav=f.filter(bul);favYaz()},sepet:()=>sepet,al:s=>{sepet=s.filter(x=>bul(x.slug));yaz()},uyeGeldi:u=>{teslimatDoldur(u);let b;try{b=JSON.parse(sessionStorage.getItem('vigos-bekleyen'));sessionStorage.removeItem('vigos-bekleyen')}catch{}if(b&&Date.now()-b.z<18e5&&Array.isArray(b.p)){const g=b.p.filter(([s,r,n])=>bul(s)?.renkler.includes(r)&&BEDEN.includes(n));if(g.length)ekle(...g)}},unutuldu:siparis});
/* ürün */
const ur=$('.urun');if(ur){const u=bul(ur.dataset.slug),f=$('#satin'),im=$('#anaimg'),b=$('#buyuk');
 const renk=(r,an)=>{$('#renkad').textContent=RENK[r][0];const g=resim(u.slug,r);if(im.getAttribute('src')===g.src)return;const y=new Image;y.sizes=im.sizes;y.srcset=g.srcset;y.src=g.src;y.decode().catch(()=>{}).then(()=>{if(f.renk.value!==r)return;im.srcset=g.srcset;im.src=g.src;im.alt=`${u.ad}, ${RENK[r][0].toLocaleLowerCase('tr')}`;if(an)im.animate([{opacity:0,transform:'scale(.965)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.2,.8,.2,1)'})})};
 const q=new URLSearchParams(location.search).get('renk');if(u.renkler.includes(q))f.renk.value=q;renk(f.renk.value);
 /* Tükenen beden ve renk seçilemez. */
 const bed=()=>{const a=acikRenk(u),r=f.renk.value;$$('[name=renk]',f).forEach(i=>i.parentElement.hidden=a.length>0&&!a.includes(i.value));if(a.length&&!a.includes(r)){f.renk.value=a[0];renk(a[0]);return bed()}
  $$('[name=beden]',f).forEach(i=>{i.disabled=!kac(u.slug,r,i.value);if(i.disabled)i.checked=false;i.parentElement.title=i.disabled?'Tükendi':''});const t=$('.alsat .btn',f);t.disabled=!a.length;t.textContent=a.length?'Sepete ekle':'Tükendi'};stokla.push(bed);
 f.addEventListener('change',e=>{if(e.target.name==='renk'){renk(e.target.value,1);history.replaceState(null,'','?renk='+e.target.value);bed()}if(e.target.name==='beden')$('#uyari').textContent=''});
 f.onsubmit=e=>{e.preventDefault();if(!f.beden.value){$('#uyari').textContent='Önce bedenini seç.';$('[name=beden]:enabled',f)?.focus();return}ekle([u.slug,f.renk.value,f.beden.value])};
 b.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=b.getBoundingClientRect();im.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`;b.classList.add('yakin')});b.addEventListener('pointerleave',()=>b.classList.remove('yakin'));
 const bd=$('#bedend'),boy=$('#boy'),kilo=$('#kilo');const hes=()=>{$('#boyo').textContent=boy.value+' cm';$('#kiloo').textContent=kilo.value+' kg';const s=+kilo.value+(boy.value-172)*.35;$('#obeden').textContent=BEDEN[[52,63,76,89,103].filter(x=>s>=x).length]};
 boy.oninput=kilo.oninput=hes;hes();$('#bedenbul').onclick=()=>bd.showModal();$('#osec').onclick=()=>{const o=$('#obeden').textContent,i=$(`[name=beden][value="${o}"]`,f);if(i.disabled)$('#uyari').textContent=`${o} bedeni bu renkte tükendi.`;else{i.checked=true;$('#uyari').textContent=''}bd.close()}}
/* mağaza */
if(li){const ks=$$('.kart',li),q=new URLSearchParams(location.search);let k=q.get('k')||'';if(!$(`#fkat [data-k="${CSS.escape(k)}"]`))k='';const r=$('#frenk'),s=$('#fsira');
 if(RENK[q.get('r')])r.value=q.get('r');
 const uyg=()=>{$$('#fkat button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));let n=0;
  const sr=s.value?[...ks].sort((a,b)=>(a.dataset.f-b.dataset.f)*(s.value==='a'?1:-1)):ks;
  sr.forEach(c=>{const ar=acikRenk(bul(c.dataset.s)),g=ar.length>0&&(!k||c.dataset.k===k)&&(!r.value||ar.includes(r.value));c.hidden=!g;n+=g;li.append(c);
   const u=bul(c.dataset.s),x=r.value&&ar.includes(r.value)?r.value:ar[0]||u.renkler[0];gor($('.foto img',c),u.slug,x);$('.foto',c).setAttribute('href','/urun/'+u.slug+(r.value?'?renk='+x:''))});
  $('#fsay').textContent=n+' ürün';$('#bos').hidden=n>0;const p=new URLSearchParams;if(k)p.set('k',k);if(r.value)p.set('r',r.value);history.replaceState(null,'',p.size?'?'+p:location.pathname)};
 $('#fkat').onclick=e=>{const b=e.target.closest('button');if(b){k=b.dataset.k;gecis(uyg)}};r.onchange=s.onchange=()=>gecis(uyg);$('#ftemiz').onclick=()=>{k='';r.value='';gecis(uyg)};stokla.push(uyg);uyg()}
/* kombin */
const km=$('#kmod');if(km){const sl2=()=>['tisort','alt'].map(k=>URUNLER.filter(u=>u.kat===k).flatMap(u=>acikRenk(u).map(r=>[u.slug,r])));let sec=sl2(),n=[0,0];
 const ciz=(i,y)=>{const[sl,r]=sec[i][n[i]],u=bul(sl),k=$(`.p${i} .kimg`),e=document.createElement('img');Object.assign(e,{sizes:'540px',srcset:resim(sl,r).srcset,src:resim(sl,r).src});e.alt=`${u.ad}, ${RENK[r][0].toLocaleLowerCase('tr')}`;e.width=1200;e.height=1500;const es=[...k.children];
  const o={duration:520,easing:'cubic-bezier(.2,.8,.2,1)'},az=matchMedia('(prefers-reduced-motion:reduce)').matches;
  e.decode().catch(()=>{}).then(()=>{if(sec[i][n[i]][0]!==sl||sec[i][n[i]][1]!==r)return;k.append(e);if(es.length&&!az){e.animate([{transform:`translateX(${y*45}%) rotate(${y*5}deg)`,opacity:0},{transform:'none',opacity:1}],o);es.forEach(x=>x.animate([{transform:'none',opacity:1},{transform:`translateX(${y*-45}%) rotate(${y*-5}deg)`,opacity:0}],o).finished.finally(()=>x.remove()))}else es.forEach(x=>x.remove())})};
 const bedd=()=>$$('[name=kb]').forEach(i=>{i.disabled=!n.every((x,j)=>kac(...sec[j][x],i.value));if(i.disabled&&i.checked){i.checked=false;const y=$$('[name=kb]').find(z=>!z.disabled);if(y)y.checked=true}});
 const oz=()=>{bedd();const p=n.map((x,i)=>sec[i][x]);$('#kozet').innerHTML=p.map(([s,r])=>`<a href="/urun/${s}?renk=${r}"><span>${bul(s).ad}, ${RENK[r][0].toLocaleLowerCase('tr')}</span><span>${tl(bul(s).fiyat)}</span></a>`).join('')+`<p><span>Toplam</span><b>${tl(p.reduce((t,[s])=>t+bul(s).fiyat,0))}</b></p>`};
 const mod=m=>{$$('button',km).forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));KOMBIN[m].forEach(([s,r],i)=>{n[i]=Math.max(0,sec[i].findIndex(x=>x[0]===s&&x[1]===r));ciz(i,i?-1:1)});oz()};
 km.onclick=e=>{const b=e.target.closest('button');if(b)mod(b.dataset.m)};
 $$('.ok').forEach(b=>b.onclick=()=>{const i=+b.parentElement.dataset.i,y=+b.dataset.y;n[i]=(n[i]+y+sec[i].length)%sec[i].length;ciz(i,y);oz();$$('button',km).forEach(x=>x.setAttribute('aria-pressed','false'))});
 $('#kekle').onclick=()=>{const b=$('[name=kb]:checked:enabled')?.value;if(b)ekle(...n.map((x,i)=>[...sec[i][x],b]))};
 const kur=()=>{const y=sl2(),e=n.map((x,i)=>sec[i][x]?.join());$('#kombin').hidden=!y[0].length||!y[1].length;if($('#kombin').hidden)return;const ay=y.every((l,i)=>l.some(x=>x.join()===e[i]));n=y.map((l,i)=>Math.max(0,l.findIndex(x=>x.join()===e[i])));sec=y;if(!ay||!$('.kimg img'))ciz(0,1),ciz(1,-1);oz()};
 if(sec[0].length&&sec[1].length)mod('Şimşek');else $('#kombin').hidden=true;stokla.push(kur)}
/* Ana sayfadaki büyük tişört ve kategori görselleri de tükenmiş ürünü göstermez. */
const ht=$('#herotisort');if(ht)stokla.push(()=>{const ilk=(k,s)=>urunVar(s)?bul(s):URUNLER.find(u=>u.kat===k&&urunVar(u.slug)),u=ilk('tisort','simsek-tisort');
 if(u){const r=acikRenk(u).includes('kemik')?'kemik':acikRenk(u)[0];gor(ht,u.slug,r);ht.alt=u.ad;const a=$('.herourun'),e=$('.etiket');a.href=e.href='/urun/'+u.slug+'?renk='+r;a.setAttribute('aria-label',`${u.ad}, ${tl(u.fiyat)}`);$('b',e).textContent=u.ad;$('span',e).textContent=tl(u.fiyat)}else{$('.herourun').hidden=$('.etiket').hidden=true}
 [['tisort','yorunge-tisort'],['alt','viraj-esofman']].forEach(([k,s],i)=>{const a=$$('.dizin a')[i],u=ilk(k,s);a.hidden=!u;if(u)gor($('img',a),u.slug,acikRenk(u)[0])})});
if(stok)stokUygula();else favYaz();stokAl();

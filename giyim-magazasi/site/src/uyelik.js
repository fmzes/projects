/* Üye girişi, hesap sayfası ve sepetin hesapla eşlenmesi. Oturum bilgisi tarayıcı kodunun okuyamadığı çerezdedir; burada yalnızca ad durur. */
import {RENK,tl,resim} from '/urunler.mjs';
/* Marka adı değişmeden önce saklanan sepet ve tercihleri taşı. */
try{for(const k of ['sepet','uye','kirli','cerez']){const e='vigor-'+k,v=localStorage.getItem(e);if(v!==null){if(localStorage.getItem('vigos-'+k)===null)localStorage.setItem('vigos-'+k,v);localStorage.removeItem(e)}}}catch{}
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const LS={al:k=>{try{return localStorage.getItem(k)}catch{return null}},koy:(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}}};
export const DURUM={yeni:'Sipariş alındı',hazirlaniyor:'Hazırlanıyor',kargoda:'Kargoda',tamamlandi:'Tamamlandı',iptal:'İptal edildi'};
export const uye=()=>LS.al('vigos-uye');export const kirlet=()=>LS.koy('vigos-kirli','1');
export async function api(m,y,g){let r,v;try{r=await fetch('/api/'+y,{method:m,credentials:'same-origin',signal:AbortSignal.timeout(15000),...(m==='GET'?{}:{headers:{'content-type':'application/json'},body:JSON.stringify(g||{})})});v=await r.json()}catch{throw Object.assign(new Error('Bağlantı kurulamadı. İnternetini kontrol edip yeniden dene.'),{kod:0})}
 if(!r.ok)throw Object.assign(new Error(v.hata||'Bir sorun çıktı.'),{kod:r.status,alan:v.alan});return v}
/* Art arda değişiklikleri tek istekte ve sırayla gönderir. */
let sayac,sira=Promise.resolve();export function sepetGonder(s,hemen){clearTimeout(sayac);const g=JSON.parse(JSON.stringify(s)),f=()=>sira=sira.then(async()=>{await api('PUT','sepet',{sepet:g});if(LS.al('vigos-sepet')===JSON.stringify(g))LS.koy('vigos-kirli')}).catch(()=>{});if(hemen)return f();sayac=setTimeout(f,500)}
const baslik=()=>{const l=$('#uyelink'),u=uye();l.textContent=u?'Hesabım':'Giriş';l.href=u?'/hesap':'/giris'};
const unut=()=>{LS.koy('vigos-uye');LS.koy('vigos-kirli');baslik()};
const don=()=>{try{const u=new URL(new URLSearchParams(location.search).get('don')||'/hesap',location.origin);return u.origin===location.origin?u.pathname+u.search:'/hesap'}catch{return'/hesap'}};
export function form(f,is){if(!f)return;const g=$('.genel',f);
 const goster=(ad,m)=>{const i=f.elements[ad];if(!i)return g.textContent=m;$('#'+i.id+'-h').textContent=m;i.setAttribute('aria-invalid','true')};
 f.addEventListener('input',e=>{if(e.target.id){$('#'+e.target.id+'-h').textContent='';e.target.removeAttribute('aria-invalid')}g.textContent=''});
 f.addEventListener('submit',async e=>{e.preventDefault();$$('.uyari',f).forEach(x=>x.textContent='');g.classList.remove('iyi');const v=Object.fromEntries(new FormData(f)),bos=$$('input,select,textarea',f).find(i=>i.required&&!i.value.trim());
  if(bos){goster(bos.name,'Bu alanı doldur.');bos.focus();return}
  const b=$('.btn',f);b.disabled=true;try{const m=await is(v);if(m){g.textContent=m;g.classList.add('iyi')}}catch(h){if(h.kod===401&&$('#hesap,#siparis')){unut();location.href='/giris?don='+location.pathname;return}goster(h.alan,h.message);f.elements[h.alan]?.focus()}b.disabled=false})}
$$('.goster').forEach(b=>b.onclick=()=>{const i=$('#'+b.getAttribute('aria-controls')),a=i.type==='password';i.type=a?'text':'password';b.textContent=a?'Gizle':'Göster';b.setAttribute('aria-pressed',a)});

/* Çerez tercihi: 'hepsi' seçilirse oturum 30 gün açık kalır, yoksa tarayıcı kapanınca biter. */
const hatirla=()=>LS.al('vigos-cerez')==='hepsi';
function cerezSor(){if($('#cerez'))return;const k=document.createElement('section');k.id='cerez';k.setAttribute('aria-label','Çerez tercihi');
 k.innerHTML='<h2>Çerez tercihin</h2><p>Giriş için zorunlu bir çerez kullanıyoruz. Kabul edersen 30 gün boyunca yeniden giriş yapman gerekmez. Reklam ve izleme çerezi yok. <a href="/gizlilik#cerezler">Ayrıntılar</a></p><div><button class="btn" data-c="hepsi">Kabul et</button><button class="btn" data-c="zorunlu">Yalnızca zorunlu</button></div>';
 k.onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;LS.koy('vigos-cerez',b.dataset.c);k.classList.add('git');setTimeout(()=>k.remove(),350);if(uye())api('PUT','oturum',{hatirla:hatirla()}).catch(()=>{})};document.body.append(k)}
$('#cereztercih')?.addEventListener('click',()=>{cerezSor();$('#cerez .btn').focus()});

export async function baslat(sp){baslik();if(!LS.al('vigos-cerez'))cerezSor();
 const girdi=v=>{LS.koy('vigos-uye',v.ad);LS.koy('vigos-kirli');sp.al(v.sepet);sp.favAl(v.favori);location.replace(don())};
 /* Sıfırlama kodu # işaretinden sonra gelir; sunucu kayıtlarına düşmez. */
 if($('#fsifirla')){const kod=new URLSearchParams(location.hash.slice(1)).get('kod');history.replaceState(null,'','/parola');$('#fsifirla').hidden=!kod;$('#sifirsiz').hidden=!!kod;form($('#fsifirla'),async v=>girdi(await api('POST','sifirla',{...v,kod,hatirla:hatirla()})));return}
 if($('#fgiris')){if(uye()){try{await api('GET','ben');location.replace(don());return}catch(e){if(e.kod===401)unut()}}
  const unut=a=>{$('#funut').hidden=!a;$('#gmod').hidden=a;$('#fgiris').hidden=a;$('#fkayit').hidden=true;if(a){$('#u-eposta').value||=$('#g-eposta').value;$('#u-eposta').focus()}};$('#unuttum').onclick=()=>unut(true);$('#unutgeri').onclick=()=>unut(false);
  form($('#funut'),async v=>{await api('POST','sifirla-iste',v);return'Bu e-postayla bir hesap varsa link yolda. Birkaç dakika içinde gelmezse istenmeyen klasörüne de bak.'});
  const mod=m=>{$$('#gmod button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));$('#fgiris').hidden=m!=='giris';$('#fkayit').hidden=m==='giris';const a=$('#g-eposta'),b=$('#k-eposta');if(m==='giris')a.value||=b.value;else b.value||=a.value};
  $('#gmod').onclick=e=>{const b=e.target.closest('button');if(b)mod(b.dataset.m)};if(new URLSearchParams(location.search).has('yeni'))mod('kayit');if(new URLSearchParams(location.search).has('unuttum'))unut(true);
  let bek;try{bek=sessionStorage.getItem('vigos-bekleyen')}catch{}const d=don(),n=$('#gneden');n.textContent=d==='/siparis'?'Siparişini tamamlamak için giriş yap ya da hesap aç. Sepetin seni bekliyor.':bek&&d!=='/hesap'?'Alışveriş için giriş yap ya da hesap aç. Seçtiğin ürün sepetine eklenecek.':'';n.hidden=!n.textContent;
  form($('#fgiris'),async v=>girdi(await api('POST','giris',{...v,hatirla:hatirla(),favori:sp.favori(),sepet:sp.sepet()})));form($('#fkayit'),async v=>girdi(await api('POST','kayit',{...v,hatirla:hatirla(),favori:sp.favori(),sepet:sp.sepet()})));return}
 const h=$('#hesap');if(!uye()){if(h)location.replace('/giris');return}
 let u;try{if(LS.al('vigos-kirli')){await sepetGonder(sp.sepet(),true)}u=await api('GET','ben');LS.koy('vigos-uye',u.ad);if(!LS.al('vigos-kirli'))sp.al(u.sepet);sp.favAl(u.favori);sp.uyeGeldi?.(u)}catch(e){if(e.kod===401){unut();sp.unutuldu?.();if(h)location.replace('/giris?don=/hesap')}else if(h){h.hidden=false;$('#hmerhaba').textContent='Hesabın şu an açılamadı';$('.hizgara').textContent=e.message}return}
 if(!h)return;
 const mer=a=>$('#hmerhaba').textContent='Merhaba, '+a;mer(u.ad);$('#p-ad').value=u.ad;$('#heposta').textContent=u.eposta;h.hidden=false;
 const bitir=()=>{unut();sp.al([]);location.href='/'};
 $('#cikis').onclick=async()=>{const b=$('#cikis');b.disabled=true;try{await api('POST','cikis');bitir()}catch(e){b.disabled=false;b.textContent='Çıkılamadı, yeniden dene'}};
 form($('#fprofil'),async v=>{const r=await api('PUT','profil',v);LS.koy('vigos-uye',r.ad);mer(r.ad);$('#p-ad').value=r.ad;return'Kaydedildi.'});
 form($('#fparola'),async v=>{await api('PUT','parola',v);$('#fparola').reset();return'Parolan değişti. Diğer cihazlardaki oturumların kapandı.'});
 form($('#fsil'),async v=>{await api('DELETE','hesap',v);bitir()});
 const k=$('#siparisler');const doldur=async()=>{try{const l=await api('GET','siparisler');k.innerHTML=l.length?l.map(s=>`<article class="sip"><div><b>${s.no}</b><span>${new Date(s.zaman).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'})}</span><span>${DURUM[s.durum]||''}</span><b>${tl(s.ara+s.kargo)}</b></div><ul>${s.urunler.map(x=>`<li><img src="${resim(x.slug,x.renk).kucuk}" alt="" width="72" height="90"><span>${x.ad}<br>${RENK[x.renk]?.[0]||''}, ${x.beden}, ${x.n} adet</span></li>`).join('')}</ul>${s.teslimat?`<p class="steslim"></p>`:''}${['yeni','hazirlaniyor','kargoda'].includes(s.durum)?`<p class="svaris">En geç ${new Date(+new Date(s.zaman)+7*864e5).toLocaleDateString('tr-TR',{day:'numeric',month:'long'})} günü elinde.</p>`:''}${s.durum==='yeni'?`<div class="siptal"><button class="link" data-iptal="${s.no}">Siparişi iptal et</button></div>`:''}</article>`).join(''):'<p>Henüz sipariş yok.</p><a class="btn" href="/magaza">Koleksiyonu gör</a>';const ts=l.filter(s=>s.teslimat);$$('.steslim',k).forEach((p,i)=>{const t=ts[i].teslimat;p.textContent=`Teslimat: ${t.ad}, ${t.adres}, ${t.ilce} / ${t.il}`})}catch(e){k.textContent=e.message}};await doldur();
 k.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const a=b.closest('.siptal');if(b.dataset.iptal){a.innerHTML=`<p>Bu siparişi iptal etmek istediğine emin misin?</p><button class="btn" data-evet="${b.dataset.iptal}">Evet, iptal et</button><button class="link" data-vazgec="${b.dataset.iptal}">Vazgeç</button>`;$('.btn',a).focus()}
  else if(b.dataset.vazgec){a.innerHTML=`<button class="link" data-iptal="${b.dataset.vazgec}">Siparişi iptal et</button>`;$('button',a).focus()}
  else if(b.dataset.evet){b.disabled=true;try{await api('POST','iptal',{no:b.dataset.evet});await doldur()}catch(h){if(h.kod===409)await doldur();const y=document.createElement('p');y.className='uyari';y.setAttribute('role','alert');y.textContent=h.message;h.kod===409?k.prepend(y):a.append(y);b.disabled=false}}}}

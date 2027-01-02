import fs from 'node:fs';
import {ILLER} from './src/iller.mjs';
import {URUNLER,RENK,KAT,BEDEN,KOMBIN,tl,UCRETSIZ,KARGO,TESLIM,resim} from './src/urunler.mjs';
const K='dist',D=K+'/public'; fs.rmSync(K,{recursive:true,force:true}); fs.mkdirSync(D+'/urun',{recursive:true});
fs.cpSync('public',D,{recursive:true});
for(const f of ['stil.css','app.js','uyelik.js','kumas.js','urunler.mjs']) fs.copyFileSync('src/'+f,D+'/'+f);
const KALP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3S3.6 15.4 3.6 9.3A4.6 4.6 0 0 1 12 6.7a4.6 4.6 0 0 1 8.4 2.6c0 6.1-8.4 11-8.4 11z"/></svg>';
const kalp=u=>`<button type="button" class="kalp" data-fav="${u.slug}" aria-pressed="false" aria-label="${u.ad} favorilere ekle">${KALP}</button>`;
const img=(u,r,x='',b='(max-width:760px) 50vw, 33vw')=>`<img src="${resim(u.slug,r).src}" srcset="${resim(u.slug,r).srcset}" sizes="${b}" width="1200" height="1500" alt="${u.ad}, ${RENK[r][0].toLocaleLowerCase('tr')}" ${x}>`;
const kart=(u,o={})=>`<article class="kart${u.renkler[1]?'':' tekrenk'}" data-s="${u.slug}" data-k="${u.kat}" data-r="${u.renkler.join(' ')}" data-f="${u.fiyat}">
<a href="/urun/${u.slug}" class="foto" ${o.vt?`style="view-transition-name:p-${u.slug}"`:''}>${img(u,u.renkler[0],o.lazy?'loading="lazy"':'')}${u.renkler[1]?img(u,u.renkler[1],'loading="lazy" class="iki" aria-hidden="true"'):''}</a>${kalp(u)}
<div class="bilgi"><h3><a href="/urun/${u.slug}">${u.ad}</a></h3><span>${tl(u.fiyat)}</span></div>
<div class="noktalar">${u.renkler.map(r=>`<a href="/urun/${u.slug}?renk=${r}" style="--c:${RENK[r][1]}" aria-label="${u.ad}, ${RENK[r][0]}"></a>`).join('')}</div></article>`;
const sayfa=(yol,baslik,aciklama,ana,{sinif='',ek=''}={})=>fs.writeFileSync(`${D}/${yol}.html`,`<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${baslik}</title><meta name="description" content="${aciklama}"><meta name="theme-color" content="#111113">
<meta property="og:title" content="${baslik}"><meta property="og:description" content="${aciklama}"><meta property="og:type" content="website">
<link rel="icon" href="/ikon.svg"><link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/stil.css"><script type="module" src="/app.js"></script>${ek}</head>
<body class="${sinif}"><a class="atla" href="#ana">İçeriğe geç</a>
<header class="ust"><a href="/" class="logo" aria-label="VIGOS ana sayfa">VIGOS</a>
<nav aria-label="Ana menü"><a href="/magaza">Mağaza</a><a href="/#kombin">Kombin yap</a><a href="/yardim">Beden ve kargo</a></nav>
<a class="uyelink" id="uyelink" href="/giris">Giriş</a>
<a class="favlink" id="favlink" href="/favoriler" aria-label="Favoriler">${KALP}<b hidden></b></a>
<button class="sepetac" id="sepetac"><span>Sepet</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.5h14l1 11.5H4zM8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5"/></svg> <b id="adet">0</b></button></header>
<main id="ana">${ana}</main>
<footer class="alt"><div class="sutun"><div><h2>Mağaza</h2>${Object.entries(KAT).map(([k,v])=>`<a href="/magaza?k=${k}">${v}</a>`).join('')}</div>
<div><h2>Yardım</h2><a href="/yardim#beden">Beden tablosu</a><a href="/yardim#kargo">Kargo</a><a href="/yardim#iade">İade ve değişim</a><a href="/yardim#iptal">Sipariş iptali</a><a href="/gizlilik">Gizlilik</a><button type="button" id="cereztercih">Çerez tercihi</button></div>
<p>Ağırlığa, koşuya ve sokağa giden sade spor giyim. Siparişin en geç 7 gün içinde elinde, ${tl(UCRETSIZ)} ve üzeri kargo ücretsiz.</p></div>
<div class="dev" aria-hidden="true">VIGOS</div></footer>
<dialog id="sepet" aria-labelledby="sb"><div class="sbas"><h2 id="sb">Sepetin</h2><button data-kapat>Kapat</button></div><div id="sliste"></div><div id="salt"></div></dialog>
</body></html>`);

const U=s=>URUNLER.find(u=>u.slug===s);
/* ---------- ana sayfa ---------- */
const hero=U('simsek-tisort');
sayfa('index','VIGOS | Spor giyim','Baskılı oversize tişört ve baggy eşofman. Ağırlığa, koşuya ve sokağa giden sade spor giyim.',`
<section class="hero"><canvas id="kumas" aria-hidden="true"></canvas>
<div class="heroyazi"><h1>Son set için dikildi.</h1><p>Ağırlığa, koşuya ve sokağa aynı rahatlıkla giden sade spor giyim.</p><a class="btn beyaz" href="/magaza">Koleksiyonu gör</a></div>
<a class="herourun" href="/urun/simsek-tisort" aria-label="${hero.ad}, ${tl(hero.fiyat)}">${img(hero,'kemik','fetchpriority="high" id="herotisort"','(max-width:760px) 100vw, 54vw')}</a>
<a class="etiket" href="/urun/simsek-tisort"><b>${hero.ad}</b><span>${tl(hero.fiyat)}</span></a></section>
<section class="bant"><div class="baslik"><h2>Dört parçayla başla</h2><a href="/magaza">Tüm ürünler</a></div>
<div class="izgara dort">${['vgs-tisort','panel-esofman','yildiz-tisort','simsek-esofman','kontur-tisort','viraj-esofman','cakim-tisort','gece-esofman'].map((s,i)=>kart(U(s),{vt:i<4,lazy:i>3})).join('')}</div></section>
<section class="kombin" id="kombin"><div class="kyazi"><h2>Kombinini kur</h2><p>Hazır bir takım seç ya da üstü ve altı oklarla kendin eşleştir.</p>
<div class="secim" id="kmod" role="group" aria-label="Kombin türü">${Object.keys(KOMBIN).map((k,i)=>`<button aria-pressed="${!i}" data-m="${k}">${k}</button>`).join('')}</div>
<div id="kozet" class="kozet" aria-live="polite"></div>
<fieldset class="bedenler"><legend>Beden</legend>${BEDEN.map(b=>`<label><input type="radio" name="kb" value="${b}" ${b==='M'?'checked':''}><span>${b}</span></label>`).join('')}</fieldset>
<button class="btn" id="kekle">Kombini sepete ekle</button></div>
<div class="sahne">${['Üst','Alt'].map((a,i)=>`<div class="parca p${i}" data-i="${i}"><button class="ok" data-y="-1" aria-label="Önceki ${a.toLocaleLowerCase('tr')} parça"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div class="kimg"></div><button class="ok" data-y="1" aria-label="Sonraki ${a.toLocaleLowerCase('tr')} parça"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>`).join('')}</div></section>
<section class="bant"><h2 class="tek">Siparişten sonra</h2><dl class="surec"><div><dt>Fikrin değişirse</dt><dd>Siparişin hazırlanmaya başlayana kadar hesabından tek dokunuşla iptal edersin.</dd></div><div><dt>En geç 7 gün</dt><dd>Hazırlanıp kargoya verilir, en geç 7 gün içinde elinde olur.</dd></div><div><dt>Olmadıysa</dt><dd>14 gün içinde iade edersin. İade kargo ücreti alıcıya aittir; ürün kusurlu ya da yanlış geldiyse biz öderiz.</dd></div></dl></section>
<nav class="dizin" aria-label="Kategoriler">${[['tisort','yorunge-tisort','siyah'],['alt','viraj-esofman','gri']].map(([k,s,r])=>`<a href="/magaza?k=${k}"><span>${KAT[k]}</span>${img(U(s),r,'loading="lazy"')}</a>`).join('')}</nav>`,
{sinif:'ev',ek:'<script type="module" src="/kumas.js"></script>'});

/* ---------- mağaza ---------- */
sayfa('magaza','Mağaza | VIGOS','VIGOS koleksiyonunun tamamı: oversize tişörtler ve baggy eşofmanlar.',`
<section class="bant ilk"><h1>Mağaza</h1><div class="filtre"><div class="secim" id="fkat" role="group" aria-label="Kategori"><button aria-pressed="true" data-k="">Hepsi</button>${Object.entries(KAT).map(([k,v])=>`<button aria-pressed="false" data-k="${k}">${v}</button>`).join('')}</div>
<div class="sag"><label>Renk <select id="frenk"><option value="">Tüm renkler</option>${Object.entries(RENK).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></label>
<label>Sırala <select id="fsira"><option value="">Öne çıkanlar</option><option value="a">Fiyat: düşükten yükseğe</option><option value="d">Fiyat: yüksekten düşüğe</option></select></label></div></div>
<p id="fsay" class="say" aria-live="polite">${URUNLER.length} ürün</p>
<div class="izgara" id="liste">${URUNLER.map((u,i)=>kart(u,{vt:1,lazy:i>3})).join('')}</div>
<div id="bos" hidden><p>Bu seçime uyan ürün yok.</p><button class="btn" id="ftemiz">Filtreleri temizle</button></div></section>`);

/* ---------- ürün ---------- */
for(const u of URUNLER){
 const kok=u.slug.replace(/-(tisort|esofman)$/,''),i0=URUNLER.indexOf(u),dig=URUNLER.filter(x=>x.kat!==u.kat),es=[...dig.filter(x=>x.slug.startsWith(kok+'-')),...dig.filter(x=>!x.slug.startsWith(kok+'-')).map((x,i,a)=>a[(i+i0)%a.length])].slice(0,8);
 sayfa('urun/'+u.slug,`${u.ad} | VIGOS`,u.kisa,`
<section class="urun" data-slug="${u.slug}"><div class="buyuk" id="buyuk" style="view-transition-name:p-${u.slug}">${img(u,u.renkler[0],'id="anaimg" fetchpriority="high"','(max-width:760px) 100vw, 50vw')}</div>
<form class="satin" id="satin"><nav class="yol" aria-label="Konum"><a href="/magaza">Mağaza</a> / <a href="/magaza?k=${u.kat}">${KAT[u.kat]}</a></nav>
<h1>${u.ad}</h1><p class="fiyat">${tl(u.fiyat)}</p><p>${u.kisa}</p>
<fieldset class="renkler"><legend>Renk: <b id="renkad">${RENK[u.renkler[0]][0]}</b></legend>${u.renkler.map((r,i)=>`<label title="${RENK[r][0]}"><input type="radio" name="renk" value="${r}" ${i?'':'checked'} aria-label="${RENK[r][0]}"><img src="${resim(u.slug,r).kucuk}" alt="" width="72" height="90"></label>`).join('')}</fieldset>
<fieldset class="bedenler"><legend>Beden</legend>${BEDEN.map(b=>`<label><input type="radio" name="beden" value="${b}"><span>${b}</span></label>`).join('')}</fieldset>
<button type="button" class="link" id="bedenbul">Bedenimi bul</button><p class="uyari" id="uyari" role="alert"></p>
<div class="alsat"><button class="btn genis">Sepete ekle</button>${kalp(u)}</div><p class="teslim"><b>${TESLIM}.</b> Hazırlanmaya başlayana kadar ücretsiz iptal edebilirsin.</p>
<dl><div><dt>Kumaş</dt><dd>${u.kumas}</dd></div><div><dt>Kalıp</dt><dd>${u.kalip}</dd></div><div><dt>Bakım</dt><dd>${u.bakim}</dd></div><div><dt>Kargo</dt><dd>${TESLIM}. ${tl(UCRETSIZ)} üzeri ücretsiz, altında ${tl(KARGO)}</dd></div><div><dt>İade</dt><dd>Teslimden sonra 14 gün içinde. İade kargo ücreti alıcıya aittir; ürün kusurlu ya da yanlış geldiyse biz öderiz.</dd></div></dl></form></section>
<section class="bant"><h2 class="tek">Bununla iyi gider</h2><div class="izgara dort">${es.map(x=>kart(x,{vt:1,lazy:1})).join('')}</div></section>
<dialog id="bedend" class="orta"><div class="sbas"><h2>Bedenimi bul</h2><button data-kapat>Kapat</button></div>
<label class="kay">Boy <output id="boyo">172 cm</output><input type="range" id="boy" min="150" max="205" value="172"></label>
<label class="kay">Kilo <output id="kiloo">70 kg</output><input type="range" id="kilo" min="42" max="130" value="70"></label>
<p class="oneri">Sana önerimiz <b id="obeden">M</b></p><p class="kucuk">Boy ve kiloya göre yaklaşık bir tahmindir. Arada kalırsan büyük olanı seç.</p><button class="btn genis" id="osec">Bu bedeni seç</button></dialog>`);
}
/* ---------- yardım, sipariş, 404 ---------- */
sayfa('yardim','Beden ve kargo | VIGOS','Beden tablosu, kargo ve iade bilgileri.',`<section class="bant ilk metin"><h1>Beden ve kargo</h1>
<h2 id="beden">Beden tablosu</h2><p>Ölçüler vücut ölçüsüdür, santimetre cinsindendir. Eşofmanlar ve tişörtler bilerek bol kesilir; kendi bedenini al.</p>
<table><thead><tr><th>Beden</th><th>Göğüs</th><th>Bel</th><th>Kalça</th></tr></thead><tbody>${[['XS','82-87','66-71','86-91'],['S','88-94','72-78','92-97'],['M','95-101','79-85','98-103'],['L','102-108','86-93','104-109'],['XL','109-116','94-102','110-116'],['XXL','117-125','103-112','117-124']].map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</tbody></table>
<h2 id="kargo">Kargo</h2><p>Siparişin hazırlanıp kargoya verilir ve <b>en geç 7 gün içinde eline ulaşır</b>. Hangi aşamada olduğunu Hesabım sayfasından görebilirsin.</p><p>${tl(UCRETSIZ)} ve üzeri siparişlerde kargo ücretsizdir. Altındaki siparişlerde ${tl(KARGO)} eklenir ve siparişi tamamlamadan önce sepette görünür.</p>
<h2 id="iade">İade ve değişim</h2><p>Ürünü teslim aldıktan sonra 14 gün içinde, kullanılmamış ve etiketi üzerinde geri gönderebilirsin. İade ve değişimde kargo ücreti alıcıya aittir.</p><p><b>Ürün kusurlu, hasarlı ya da yanlış geldiyse</b> iade ve değişim kargosunu biz öderiz.</p>
<h2 id="iptal">Sipariş iptali</h2><p>Siparişin “Sipariş alındı” durumundayken Hesabım sayfasından tek dokunuşla iptal edebilirsin. Hazırlanmaya başladıktan sonra iptal edilemez; ürün eline ulaşınca iade edebilirsin.</p></section>`);
/* ---------- üyelik ---------- */
const alan=(id,ad,tip,oz,ek='')=>`<div class="alan"><label for="${id}">${ad}</label><div class="kutu"><input id="${id}" name="${oz.name}" type="${tip}" autocomplete="${oz.auto}" required ${ek} aria-describedby="${id}-h">${tip==='password'?`<button type="button" class="goster" aria-controls="${id}" aria-pressed="false">Göster</button>`:''}</div><p class="uyari" id="${id}-h"></p></div>`;
sayfa('giris','Giriş yap | VIGOS','VIGOS hesabına giriş yap ya da yeni hesap aç.',`<section class="giris"><div class="gorsel" aria-hidden="true"><img src="/urunler/vgs-tisort-siyah.webp" alt="" width="1200" height="1500"></div>
<div class="gform"><p class="gneden" id="gneden" role="status" hidden></p><div class="secim" id="gmod" role="group" aria-label="Giriş ya da kayıt"><button aria-pressed="true" data-m="giris">Giriş yap</button><button aria-pressed="false" data-m="kayit">Hesap aç</button></div>
<form id="fgiris" novalidate><h1>Tekrar hoş geldin</h1><p>Sepetin ve siparişlerin seni bekliyor.</p>${alan('g-eposta','E-posta','email',{name:'eposta',auto:'username'},'inputmode="email"')}${alan('g-parola','Parola','password',{name:'parola',auto:'current-password'})}<p class="uyari genel" role="alert"></p><button class="btn genis">Giriş yap</button><button type="button" class="link" id="unuttum">Parolamı unuttum</button></form>
<form id="funut" novalidate hidden><h1>Parolanı sıfırla</h1><p>Hesabının e-postasını yaz, yeni parola belirlemen için sana bir link gönderelim.</p>${alan('u-eposta','E-posta','email',{name:'eposta',auto:'username'},'inputmode="email"')}<p class="uyari genel" role="status"></p><button class="btn genis">Link gönder</button><button type="button" class="link" id="unutgeri">Girişe dön</button></form>
<form id="fkayit" novalidate hidden><h1>Hesap aç</h1><p>Sepetin her cihazda seninle gelir, siparişlerin tek yerde durur.</p>${alan('k-ad','Ad','text',{name:'ad',auto:'name'},'maxlength="60"')}${alan('k-eposta','E-posta','email',{name:'eposta',auto:'username'},'inputmode="email"')}${alan('k-parola','Parola, en az 8 karakter','password',{name:'parola',auto:'new-password'},'minlength="8" maxlength="128"')}<p class="uyari genel" role="alert"></p><button class="btn genis">Hesap aç</button><p class="kucuk">Bilgilerini nasıl sakladığımızı <a href="/gizlilik">gizlilik sayfasında</a> okuyabilirsin.</p></form></div></section>`);
const ALAN2=(id,ad,ic)=>`<div class="alan"><label for="${id}">${ad}</label><div class="kutu">${ic}</div><p class="uyari" id="${id}-h"></p></div>`;
sayfa('siparis','Siparişi tamamla | VIGOS','Teslimat bilgileri ve sipariş özeti.',`<section class="bant ilk" id="siparis"><div id="sbos" class="metin2" hidden><h1>Sepetin boş</h1><p>Önce birkaç parça seç, sonra buraya dön.</p><a class="btn" href="/magaza">Koleksiyonu gör</a></div>
<div id="sdolu" hidden><h1>Siparişi tamamla</h1><div class="sizgara"><div><form id="fsiparis" novalidate><h2>Teslimat bilgileri</h2><div class="ikili">${alan('t-ad','Ad soyad','text',{name:'ad',auto:'name'},'maxlength="80"')}${alan('t-tel','Telefon','tel',{name:'telefon',auto:'tel'},'inputmode="tel" maxlength="22" placeholder="05xx xxx xx xx"')}
${ALAN2('t-il','İl',`<select id="t-il" name="il" required autocomplete="address-level1" aria-describedby="t-il-h"><option value="">İl seç</option>${ILLER.map(i=>`<option>${i}</option>`).join('')}</select>`)}${alan('t-ilce','İlçe','text',{name:'ilce',auto:'address-level2'},'maxlength="60"')}</div>
${ALAN2('t-adres','Adres','<textarea id="t-adres" name="adres" required rows="3" maxlength="300" autocomplete="street-address" placeholder="Mahalle, sokak, bina ve daire no" aria-describedby="t-adres-h"></textarea>')}
${ALAN2('t-not','Sipariş notu (isteğe bağlı)','<textarea id="t-not" name="not" rows="2" maxlength="300" aria-describedby="t-not-h"></textarea>')}
<p class="teslim"><b>${TESLIM}.</b> Hazırlanmaya başlayana kadar hesabından iptal edebilirsin.</p><p class="uyari genel" role="alert"></p><button class="btn genis">Siparişi tamamla</button><p class="kucuk">Bu bilgiler siparişin için saklanır ve mağaza yöneticisine iletilir. <a href="/gizlilik">Gizlilik</a></p></form></div>
<aside><h2>Sepetin</h2><div id="sozet"></div></aside></div></div><div id="stamam" class="metin2" tabindex="-1" hidden></div></section>`);
sayfa('hesap','Hesabım | VIGOS','Siparişlerin ve hesap bilgilerin.',`<section class="bant ilk" id="hesap" hidden><div class="baslik"><h1 id="hmerhaba"></h1><button class="link" id="cikis">Çıkış yap</button></div>
<div class="hizgara"><div><h2>Siparişlerin</h2><div id="siparisler" aria-live="polite"></div></div>
<div class="ayar"><h2>Bilgilerin</h2><form id="fprofil" novalidate>${alan('p-ad','Ad','text',{name:'ad',auto:'name'},'maxlength="60"')}<p class="eposta">E-posta <b id="heposta"></b></p><p class="uyari genel" role="status"></p><button class="btn">Adı kaydet</button></form>
<details><summary>Parolayı değiştir</summary><form id="fparola" novalidate>${alan('y-eski','Şimdiki parola','password',{name:'eski',auto:'current-password'})}${alan('y-yeni','Yeni parola, en az 8 karakter','password',{name:'yeni',auto:'new-password'},'minlength="8" maxlength="128"')}<p class="uyari genel" role="status"></p><button class="btn">Parolayı değiştir</button></form></details>
<details><summary>Hesabı sil</summary><form id="fsil" novalidate><p>Hesabın, sepetin ve siparişlerin kalıcı olarak silinir. Geri alınamaz.</p>${alan('s-parola','Onaylamak için parolan','password',{name:'parola',auto:'current-password'})}<p class="uyari genel" role="alert"></p><button class="btn sil">Hesabımı sil</button></form></details></div></div></section>`);
sayfa('favoriler','Favoriler | VIGOS','Beğendiğin ürünler.',`<section class="bant ilk" id="favoriler"><h1 class="tek">Favoriler</h1><div class="izgara" id="favliste">${URUNLER.map(u=>kart(u,{lazy:1})).join('')}</div><div id="favbos" hidden><p id="favm">Henüz favorin yok. Beğendiğin ürünün köşesindeki kalbe dokun, burada biriksin.</p><a class="btn" href="/magaza">Koleksiyona bak</a></div></section>`);
sayfa('parola','Yeni parola | VIGOS','Yeni parolanı belirle.',`<section class="bant ilk"><div class="gform ydar"><form id="fsifirla" novalidate hidden><h1>Yeni parolanı belirle</h1><p>Kaydedince giriş yapılır, diğer cihazlardaki oturumların kapanır.</p>${alan('s1-parola','Yeni parola, en az 8 karakter','password',{name:'parola',auto:'new-password'},'maxlength="128"')}${alan('s1-tekrar','Parolayı tekrar yaz','password',{name:'tekrar',auto:'new-password'},'maxlength="128"')}<p class="uyari genel" role="alert"></p><button class="btn genis">Parolayı kaydet</button></form><div id="sifirsiz" hidden><h1>Bu link eksik</h1><p>Mailindeki düğmeye yeniden dokun ya da yeni bir link iste.</p><a class="btn" href="/giris?unuttum">Yeni link iste</a></div></div></section>`);
sayfa('gizlilik','Gizlilik | VIGOS','VIGOS hesabında hangi bilgilerin saklandığı.',`<section class="bant ilk metin"><h1>Gizlilik</h1><p>Hesap açtığında neyi, neden sakladığımızın kısa özeti.</p>
<h2>Sakladıklarımız</h2><p>Adın, e-posta adresin, sepetin, favorilerin, siparişlerin ve sipariş verirken yazdığın teslimat bilgileri (ad soyad, telefon, adres). Son kullandığın adres bir sonraki siparişte hazır gelsin diye hesabında durur. Parolanı okuyamayız; yalnızca geri çevrilemeyen bir özeti tutulur.</p>
<h2>Neden</h2><p>Giriş yapabilmen, sepetini başka cihazda da bulman ve siparişlerini görmen ve siparişin sana ulaştırılabilsin diye. Bilgilerini reklam için kullanmayız ve satmayız.</p>
<h2>Nerede</h2><p>Site Vercel üzerinde çalışır, hesap bilgileri Neon veritabanında, Frankfurt'ta saklanır. Sipariş verdiğinde adın, e-postan, telefonun, adresin ve sipariş içeriği mağaza yöneticisine gösterilir; sipariş ve parola sıfırlama maillerini bir e-posta servisi (Gmail ya da Resend) iletir.</p>
<h2 id="cerezler">Çerezler</h2><p>Giriş yaptığında oturumunu tanıyan tek bir zorunlu çerez kullanılır. Çerezleri kabul edersen bu çerez 30 gün kalır ve her ziyaretinde süresi yenilenir. Yalnızca zorunlu dersen tarayıcıyı kapatınca silinir. Reklam ya da izleme çerezi yoktur. Tercihini sayfanın altındaki “Çerez tercihi” bağlantısından değiştirebilirsin.</p><p>Sepetin, favorilerin ve çerez tercihin ayrıca tarayıcının kendi belleğinde tutulur. Art arda hatalı girişleri durdurmak için IP adresin bir güne kadar tutulur.</p>
<h2>Silme</h2><p>Hesabım sayfasındaki “Hesabı sil” bölümünden her şeyi hemen silebilirsin.</p></section>`);
sayfa('404','Sayfa bulunamadı | VIGOS','Aradığın sayfa yok.',`<section class="bant ilk metin"><h1>Bu sayfa yok</h1><p>Adres değişmiş ya da yanlış yazılmış olabilir.</p><a class="btn" href="/magaza">Mağazaya git</a></section>`);
console.log('tamam');

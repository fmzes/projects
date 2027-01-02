export const RENK={siyah:['Siyah','#121214'],fume:['Füme','#4b4b4e'],gri:['Gri melanj','#b3b5b8'],kemik:['Kırık beyaz','#e6e4df']};
export const KAT={tisort:'Tişört',alt:'Eşofman'};
const U=(slug,ad,kat,fiyat,renkler,kisa,kumas,kalip,bakim)=>({slug,ad,kat,fiyat,renkler,kisa,kumas,kalip,bakim});
const P='30 derecede, tersten yıka. Baskının üzerinden ütü geçme.',S='30 derecede yıka. Yumuşatıcı kullanma, asarak kurut.';
export const URUNLER=[
U('simsek-tisort','Şimşek Tişört','tisort',749,['kemik','siyah'],'Etekten omuza çıkan şimşek baskı, göğüste küçük VGS logosu.','Penye pamuk, 240 g/m²','Bol kalıp, düşük omuz','P'),
U('simsek-esofman','Şimşek Eşofman','alt',1299,['siyah'],'Paçadan yukarı çıkan şimşek baskı. Şimşek Tişört ile takım olur.','Şardonlu pamuk, 320 g/m²','Baggy kalıp, geniş paça','S'),
U('vgs-tisort','VGS Tişört','tisort',749,['siyah'],'Koleksiyonun büyük logosu, altında dört uçlu yıldız.','Penye pamuk, 240 g/m²','Bol kalıp, düşük omuz','P'),
U('panel-esofman','Panel Eşofman','alt',1299,['gri'],'İki yanında dizin altına inen siyah paneller, belde VGS logosu.','Şardonlu pamuk, 320 g/m²','Baggy kalıp, geniş paça','S'),
U('yildiz-tisort','Yıldız Tişört','tisort',699,['fume'],'Yıkamalı füme zemin, göğsün ortasında tek bir yıldız.','Penye pamuk, 240 g/m²','Bol kalıp, düşük omuz','P'),
U('cakim-tisort','Çakım Tişört','tisort',749,['kemik'],'Yandan göğse uzanan büyük çakım baskı ve küçük yıldız.','Penye pamuk, 240 g/m²','Bol kalıp, düşük omuz','P'),
U('gece-esofman','Gece Eşofman','alt',1299,['siyah'],'Siyah üstüne ton sür ton şimşek ve iki yıldız.','Şardonlu pamuk, 320 g/m²','Baggy kalıp, geniş paça','S'),
U('kontur-tisort','Kontur Tişört','tisort',749,['siyah'],'Omuzdan eteğe inen ince açık çizgiler, göğüste VIGOS yazısı.','Penye pamuk, 240 g/m²','Bol kalıp, düşük omuz','P'),
U('kontur-esofman','Kontur Eşofman','alt',1299,['siyah'],'Bacak boyunca kıvrılan ince çizgiler, belde VIGOS yazısı.','Şardonlu pamuk, 320 g/m²','Baggy kalıp, geniş paça','S'),
U('hat-tisort','Hat Tişört','tisort',749,['siyah','kemik'],'İki yanda bedeni çizen ince şerit. Siyahta yıldız, kırık beyazda VGS logosu var.','Penye pamuk, 240 g/m²','Bol kalıp, düşük omuz','P'),
U('hat-esofman','Hat Eşofman','alt',1299,['siyah'],'Dış dikişi takip eden ince çizgi, belde VGS logosu.','Şardonlu pamuk, 320 g/m²','Baggy kalıp, geniş paça','S'),
U('asinma-tisort','Aşınma Tişört','tisort',749,['siyah'],'Bir yanı taş dokulu, parçalı baskı. Öteki yanı sade.','Penye pamuk, 240 g/m²','Bol kalıp, düşük omuz','P'),
U('yildiz-esofman','Yıldız Eşofman','alt',1299,['gri'],'Gri melanj, neredeyse bomboş. Belinde tek bir küçük yıldız.','Şardonlu pamuk, 320 g/m²','Baggy kalıp, geniş paça','S'),
U('kivilcim-tisort','Kıvılcım Tişört','tisort',749,['kemik'],'Köşelerinden kıvılcım sıçrayan açık renk tişört.','Penye pamuk, 240 g/m²','Bol kalıp, düşük omuz','P'),
U('yorunge-tisort','Yörünge Tişört','tisort',749,['siyah'],'Büyük yıldızın çevresinde dönen üç yay.','Penye pamuk, 240 g/m²','Bol kalıp, düşük omuz','P'),
U('yorunge-esofman','Yörünge Eşofman','alt',1299,['siyah'],'Bacağı saran yay ve dizin üstünde büyük yıldız.','Şardonlu pamuk, 320 g/m²','Baggy kalıp, geniş paça','S'),
U('sade-tisort','Sade Tişört','tisort',699,['fume'],'Yıkamalı füme, göğüste yalnızca VIGOS yazısı.','Penye pamuk, 240 g/m²','Bol kalıp, düşük omuz','P'),
U('viraj-esofman','Viraj Eşofman','alt',1299,['gri'],'Gri melanj üstünde dize doğru daralan koyu gri kıvrımlar.','Şardonlu pamuk, 320 g/m²','Baggy kalıp, geniş paça','S'),
U('kuyruklu-yildiz-tisort','Kuyruklu Yıldız Tişört','tisort',749,['siyah'],'Göğüste büyük yıldız, arkasında eteğe akan izler.','Penye pamuk, 240 g/m²','Bol kalıp, düşük omuz','P'),
U('dalga-esofman','Dalga Eşofman','alt',1299,['siyah'],'Dizde içe, paçada dışa kıvrılan tek açık çizgi.','Şardonlu pamuk, 320 g/m²','Baggy kalıp, geniş paça','S'),
U('cizik-tisort','Çizik Tişört','tisort',749,['fume'],'Yıkamalı koyu zemin, eteğinden yukarı tırmanan çizikler.','Penye pamuk, 240 g/m²','Bol kalıp, düşük omuz','P'),
U('kanat-esofman','Kanat Eşofman','alt',1299,['gri'],'Dizin altında kanat gibi açılan siyah paneller.','Şardonlu pamuk, 320 g/m²','Baggy kalıp, geniş paça','S'),
U('capraz-tisort','Çapraz Tişört','tisort',749,['siyah'],'Göğsü çapraz kesen dev VGS logosu, siyah üstüne koyu gri.','Penye pamuk, 240 g/m²','Bol kalıp, düşük omuz','P'),
].map(u=>({...u,bakim:u.bakim==='P'?P:S}));
export const BEDEN=['XS','S','M','L','XL','XXL'];
export const KOMBIN={
 Şimşek:[['simsek-tisort','kemik'],['simsek-esofman','siyah']],
 Yörünge:[['yorunge-tisort','siyah'],['yorunge-esofman','siyah']],
 Panel:[['vgs-tisort','siyah'],['panel-esofman','gri']],
 Sade:[['sade-tisort','fume'],['yildiz-esofman','gri']]};
export const tl=n=>n.toLocaleString('tr-TR')+' TL';
export const UCRETSIZ=1500, KARGO=79;
/* Kargo ve iade metinleri tek yerde dursun. */
export const TESLIM='En geç 7 gün içinde elinde';
/* Ürün görseli: küçük (600) ve büyük (1200) hali; tarayıcı ekrana uygun olanı seçer. */
export const resim=(s,r)=>({src:`/urunler/${s}-${r}.webp`,srcset:`/urunler/${s}-${r}-k.webp 600w, /urunler/${s}-${r}.webp 1200w`,kucuk:`/urunler/${s}-${r}-k.webp`});

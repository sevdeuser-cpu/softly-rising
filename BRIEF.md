# The Softly Rising — Project Brief (kararlar)

## Kullanıcının ilk komutları (değişmez gereksinimler)
- Viral potansiyelli YouTube Shorts'u **sürekli ve otomatik** üreten sistem
- Merak uyandıran, gerektiğinde bilgi veren içerik
- **Animasyonlu**, **İngilizce**, ortalama **≤60 sn**, **altyazılı**
- Seslendirme: **Google TTS** (Cloud Text-to-Speech) — anahtar gelene kadar geçici yerel TTS (Kokoro)
- **Ses tasarımı kodla sentezlenecek**: geçişler, tınılar, vurgular, arka plan atmosferi (sample yok)
- **Profesyonel motion graphics** kalitesi

## Kanal
- Mevcut kanal: **The Softly Rising** (eski kadın kanalı, ~22 abone) — isim korunuyor
- Kimlik: kullanıcının mevcut PP (altın "SR" monogram, çiçek dalı, hilal) ve banner'ı (masalsı balkon, dolunay, gül, şato, altın-pembe şafak)
- Slogan: **Heal. Glow. Rise.** · alt slogan önerisi: "Fairytales written in the stars."
- **Video görsel stili (kesin):** referans videolar gibi **düz vektör animasyon**, her madde için anlamı oynayan mini sahne,
  üstte gün/burç başlığı + sayaç (örn. "3 / 7"), altta kelime kelime altyazı. Masalsı/painterly stil videolarda KULLANILMAZ.
- **İmza palet ("rising hour"):** patlıcan moru gökyüzü (#2a1633→#8c3f5e) → mercan/şeftali ufuk (#e9786a, #ffc79a),
  mor dağ katmanları, şampanya altını yazılar (#f6d49a). Gece laciverti KULLANILMAZ (referansla/rakiplerle aynı).
- **Kalıcı ana karakter:** banner'daki kız — sarı dalgalı saç, şeftali kurdele, şampanya elbise. Erkek karakter: mor gömlek.
- Yazı: başlıklar Cinzel (altın), altyazı Cormorant Garamond, etiketler Jost.
- Seslendirme tonu: **fısıltılı, masalsı hikâye anlatıcısı** (geçici: Kokoro af_nicole 0.7 + af_heart 0.3)
- Estetik kadınsı; **içerik cinsiyetsiz** ("you" hitabı, girls/queens yok)
- İkamet ülkesi: Türkiye · video dili: English · kategori: Entertainment · çocuklara özel değil

## Konsept: Astroloji Shorts (referans videoların formatında, bize özgü renk ve karakterle)
Referans: @astrohanetr (format ilhamı; içerik kopyalanmaz). İçerik ayakları (güncellendi 2026-11-26: astroloji + kişisel gelişim + spiritüel):
1. Burç & ilişki listeleri (%25) — 12 burç, "01/12" sayaç, sahne başına mini hikâye
2. Doğum günü / numeroloji / ay evresi (%10)
3. Gökyüzü takvimi: dolunay isimleri, retrolar, tutulmalar (%15)
4. Gerçek bilgi & mit: takımyıldız mitleri, astronomi gerçekleri (%10)
5. **Kişisel gelişim** (%20) — burca göre ya da genel: bırakılacak alışkanlıklar, özgüven, sınır koyma, yıl sonu/yeni başlangıç
6. **Spiritüel** (%20) — ay ritüelleri, niyet/manifest, sezgi, enerji, tarot/kristal anlamları (gelenek olarak anlatılır)
Spiritüel/gelişim sınırı: sağlık/tedavi iddiası yok ("kristal iyileştirir" denmez), para vaadi yok; ritüel = yansıma ve niyet.

## EN SON KARARLAR (2026-12-01): her Shorts farklı görünür ve farklı ses verir
- Kullanıcı: "Bütün Shorts'lar fabrikadan çıkmış gibi; aynı efektler, aynı renk. Her videoda farklı ses efektleri, duygulara yönelen cümle kalıpları ve farklı tasarım istiyorum."
- **7 stil** (`"look": {"style": ...}`): rising (Gün Batımı), moonlight (Ay Işığı), cosmic (Kozmik Masal), ember (Ateş ve Tutku), healing (Şifa Bahçesi), dawn (Altın Şafak), frost (Kış Ayazı).
  - Her stilin kendine ait parçaları var: renk, arayüz vurgu rengi, mekân, yazı, yumuşak geçiş (veil / sparkle / glowfade / defocus / dissolve / frostfade), parçacık (yıldız tozu / kutup ışığı / kıvılcım / yaprak / altın toz / kar) ve **ses profili**.
  - Ses profili de tamamen değişir: akor, enstrüman (müzik kutusu, arp, kalp atışı, kalimba + tibet çanağı, gitar, glockenspiel), ortam (dalga, cırcır, ateş, yağmur, kuş, kış rüzgarı) ve geçiş efekti (kağıt, glissando, gümleme, rüzgar çanı, parıltı, zil).
- **9 anlatım tarzı:** content/anlatim_tarzlari.md. **Duygu cümlesi kalıpları:** content/duygu_kaliplari.md. Kaynak: astrohanetr referansları, Aura ve Aralık/Nefesyon.
- Aynı tarz ya da stil arka arkaya iki kez kullanılmaz. Geçişler hâlâ yumuşak; whip/zoom/iris yok.
- Bu bölüm, aşağıdaki "rising + classic sabit" kuralının yerine geçer.

## EN SON KARARLAR (2026-11-27)
- **Geçişler yumuşak:** varsayılan `classic` = yumuşak çapraz geçiş (`soft`, ~0,7 sn). Savrulma/zoom/daire (`legacy`) ve
  "pro" efektler kullanılmaz.
- **Format:** burç burç liste değil; kullanıcının verdiği konu tek bir hikâye/senaryo olarak anlatılır (örnek: 013).
  Seslendirme teknik detay değil, izleyicinin iç dünyasında hissedeceği ve yapacağı şeyleri söyler ("you").
  Tarih geçen olaylarda "tomorrow" değil tarih söylenir ("On November 28th").
- **Karakterler:** ana kız + mor gömlekli erkek. İkinci bir kadın (Mira vb.) kullanılmaz.
- Önce senaryo (Türkçe çevirisiyle) → onay → örnek kareler → onay → render.
- Kullanıcıyla her şey **Türkçe** (sorular, seçenekler, açıklamalar).

## ÖNCELİKLİ KARAR (2026-11-26): ilk Shorts'ların tarzına dön
- Kullanıcı: "İlk yaptığın Shorts'lar iyiydi; son yaptıkların olmadı; yeni geçişler çok yapay."
- Referans tarz = 001–006: rising hour paleti, dağlar, Cormorant altyazı, **classic geçişler** (whip / zoom / iris).
- `motion` her zaman `classic`. `pro`/`demo` geçişleri (lib_transitions.js) ve dreamy/snappy/storybook sadece kullanıcı isterse.
- Aşağıdaki "format çeşitliliği" ve "görsel çeşitlilik" bölümleri bu karar netleşene kadar beklemede: kullanıcıya hangisinin kalacağı sorulacak.

## Format çeşitliliği (karar 2026-11-26) — her Short liste değil; hikâye anlatılır
- Kullanıcı: "Shorts hep aynı tarzda, bir hikâye anlatılsın; burçlar + spiritüel yaşam, hep aynı tarz olmasın."
- Formatlar (döner; her 3 Short'tan en az 1'i hikâye):
  1. **Star Tales** — özgün mini masal (başı/ortası/sonu, sonda bir burca veya spiritüel derse bağlanır). Sayaç/madalyon yok,
     her sahnenin kendi mekânı (`"set"`) ve kamera planı (`"cam": {"from":[ölçek,x,y],"to":[…]}`), `"gap": 0.45` ile nefesli anlatım,
     `motion: storybook`. Örnek: 009 "The Girl Who Borrowed the Moon".
  2. **POV hikâye** — "POV: you're a Scorpio and…" ikinci tekil şahıs, tek karakterin bir günü/anı.
  3. **Burçlar tek hikâyede** — 12 burç aynı olayda (aynı partide, aynı yolculukta) karakter olarak.
  4. **Mektup** — "a letter from the moon / from your future self" kâğıt üstünde el yazısı.
  5. **Liste** — mevcut "01/12" formatı (artık sadece biri).
  6. **Mit anlatımı** — gerçek takımyıldız mitleri storybook hareketiyle.

## Görsel çeşitlilik (karar 2026-11-26) — her video bir öncekinden farklı görünür
- Sabit imza: kız (ana karakter), altın Cinzel başlık, SR kapanış + imza ses. Diğer her şey döner.
- `script.json` → `"look": {"palette","set","caption","motion"}`:
  palette: rising · moonlit · ember · dawn · mist — set: mountains · balcony · rooftop · sea · garden · room · forest —
  caption: pop · italic · bodoni · clean · fraunces — motion: classic · dreamy (çözülme+ışık) · snappy (kayma/kart çevirme) · storybook (sayfa çevirme).
- **Rotasyon kuralı:** art arda iki video aynı palette, set veya motion kullanmaz; caption da döner.
- **Kadro** (`engine/lib_cast.js`): kız + erkek + mira (kıvırcık, koyu ten), nana (gümüş topuz, şal), kai (kısa saç, hardal kazak),
  ren (küt saç, gözlük), noor (başörtülü/sargılı saç), kedi. Her videoda kızın yanında en az bir farklı yardımcı karakter; dönüşümlü.
- **Konu → mekân / obje / hareket:**
  | Konu | Mekân | Palet | Hareket | Objeler (`engine/lib_props.js`) |
  |---|---|---|---|---|
  | aşk & ilişki | garden, balcony | rising, ember, mist | classic, snappy | envelope, tea, phone, heart |
  | ay & gökyüzü | sea, balcony | moonlit | dreamy | crystalBall, candle |
  | kişisel gelişim / kariyer | rooftop, mountains, sea | dawn, ember | snappy | journal, plant, hourglass, key, note, mirror |
  | öz bakım / iyileşme | room | mist, dawn | dreamy | candle, tea, journal, plant |
  | spiritüel / sezgi / ritüel | forest, room | moonlit, mist | dreamy | candle, crystal, incense, tarot, dreamcatcher |
  | bilgi & mit | balcony, mountains | rising, moonlit | storybook | tarot, hourglass, key |

Viral bileşenler: kendini bulma (burç/gün), duygusal onay, yorum tetikleyici ("comment your day"),
paylaşım tetikleyici ("send this to…"), ilk 1 sn kanca, ilerleme sayacı.
Kaçınılacaklar: felaket/siyaset tahmini, para/sağlık vaadi, şablon tekrar (her video farklı sahneler).

## Uzun videolar (karar 2026-11-26)
- Stil: **anime cel-shading** (gölge/ışık/kontur ışığı), 16:9, aynı "rising hour" paleti ve aynı kız (sarı dalgalı saç,
  şeftali kurdele, şampanya elbise). Shorts düz vektör kalır. Test: `engine/style_tests/anime.html`.
- Kız üç görünüşle kullanılır: arkadan, profil ve önden anime yüz (karar 2026-11-26, taslak `engine/style_tests/anime_faces.html`).
  Önden yüz "sevimli/yumuşak" sürüm: yuvarlak yüz, kısa çene, büyük yumuşak gözler (3 parıltı), ince kaş, belirgin allık (`engine/anime/anime_lib.js`).
- Uzun videoda da Shorts'taki yardımcı kadro (mira, nana, kai, ren, noor, kedi; anime hâlleri `engine/anime/cast_long.js`) ve her burca bir "2027 ritüeli".
- Erkek karakter (mor gömlek, koyu saç) Shorts'taki gibi hikâye gerektiğinde eklenir: aşk, arkadaşlık, ortaklık anları
  (karar 2026-11-26, taslak `engine/style_tests/anime_man.html`). Video hem kadın hem erkek izleyiciye hitap eder.
- Belirli bir anime/oyun karakterine veya sahnesine benzetilmez; karakter ve mekânlar bize ait.
- İlk uzun video: "2027 for Every Sign" (12–14 dk), plan: `content/longform_2027_plan.md`.

## Para
Shorts RPM düşük → gelir: uzun video hunisi, kişiye özel rapor (PDF, otomatik), affiliate, TikTok (uygunsa).

## Bekleyenler
- Google Cloud API anahtarı: TTS + YouTube Data API + Gemini (görsel üretim)
- Banner alt sloganı güncelleme · banner ≥2048×1152

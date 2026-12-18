# Kopernik Pizza: Recep'in Mesaisi 3D

Link: https://salihpiraz.github.io/kopernik-pizza-3d/
Hazırlayan: Salih

## Fikir
Tarayıcı üzerinde doğrudan çalışan, üçüncü şahıs (third-person) açık dünya 3D pizza teslimat oyunudur. Türk popüler kültürünün ikonik karakteri Recep İvedik'i ve "Kopernik Pizza" konseptini canlı mahalle dinamikleriyle (Akasya Durağı, Polis Karakolu, Cumhurbaşkanlığı Külliyesi, mahalle kıraathanesi ve şantiyeler) birleştirerek hem eğlenceli bir web oyunu deneyimi arayan oyunculara hem de tarayıcı tabanlı 3D grafik ve harita etkileşimini incelemek isteyen ziyaretçilere hitap eder. Klasik teslimat oyunlarından farklı olarak; müşterinin pizzasını yolda yiyip teslimat kapısında yakalanma, dinamik göbek büyümesi ve özel mekânlara göre değişen kovalamaca/pataklama senaryolarıyla mizahi bir risk-ödül döngüsü sunar.

## İmza etkileşimi
**Müşterinin Pizzasını Yeme ve Teslimat Kapısında Yüzleşme (Gecikmeli Kaos Mekaniği):** Oyuncu `1` tuşuyla açtığı oyun içi akıllı telefondan ("Kopernik Kurye") dinamik bir sipariş kabul edip dükkândan sıcak pizzayı aldıktan sonra, teslimat yolundayken `X` tuşuna basarak müşterinin pizzasını kendisi yiyebilir. Bu eylem 3D yeme animasyonu ve kırıntı partikülleri eşliğinde Recep'in tokluk/enerji barını `%100` doldurup göbeğini büyütür; ancak oyuncu boş kutuyla adrese ulaştığında müşteri kapıda öfkeyle karşılayıp artikülasyonlu tokat/yumruk animasyonu ve sentezlenmiş pataklama sesleriyle Recep'i yere serer, enerjisini `-35%` düşürür ve siparişin türüne göre (Polis Karakolu ekip otoları, Külliye'nin çapraz çakarlı siyah VW Passat'ları veya Akasya Durağı taksileri) şehir çapında sirenli/kornalı kovalamaca başlatır. Ayrıca `M` tuşuyla açılan interaktif büyük harita üzerinden şehirdeki yapılara GPS pini bırakma ve `1` tuşlu telefon arayüzü ile 3D dünya arasındaki çift yönlü etkileşim bu deneyimi tamamlar.

## Görsel dil
- **Tarz ve neden bu tarz:** Canlı renklere sahip, gölgeli **stilize low-poly / chunky 3D** sanat tarzı tercih edildi. Hem Recep İvedik karakterinin karikatürize oranlarına uyum sağladığı hem de harici ağır 3D model dosyalarına ihtiyaç duymadan tarayıcıda yüksek kare hızıyla (FPS) akıcı çalıştığı için bu stil seçildi.
- **Renkler (hex kodlarıyla) ve yazı tipleri:**
  - Kopernik Turuncusu (Ana Vurgu & Motor): `#E85D04`
  - Sıcak Pizza Sarısı (Uyarılar, Göstergeler & Taksiler): `#F48C06` / `#FFD166`
  - Gece & HUD Arka Planı (Buzlu Cam Kartlar): `#12151C`
  - Asfalt & Şehir Gri Tonları: `#2B2D42` / `#EDF2F4`
  - Protokol & Karakol Vurguları (Siyah Passat, Kırmızı/Mavi Çakar): `#0B0D10`, `#EF233C`, `#3A86FF`
  - Yazı Tipleri: HUD arayüzü, telefon ekranı ve giriş ekranındaki Bento Grid kutucuklarında yüksek okunabilirlik için modern sans-serif ailesi (`Inter`, `Segoe UI`, `system-ui, sans-serif`).
- **Görsellerimi nasıl ürettim: hangi araç, stil cümlem ve örnek bir prompt:**
  - Projede dışarıdan statik 2D görsel veya ağır `.glb` dosyası yüklemek yerine tüm yüzey dokuları (Recep'in çizgili gömleği, yüz ifadeleri, Kopernik Pizza logosu, bina pencereleri, VW amblemi ve tabelalar) kod içinde **HTML5 Canvas API (`THREE.CanvasTexture`)** ile prosedürel olarak üretildi; mimari ve karakter tasarımları ise **Gemini** ve **Antigravity** iş birliğiyle Three.js geometrileri (`THREE.Group`, `ExtrudeGeometry`) üzerinden kodlandı.
  - *Stil cümlem:* "Canlı renklere sahip, gölgeli, stilize low-poly / chunky 3D mahalle ve şehir atmosferi; harici dosya bağımlılığı olmadan kod içi prosedürel dokularla üretilmiş karikatürize karakterler ve detaylı araçlar."
  - *Örnek bir prompt:* `"Kopernik Pizza: Recep'in Mesaisi 3D oyunu için harici .glb veya .png dosyalarına bağımlı kalmadan tüm 3D karakter, motor ve bina modellerini hiyerarşik THREE.Group geometrileriyle; tüm yüzey dokularını (çizgili gömlek, yüz detayları, Kopernik Pizza logosu, bina pencereleri) ise kod içinde dinamik CanvasTexture üreterek oluştur."`

## Teknolojiler ve kütüphaneler
- **Three.js (`three`):** Tüm 3D sahnenin, ışıklandırmanın (`DirectionalLight`, `HemisphereLight`, `PointLight`), gerçek zamanlı gölgelerin (`PCFSoftShadowMap`), prosedürel 3D karakter/araç/bina modellerinin, partikül efektlerinin ve üçüncü şahıs takip kamerasının oluşturulmasını ve render edilmesini sağlar.
- **TypeScript:** Oyun döngüsü, AABB çarpışma algılama, yapay zekâ trafik/yaya hareketleri, dinamik sipariş havuzu ve durum yönetimini tip güvenli ve modüler (`CityBuilder`, `RecepCharacter`, `KopernikScooter`, `MissionSystem`, `HUDManager`, `SoundEngine`) biçimde organize eder.
- **Vite:** Geliştirme sunucusunu çalıştırır ve projeyi `base: './'` göreceli yol yapılandırmasıyla GitHub Pages üzerinde dosya yolu hatası vermeden çalışacak statik `dist` paketine derler.
- **HTML5 Canvas API (`CanvasTexture` & Harita Çizimi):** 3D nesnelerin yüzey kaplamalarını dinamik olarak üretir; ayrıca sol alttaki dairesel mini-harita ve `M` tuşuyla açılan interaktif tam ekran şehir haritasını gerçek zamanlı çizer.
- **Web Audio API:** Harici ses dosyalarına ihtiyaç duymadan hıza duyarlı scooter motor sesini, kornayı, pataklama/tokat seslerini, polis sirenini, radar flaşını ve telefon bildirimlerini tarayıcıda gerçek zamanlı sentezler.
- **Pointer Lock API & LocalStorage:** Oyuna başlandığında fare imlecini kilitleyerek doğrudan mouse ile 360° kamera kontrolü sunar, telefon (`1`) veya harita (`M`) açıldığında imleci serbest bırakır ve kazanılan bakiye/istatistikleri tarayıcıda saklar.

## Yapay zekâ ile nasıl çalıştım
- **Kullandığım araçlar:** Oyun kurgusu, prompt mühendisliği, hata ayıklama (GitHub Actions / Vite yapılandırması) ve senaryo geliştirme için **Gemini**; doğrudan proje dosya yapısını oluşturma, Three.js sahnesini kodlama ve iteratif güncellemeleri uygulama için **Antigravity** (AI kodlama ajanı) kullanıldı.
- **En çok işe yarayan üç prompt:**
  1. *Sıfır Bağımlılık & Çekirdek Mimari Promptu:* Tüm 3D modelleri `THREE.Group` ile, dokuları `CanvasTexture` ile ürettirip GitHub Pages'te 404 dosya yolu hatası çıkmasını engelleyen ilk kurulum promptu.
  2. *Görsel ve Mekânsal Yükseltme Promptu:* Cumhurbaşkanlığı Külliyesi, Polis Karakolu (iç mekânıyla birlikte), çapraz çakarlı siyah VW Passat'lar, inşaat alanları ve kaçan vatandaş yapay zekâsını ekleyerek şehri yaşayan bir metropole dönüştüren prompt.
  3. *Gecikmeli Yüzleşme & Pataklama Mekaniği Promptu:* Müşteri pizzasını yolda yeme (`X`), adrese boş kutuyla gidince artikülasyonlu vurma animasyonu, yere düşme fiziği ve Web Audio pataklama sesi ekleyen güncelleme promptu.
- **Ajanın yanlış yaptığı ve benim düzelttiğim bir şey:**
  - Motora (`F` tuşu) binildiğinde kask geometrisi küp kafayla aynı boyutta üretildiği için karakterin kafa köşeleri ve göbeği kask ile kurye ceketinin dışına taşıyordu (*clipping*). Ayrıca Külliye önündeki figür ilk aşamada yüz dokusu olmadan boş küre ve yanları gri kutularla oluşturulmuştu. Görsel geri bildirim vererek yaya mesh'lerinin motorda gizlenmesini, kaskın `%20` büyütülüp vizör eklenmesini ve yüz detaylarının yüksek çözünürlüklü `CanvasTexture` ile yeniden çizilmesini sağladım.
  - Ek olarak, pizzayı yolda yer yemez müşterinin oyuncunun yanına ışınlanıp gri baloncuklar içinde saldırması gerçekçiliği bozuyordu; bunu "yolda ye → teslimat noktasında yüzleş ve gerçek vurma animasyonuyla dayak ye" kurgusuna çevirttim.
- **İlk hâlden son hâle yaptığım en önemli tasarım değişikliği ve nedeni:**
  - Başlangıçta yalnızca kazanç biriktirilen ve düz metin kurallarıyla açılan tekdüze bir teslimat döngüsü vardı. Kazanılan paranın ve oyundaki mizahın oynanışa etki etmesi için **Açlık/Tokluk & Dinamik Göbek** mekaniğini, **Müşteri Pizzasını Yeme (`X`)** riskini, **Akasya Durağı / Kıraathane / Hız Radarı** noktalarını ve düz yazı yerine **Bento Grid** kutucuklarından oluşan modern bir **Giriş Ekranını** ekledim. Böylece oyun sıradan bir teslimat simülasyonundan çıkıp sürprizli bir açık dünya deneyimine dönüştü.
- **Yapay zekânın önerdiği ama kabul etmediğim bir şey ve nedeni:**
  - Yapay zekâ ilk aşamada oyun konsepti olarak neon sokaklarda geçen klasik bir arcade polis kovalamacası veya soyut küplerle bulmaca oyunları önerdi; ayrıca kazanılan parayla yakıt alma veya dükkân yükseltme gibi klasik yönetim mekanikleri sundu. Ancak ben karakterle açık dünyada özgürce yürünebilen, Türk popüler kültür öğelerini barındıran gerçek 3D bir atmosfer istediğim için bunları reddettim ve paranın doğrudan Recep'in karnını doyurmasına (`Tokluk / Göbek`) odaklanan mekaniği seçtim.

## Zorluklar ve öğrendiklerim
- **GitHub Pages & Vite Derleme Süreci:** Projeyi GitHub Pages'e yüklediğimde tarayıcı derlenmemiş TypeScript dosyalarını okuyamadığı için yalnızca ham HTML metinleri göründü. `vite.config.ts` içine `base: './'` ekleyerek ve `.github/workflows/deploy.yml` dosyasında `build` ile `deploy` adımlarını ayırıp Windows kaynaklı `tsc: Permission denied` izin sorununu `chmod +x node_modules/.bin/*` ile aşarak otomatik yayın hattını kurmayı öğrendim.
- **3D Geometri Çakışmaları ve Kamera Kontrolleri:** Harici 3D model kullanmadan kodla karakter ve araç modellerken parça ölçeklerinin hassas ayarlanması gerektiğini; ayrıca basılı tutarak kamera döndürmek yerine **Pointer Lock API** kullanarak oyun içi UI (`1`, `M`) ile 3D kamera kontrolü arasında kesintisiz geçiş sağlamanın kullanıcı deneyimini doğrudan belirlediğini deneyimledim.

## Kaynaklar ve lisanslar
- **3B Modeller ve Dokular:** Projede harici 3B model (`.glb`/`.obj`) veya hazır görsel varlık kullanılmamıştır. Tüm karakterler, araçlar, binalar ve kaplamalar Three.js geometrileri ve HTML5 `CanvasTexture` kullanılarak proje kapsamında sıfırdan kodlanmıştır (Proje Özgün Üretimi).
- **Ses Efektleri:** Harici ses dosyası kullanılmamış; tüm motor, korna, siren, radar ve darbe sesleri tarayıcının yerleşik **Web Audio API** arabirimi ile gerçek zamanlı sentezlenmiştir.
- **Yazı Tipleri ve İkonlar:** İşletim sistemi arayüz yazı tipleri (`Inter`, `Segoe UI`, `system-ui`) ve standart Unicode emoji ikonları kullanılmıştır.
- **Açık Kaynak Kütüphaneler:** Three.js (MIT Lisansı), Vite (MIT Lisansı), TypeScript (Apache-2.0 Lisansı).

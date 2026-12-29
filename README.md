# Osmanlı Türkçesi – Yazı Sistemleri

Osmanlı Türkçesinin farklı azınlıklara ait yazı sistemlerini öğrenmek için hazırlanmış, çevrim dışı çalışabilen ilk arayüz. İbrani harfli Türkçe bölümü kullanılabilir; Karamanlıca ve Ermeni harfli Türkçe bölümleri geliştirme aşamasındadır. Özellikle tarihçiler ve arşiv araştırmacıları için tasarlanmıştır. Arayüz ve kaynak kodun açıklamaları Türkçedir.

## Kullanım

1. Node.js 22 (LTS) kurunuz.
2. Bu dizinde bir terminal açınız.
3. `npm ci` ve ardından `npm run dev` komutlarını çalıştırınız.
4. Tarayıcıda `http://localhost:3000` adresini açınız.

Windows PowerShell'de komut dosyası kısıtlaması varsa `npm.cmd ci` ve `npm.cmd run dev` kullanınız.

## İlk sürüm

- Dört metin, toplam 15 bölüm.
- İbrani harfli özgün metin, giriş kutusu, denemeden sonra açılan Latin harfli kaynak aktarımı.
- Türkçe karakterleri koruyan ve eklenen/eksik harfler yüzünden sonrasını tümüyle yanlış boyamayan karşılaştırma.
- İngilizce QWERTY ve standart İbrani klavyesi eşleştirmesi; harf örnekleri ve seçili harfin vurgulanması.
- Metin/bölüm seçimi, önceki/sonraki bölüm ve tarayıcıya kaydedilen ilerleme.
- Açık/koyu tema, mobil düzen, azaltılmış hareket tercihi.
- İstemci tarafında işleme: hesap, sunucu, ses, ağ isteği veya API anahtarı gerektirmez.

## Veri ve kapsam

Verilen sunumun 2, 5 ve 8. sayfaları ile verilen iki sayfalık dokümanın 1. sayfasındaki seçilmiş metinler kullanılmıştır. PDF metin katmanından aktarılan parçalardaki yön işaretleri ve satır sonları temizlenmiştir; metinler henüz özgün sayfalara karşı tek tek denetlenmiş bilimsel bir edisyon değildir. Sorunlu ve belirsiz dizilerin bir kısmı dışarıda bırakılmıştır. Latin aktarım kaynakta verildiği biçime yakındır, modern Türkçeye çeviri değildir. Fark sayısı kaynak aktarımını ölçer; başka geçerli tarihî okumaların doğruluğunu belirlemez.

Klavye eşleştirmeleri Windows Hebrew (Standard), Hebrew (Standard, 2018), Greek ve Armenian Eastern düzenlerinin temel (Shift kullanılmadan) katmanını esas alır. Düzenler fiziksel QWERTY tuş konumlarıyla eşleştirilmiştir; hedef yazıyla yeniden yazma alıştırması sonraki sürümde eklenecektir. Kaynaklar: https://www.kbdlayout.info/kbdhebl3/shiftstates , https://www.kbdlayout.info/kbdhebsi/shiftstates , https://www.kbdlayout.info/kbdhe/shiftstates , https://www.kbdlayout.info/kbdarme/shiftstates . Yazı sistemi düğmelerindeki diğer alfabeli başlıklar geçici sesletim aktarımlarıdır; tarihî kaynaklarda belgelenmiş adlar olarak sunulmaz.

## Geliştirme

- `src/app/corpus.ts`: yazı sistemi, metinler, bölümler, kaynak ve sayfa bilgileri; bağlamsal örnekler.
- `src/app/practice.ts`: karşılaştırma ve normalleştirme.
- `src/app/page.tsx`: okuma, alıştırma, harf başvurusu, tema ve ilerleme.
- `src/app/globals.css`: arşivsel okuma düzeni; Fabio Crameri'nin Scientific Colour Maps lapaz ve davos renk dizilerinden, ApTViz'deki renk değerleriyle uyarlanan vurgu renkleri.
- `tests/practice.test.cjs`: karşılaştırma ve veri bütünlüğü sınamaları.

Rashi veya farklı Osmanlı yazı sistemlerini eklemek için `scripts` ve `passages` veri yapıları genişletilebilir. Rashi kendi yazı tipi/harf görselleri ve doğrulanmış örnekleriyle ayrı bir modül olarak ele alınmalıdır. Şu anda yalnızca standart İbrani harfleri işlenir.

## Denetim ve dağıtım

```sh
npm test
npm run typecheck
npm run build
```

Arayüz davranışları ayrıca `tests/ui.test.cjs` ile sınanır. Derleme tamamlandıktan sonra `npm start` ile yerel üretim önizlemesi açılabilir.

Üretim derlemesi sunucusuz statik dosyaları `out/` dizinine çıkarır. Bu dizini statik bir web barındırma sağlayıcısında yayımlayabilirsiniz. Kişisel GitHub Pages sitenizde /projects/osmanli-yazi-sistemleri/ alt dizininde yayınlamak için SITE_BASE_PATH=/projects/osmanli-yazi-sistemleri npm run build komutunu kullanınız. out/ dizininin içeriğini sitenizin projects/osmanli-yazi-sistemleri/ dizinine kopyalayınız. Site başka bir kök yol altında yayınlanıyorsa SITE_BASE_PATH değerini o yol ile birleştiriniz.

Kaynak belgeler yayımlanmamıştır. Metinler ve aktarımların kamusal dağıtımına ilişkin izinleri, siteyi yayımlamadan önce ilgili kaynak sahipleriyle kontrol ediniz.








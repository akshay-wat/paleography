# Osmanlı Türkçesi – Azınlık Alfabelerini Öğrenme Aracı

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

## Geliştirme

- `src/app/corpus.ts`: yazı sistemi, metinler, bölümler, kaynak ve sayfa bilgileri; bağlamsal örnekler.
- `src/app/practice.ts`: karşılaştırma ve normalleştirme.
- `src/app/page.tsx`: okuma, alıştırma, harf başvurusu, tema ve ilerleme.
- `src/app/globals.css`: arşivsel okuma düzeni; Fabio Crameri'nin Scientific Colour Maps lapaz ve davos renk dizilerinden, ApTViz'deki (asizemore) renk değerleriyle uyarlanan vurgu renkleri.
- `tests/practice.test.cjs`: karşılaştırma ve veri bütünlüğü sınamaları.

Rashi veya farklı Osmanlı yazı sistemlerini eklemek için `scripts` ve `passages` veri yapıları genişletilebilir. Rashi kendi yazı tipi/harf görselleri ve doğrulanmış örnekleriyle ayrı bir modül olarak ele alınmalıdır. Şu anda yalnızca standart İbrani harfleri işlenir.










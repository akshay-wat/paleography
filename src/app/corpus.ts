// Her yazı sistemi kendi metin yönünü ve harf envanterini tanımlar.
// Yeni bir Rashi, Ermeni veya Rum harfli modül eklemek için aynı veri yapısı kullanılabilir.
export type Script = {
  id: string;
  name: string;
  direction: "rtl" | "ltr";
  language: string;
  alphabet: string[];
  finalForms: string[];
};
export type WordExample = { original: string; latin: string };
export type Excerpt = {
  id: string;
  original: string;
  latin: string;
  examples: WordExample[];
  note?: string;
};
export type Passage = {
  id: string;
  title: string;
  scriptId: string;
  source: string;
  page: number;
  excerpts: Excerpt[];
};

export const scripts: Record<string, Script> = {
  hebrew: {
    id: "hebrew", name: "İbrani harfleri", direction: "rtl", language: "tr-Hebr",
    alphabet: Array.from("אבגדהוזחטיכלמנסעפצקרשת"),
    finalForms: Array.from("ךםןףץ"),
  },
};

const w = (original: string, latin: string): WordExample => ({ original, latin });

// Örnekler yalnızca verilen iki belgeden seçilmiştir.
// Latin sütununda kaynakların aktarımı korunur; metin günümüz Türkçesine çevrilmez.
// PDF metin katmanının yön işaretleri ve satır sonları kaldırılmıştır.
// Şüpheli veya bozuk çıktılar içeren bazı bölümler şimdilik alınmamıştır.
export const passages: Passage[] = [
  {
    id: "istasyon", title: "Dünyada en büyük istasyon", scriptId: "hebrew",
    source: "Slides Week 5 – 5. Hafta", page: 2,
    excerpts: [
      {
        id: "istasyon-1",
        original: "בוו אהסטאסייונין אהב'רופאדה ב'ה יאחוד אמהריקאדה בוולוונמאקדה אולדיגינה אלדאנמאמאלידיר.",
        latin: "Bu istasyonun Avrupa ve yahut Amerika’da bulunmakta olduğuna aldanmamalıdır.",
        examples: [w("בוו","Bu"),w("אהסטאסייונין","istasyonun"),w("ב'ה","ve"),w("יאחוד","yahut"),w("אמהריקאדה","Amerika’da")],
      },
      {
        id: "istasyon-2",
        original: "ג'יךאנין אהן בייווק אהסטאסיוני שימדי ךינדיסטאנדהדיר.",
        latin: "Cihanın en büyük istasyonu şimdi Hindistan’dadır.",
        examples: [w("ג'יךאנין","Cihanın"),w("אהן","en"),w("בייווק","büyük"),w("שימדי","şimdi"),w("ךינדיסטאנדהדיר","Hindistan’dadır")],
      },
      {
        id: "istasyon-3",
        original: "בוו אהסטאסייון בומבאידה אולווב און סהנהדהן ביר",
        latin: "Bu istasyon Bombay’da olup on seneden beri",
        examples: [w("אהסטאסייון","istasyon"),w("בומבאידה","Bombay’da"),w("אולווב","olup"),w("און","on"),w("סהנהדהן","seneden")],
        note: "Cümlenin ilk bölümü.",
      },
      {
        id: "istasyon-4",
        original: "אינשאאטינה דהב'אם אידילמיש ב'ה דוקסאן בהש מילייון מאסאריף אילה יאפילאראק אחירהן קיוושאד אידילמישדיר.",
        latin: "inşaatına devam edilmiş ve doksan beş milyon masarif ile yapılarak ahiren küşat edilmiştir.",
        examples: [w("אינשאאטינה","inşaatına"),w("דוקסאן","doksan"),w("בהש","beş"),w("מילייון","milyon"),w("מאסאריף","masarif")],
        note: "Önceki bölümün devamı.",
      },
      {
        id: "istasyon-5",
        original: "בינאנין איג''ינה קיראליג''א ב'יקטוריא חאזרהטלהרינין ביר רהסמי דאחי קונילמישדיר.",
        latin: "Binanın içine Kraliçe Viktorya hazretlerinin bir resmi dahi konulmuştur.",
        examples: [w("בינאנין","Binanın"),w("איג''ינה","içine"),w("ביר","bir"),w("רהסמי","resmi"),w("דאחי","dahi")],
      },
    ],
  },
  {
    id: "londra", title: "Londra şehrinden güneş", scriptId: "hebrew",
    source: "Slides Week 5 – 5. Hafta", page: 5,
    excerpts: [
      {
        id: "londra-1",
        original: "לונדראדה גיוק דאימא דוומאן אילה קאפאלידיר.",
        latin: "Londra’da gök daima duman ile kapalıdır.",
        examples: [w("לונדראדה","Londra’da"),w("גיוק","gök"),w("דאימא","daima"),w("דוומאן","duman"),w("אילה","ile"),w("קאפאלידיר","kapalıdır")],
      },
      {
        id: "londra-2",
        original: "אלטי מהך קאדאר גיוונהש גורמהקסיזין",
        latin: "Altı meh kadar güneş görmeksizin",
        examples: [w("אלטי","Altı"),w("מהך","meh"),w("קאדאר","kadar"),w("גיוונהש","güneş"),w("גורמהקסיזין","görmeksizin")],
        note: "Cümlenin ilk bölümü.",
      },
      {
        id: "londra-3",
        original: "אוראדא אווטוורמיש אולאן ביר אהספאניא סהפ'ירי עאודהט אידהג'הגי סיראדא ב'הדאעאלאשמאגה גיהלהן לורדלהרה:",
        latin: "orada oturmuş olan bir İspanya sefiri avdet edeceği sırada vedalaşmağa gelen lordlara:",
        examples: [w("אוראדא","orada"),w("אווטוורמיש","oturmuş"),w("סהפ'ירי","sefiri"),w("עאודהט","avdet"),w("לורדלהרה","lordlara")],
        note: "Önceki bölümün devamı.",
      },
      {
        id: "londra-4",
        original: "איג'אב אידהנלהרין ךהפסינה ב'ה אהגהר גיוונהשי גיורמהק דאחי מוומקיון אולוורסא אנא דאחי סהלאם ב'הרמהניזי טהמהני אידהרים דימישדיר.",
        latin: "İcab edenlerin hepsine ve eğer güneşi görmek mümkün olur da ona dahi selam vermenizi temenni ederim demektir.",
        examples: [w("איג'אב","İcab"),w("גיוונהשי","güneşi"),w("גיורמהק","görmek"),w("מוומקיון","mümkün"),w("סהלאם","selam"),w("טהמהני","temenni")],
        note: "Kaynakta son kelimenin Latin aktarımı «demektir» olarak verilir.",
      },
    ],
  },
  {
    id: "iran", title: "İran Şahının seyahati", scriptId: "hebrew",
    source: "Slides Week 5 – 5. Hafta", page: 8,
    excerpts: [
      {
        id: "iran-1",
        original: "ז'ורנאל דה ז'הנהב' גאזהטאסי איראן שאךינין",
        latin: "Journal de Genève gazetesi İran şahının",
        examples: [w("ז'ורנאל","Journal"),w("ז'הנהב'","Genève"),w("גאזהטאסי","gazetesi"),w("איראן","İran"),w("שאךינין","şahının")],
        note: "Kaynak, Fransızca gazete adını Latin harfleriyle özgün biçiminde verir.",
      },
      {
        id: "iran-2",
        original: "בוו קייהררה אהב'רופאייה איטדיגי סהייאחהטדה אסב'יג''הראייה אוגראייאג'אגיני בהייאן אידהייור.",
        latin: "bu kere Avrupa’ya ettiği seyahatte İsviçre’ye uğrayacağını beyan ediyor.",
        examples: [w("קייהררה","kere"),w("אהב'רופאייה","Avrupa’ya"),w("סהייאחהטדה","seyahatte"),w("אסב'יג''הראייה","İsviçre’ye"),w("בהייאן","beyan")],
        note: "Kaynak aktarımındaki parantezli ekler okunabilirlik için birleştirilmiştir; özgün sayfayla karşılaştırınız.",
      },
      {
        id: "iran-3",
        original: "אב'רופא גאזהטאלארי איראן שאךי חאזרהטלהרינין אהסב'יג''הראדה באשקא נאם אילה סהייאחהט איטמהסי איחטימאליני גייוסטהרייורלאר.",
        latin: "Avrupa gazeteleri İran şahı hazretlerinin İsviçre’de başka nam ile seyahat etmesi ihtimalını gösteriyorlar.",
        examples: [w("אב'רופא","Avrupa"),w("גאזהטאלארי","gazeteleri"),w("באשקא","başka"),w("נאם","nam"),w("איחטימאליני","ihtimalını")],
      },
    ],
  },
  {
    id: "akademya", title: "Akademya ve vantrilok hikâyesi", scriptId: "hebrew",
    source: "judeo turkish osrjl .pdf", page: 1,
    excerpts: [
      {
        id: "akademya-1",
        original: "ניךאייהט 1770 סהנהסינדה אקאדהמייא טאראפ'ינדאן אידילהן טהגירוובהלהרלה בוונין שהייטאן אישי אולמאדיגי אנלאשילמיש דיר",
        latin: "Nihayet 1770 senesinde akademya tarafından edilen tecrübelerle bunun şeytan işi olmadığı anlaşılmıştır.",
        examples: [w("ניךאייהט","Nihayet"),w("סהנהסינדה","senesinde"),w("אקאדהמייא","akademya"),w("טאראפ'ינדאן","tarafından"),w("אישי","işi"),w("שהייטאן","şeytan")],
      },
      {
        id: "akademya-2",
        original: "אישטה אקאדהמייא בוונין טהגירוובהלהרינה באשלאמאדיגי זהמאנלהרדה אינגליטהרה קיויילהרינדהן",
        latin: "İşte akademya bunun tecrübelerine başlamadığı zamanlarda İngiltere’de köylerinden",
        examples: [w("אישטה","İşte"),w("בוונין","bunun"),w("באשלאמאדיגי","başlamadığı"),w("זהמאנלהרדה","zamanlarda"),w("קיויילהרינדהן","köylerinden")],
        note: "Latin aktarımı, kaynak belgedeki sözdizimini korur.",
      },
      {
        id: "akademya-3",
        original: "בירינדה ביר ביאנטרילוקין אאיי אילה לאףי איטמהסי אווזהרינה האלק אווזהרינדה איטמיש אולדיגי טהאססוורי גייורמהק איגייוון שוו היקייאייהיי אווקוומאלי",
        latin: "birinde bir vantrilokun ayı ile laf etmesi üzerine halk üzerinde etmiş olduğu teessürü görmek için şu hikâyeyi okumalı!",
        examples: [w("בירינדה","birinde"),w("אאיי","ayı"),w("האלק","halk"),w("שוו","şu"),w("היקייאייהיי","hikâyeyi"),w("אווקוומאלי","okumalı")],
        note: "Önceki bölümün devamı.",
      },
    ],
  },
];

export const allExcerpts = passages.flatMap(passage =>
  passage.excerpts.map(excerpt => ({ ...excerpt, passage }))
);


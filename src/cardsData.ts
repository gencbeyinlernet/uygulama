import { DetectiveCard, Badge } from "./types";

export const INITIAL_CARDS: DetectiveCard[] = [
  // --- AGE 6 (EASY, COGNITIVE, COLORFUL) ---
  {
    id: "6-1",
    scenario: "Bir uygulama okumam için bana harika kitaplar önerdi.",
    kategori: "faydali",
    explanation: "Uygulamalar ilgi duyduğumuz konuları anlayarak bize yeni kitaplar tavsiye edebilir. Bu sayede daha çok bilgi öğreniriz!",
    questions: [
      "Kitap tavsiye eden bir uygulama dürüstlüğümüzü etkiler mi?",
      "Bilgisayarın önerdiği kitapları okumak neden yararlıdır?",
      "Önerilen kitabı okumak kimin emeğidir, bizim mi bilgisayarın mı?"
    ],
    illustrationIcon: "BookOpen",
    ageLimit: 6,
    difficulty: "kolay"
  },
  {
    id: "6-2",
    scenario: "Robot kol fabrikada ağır kutuları kaldırıp insanlara yardım ediyor.",
    kategori: "faydali",
    explanation: "Zor ve tehlikeli işlerde robotların insanlara yardım etmesi harika bir şeydir! Bu sayede insanlar zarar görmez.",
    questions: [
      "Robotlar fabrikada çalışırken insanların yorulmasını nasıl önler?",
      "Robotlar olmasa bu ağır kutuları kim taşımak zorunda kalırdı?",
      "Robotların insanlara zarar vermemesi için hangi güvenlik kuralları olmalıdır?"
    ],
    illustrationIcon: "Cpu",
    ageLimit: 6,
    difficulty: "kolay"
  },
  {
    id: "6-3",
    scenario: "Sesli asistan anneme havanın bugün güneşli olacağını söyledi.",
    kategori: "faydali",
    explanation: "Sesli asistanlar hava durumu gibi basit bilgileri hızla bularak günümüzü planlamamıza yardımcı olur.",
    questions: [
      "Hava durumunu öğrenmek sokağa çıkarken neden işimize yarar?",
      "Sesli asistan olmasaydı hava durumunu başka nereden öğrenebilirdik?",
      "Asistanın her söylediğine tamamen güvenmeli miyiz?"
    ],
    illustrationIcon: "CloudSun",
    ageLimit: 6,
    difficulty: "kolay"
  },
  {
    id: "6-4",
    scenario: "Akıllı bir sistem şehirdeki trafik ışıklarını arabalara göre düzenledi.",
    kategori: "faydali",
    explanation: "Trafiği izleyen yapay zeka, yeşil ışığı kalabalık yöne daha uzun süre yakarak sıkışıklığı önler ve zaman kazandırır.",
    questions: [
      "Yapay zeka trafik sıkışıklığını nasıl azaltıyor olabilir?",
      "Trafik ışıklarının akıllı olması çevremizi nasıl korur (örn: egzoz dumanı azaltarak)?",
      "Yolların güvenli olması neden hepimiz için önemlidir?"
    ],
    illustrationIcon: "Sparkles",
    ageLimit: 6,
    difficulty: "kolay"
  },
  {
    id: "6-5",
    scenario: "Okul ödevimi tamamen bir robota yazdırdım, kendim hiç okumadım.",
    kategori: "yanlis",
    explanation: "Ödevlerimizi öğrenmek için yaparız. Eğer tamamen robota yazdırırsak hiçbir şey öğrenemeyiz ve öğretmenimizi yanıltmış oluruz.",
    questions: [
      "Ödevimizi kendimiz yapmadığımızda yeni şeyler öğrenebilir miyiz?",
      "Başkasına ait bir işi kendimiz yapmış gibi göstermek dürüst bir davranış mıdır?",
      "Öğretmenimiz bizim ne öğrendiğimizi nasıl anlayabilir?"
    ],
    illustrationIcon: "FileText",
    ageLimit: 6,
    difficulty: "kolay"
  },
  {
    id: "6-6",
    scenario: "Bir program bana eğlenceli matematik soruları hazırladı.",
    kategori: "faydali",
    explanation: "Yapay zeka bize eksik olduğumuz konularda pratik yapabileceğimiz özel sorular hazırlayarak harika bir öğretmen yardımcısı olabilir!",
    questions: [
      "Matematik sorularını çözmek kimin beynini geliştirir?",
      "Yapay zekanın bize özel soru hazırlaması neden faydalıdır?",
      "Soruyu yapay zeka hazırlasa da çözümü kendimiz yapınca nasıl hissederiz?"
    ],
    illustrationIcon: "Calculator",
    ageLimit: 6,
    difficulty: "kolay"
  },

  // --- AGE 7 (MEDIUM, ETHICS, RESPONSIBILITY) ---
  {
    id: "7-1",
    scenario: "Akıllı gözlükler doktorların hastaları tedavi etmesine yardım etti.",
    kategori: "faydali",
    explanation: "Sağlık alanında yapay zeka ve akıllı teknolojiler, doktorlara hastaların röntgenlerini ve durumlarını hızlı analiz ederek yardımcı olur.",
    questions: [
      "Hastanelerde bilgisayarların doktorlara yardım etmesi neden önemlidir?",
      "Kararı son aşamada yine de uzman bir insanın vermesi gerekir mi? Neden?",
      "Teknoloji sayesinde hastalıkların daha hızlı bulunması insanlara nasıl yardımcı olur?"
    ],
    illustrationIcon: "HeartPulse",
    ageLimit: 7,
    difficulty: "orta"
  },
  {
    id: "7-2",
    scenario: "Arkadaşımın ödev resmini yapay zekaya taratıp onun yerine ben teslim ettim.",
    kategori: "yanlis",
    explanation: "Başkalarının çizimlerini veya fikirlerini izinsiz kopyalayarak kendi çalışmamız gibi göstermek dürüstlük değerine tamamen aykırıdır.",
    questions: [
      "Arkadaşının emeğini izinsiz kullanmak sence ona nasıl hissettirir?",
      "Dürüst bir dedektif kendi çalışmasını üretmek için ne yapmalıdır?",
      "Yapay zekayı kopyalamak için değil, yeni fikirler geliştirmek için nasıl kullanabiliriz?"
    ],
    illustrationIcon: "Palette",
    ageLimit: 7,
    difficulty: "orta"
  },
  {
    id: "7-3",
    scenario: "Bir program turistlerin konuşmalarını anında Türkçe çeviriye dönüştürdü.",
    kategori: "faydali",
    explanation: "Farklı dilleri konuşan insanların birbirini anlamasını sağlamak dünya genelinde sevgi ve iş birliğini artırır. Yapay zeka harika bir çevirmendir!",
    questions: [
      "Farklı ülkelerden çocuklarla iletişim kurabilmek bize neler kazandırır?",
      "Yapay zeka olmasa turistlerle nasıl anlaşırdık?",
      "Çeviri programları yabancı dil öğrenme isteğimizi azaltmalı mı, yoksa artırmalı mı?"
    ],
    illustrationIcon: "Languages",
    ageLimit: 7,
    difficulty: "orta"
  },
  {
    id: "7-4",
    scenario: "Yapay zekayı kullanarak sınav sorularını çözdüm ve yüksek not aldım.",
    kategori: "yanlis",
    explanation: "Sınavlar kendi bilgimizi ölçmek içindir. Sınavda yapay zekadan gizlice cevap almak kopya çekmektir ve arkadaşlarımızın hakkını yemektir.",
    questions: [
      "Kopya çekerek aldığımız yüksek bir not bizi gerçekten akıllı yapar mı?",
      "Kendi emeğimizle aldığımız orta bir not mu, yoksa kopya çekerek aldığımız yüksek not mu daha değerlidir?",
      "Sınıfta herkes yapay zeka kullansa sınavların bir anlamı kalır mı?"
    ],
    illustrationIcon: "GraduationCap",
    ageLimit: 7,
    difficulty: "orta"
  },
  {
    id: "7-5",
    scenario: "Yapay zeka ormandaki kameralardan kaybolan bir yavru köpeği buldu.",
    kategori: "faydali",
    explanation: "Doğa koruma ve hayvan kurtarma işlerinde yapay zekalı kamera sistemleri kaybolan canları hızlıca tespit edip hayat kurtarabilir.",
    questions: [
      "Yavru köpeğin bulunması onun ailesine nasıl hissettirmiştir?",
      "Yapay zekanın canlıları korumak için kullanılması neden çok güzel bir şeydir?",
      "Hayvanları korumak için başka hangi akıllı sistemler tasarlanabilir?"
    ],
    illustrationIcon: "Search",
    ageLimit: 7,
    difficulty: "orta"
  },

  // --- AGE 8 (ADVANCED, DEBATABLE & CRITICAL THINKING) ---
  {
    id: "8-1",
    scenario: "Yapay zeka benim verdiğim anahtar kelimelerle komik bir hikaye yazdı.",
    kategori: "tartismali",
    explanation: "Yapay zekanın hikaye yazması harika bir yaratıcılık arkadaşlığıdır! Ancak hikayeyi tamamen onun yazması yerine bizim de fikir eklememiz onu eşsiz kılar.",
    questions: [
      "Hikayeyi yazarken fikri veren biziz, kelimeleri düzenleyen bilgisayar. Bu ortak bir çalışma sayılır mı?",
      "Yazarlık mesleği gelecekte nasıl değişebilir?",
      "Bu hikayeyi arkadaşlarına okurken 'Bunu tamamen ben yazdım' demek doğru olur mu?"
    ],
    illustrationIcon: "PenTool",
    ageLimit: 8,
    difficulty: "ileri"
  },
  {
    id: "8-2",
    scenario: "Bir resim programı verdiğim kelimelerle muhteşem bir manzara resmi çizdi.",
    kategori: "tartismali",
    explanation: "Görsel yapay zekalar harika ilhamlar verebilir. Ancak gerçek çizerlerin eserlerini öğrenerek bu resimleri çizdiğini unutmamak gerekir.",
    questions: [
      "Çizilen bu resmi bir yarışmaya gönderip 'Ben çizdim' diye ödül almak dürüstçe midir?",
      "Gerçek bir fırçayla resim çizmenin hissi ile bilgisayarda yazdırmak arasındaki farklar nelerdir?",
      "Yapay zekayı kendi resim yeteneğimizi geliştirmek için nasıl bir ilham kaynağı yapabiliriz?"
    ],
    illustrationIcon: "Image",
    ageLimit: 8,
    difficulty: "ileri"
  },
  {
    id: "8-3",
    scenario: "Sosyal bilgiler ödevim için yapay zekadan farklı proje fikirleri aldım.",
    kategori: "tartismali",
    explanation: "Fikir ve ilham almak için yapay zeka harika bir beyin fırtınası ortağıdır! Ancak aldığımız fikirleri kendi sözlerimizle geliştirmeliyiz.",
    questions: [
      "Sadece fikir almak ile ödevi tamamen bilgisayara yazdırmak arasındaki fark nedir?",
      "Bilgisayardan aldığın fikrin üzerine kendi yorumlarını eklediğinde ödevin nasıl daha değerli hale gelir?",
      "Fikir alışverişi yaparken kendi yaratıcılığımızı korumayı nasıl başarabiliriz?"
    ],
    illustrationIcon: "Lightbulb",
    ageLimit: 8,
    difficulty: "ileri"
  },
  {
    id: "8-4",
    scenario: "Bir çocuk, yapay zeka ile sesini değiştirip arkadaşını telefonla şaka yapmak için korkuttu.",
    kategori: "yanlis",
    explanation: "Yapay zeka ses taklit araçlarını insanları korkutmak, kandırmak veya üzmek amacıyla kullanmak ciddi bir dijital nezaket ve etik hatasıdır.",
    questions: [
      "Şaka yapmak ile birini korkutup üzmek arasındaki çizgi nedir?",
      "Ses taklidi teknolojisi kötü niyetli insanların elinde ne gibi zararlar verebilir?",
      "Arkadaşımız bu şakadan sonra bize güvenmeye devam eder mi?"
    ],
    illustrationIcon: "Megaphone",
    ageLimit: 8,
    difficulty: "ileri"
  },
  {
    id: "8-5",
    scenario: "Yapay zeka programı bana yazdığım bir paragrafı nasıl daha kibar yazabileceğim konusunda öneriler verdi.",
    kategori: "faydali",
    explanation: "İletişimimizi güzelleştirmek, hatalarımızı düzeltmek ve daha nazik bir dil kullanmayı öğrenmek için yapay zeka mükemmel bir koçtur.",
    questions: [
      "Daha nazik yazmayı öğrenmek arkadaşlarımızla olan ilişkilerimizi nasıl olumlu etkiler?",
      "Önerileri uygularken kendi kişisel sesimizi ve tarzımızı nasıl koruyabiliriz?",
      "Bilgisayarın önerdiği her kelimeyi aynen kabul etmeli miyiz?"
    ],
    illustrationIcon: "MessageSquare",
    ageLimit: 8,
    difficulty: "ileri"
  }
];

export const BADGES: Badge[] = [
  {
    id: "young-detective",
    title: "Genç Dedektif",
    description: "İlk yapay zeka olaylarını başarıyla çözüp doğru kutuları buldun!",
    icon: "Badge",
    pointsNeeded: 3
  },
  {
    id: "tech-explorer",
    title: "Teknoloji Kaşifi",
    description: "Teknolojinin dürüst ve faydalı kullanım nedenlerini harika şekilde açıkladın!",
    icon: "Award",
    pointsNeeded: 8
  },
  {
    id: "ai-expert",
    title: "Yapay Zekâ Uzmanı",
    description: "Etik kuralları çok iyi biliyor ve zor kararlarda adaleti ve dürüstlüğü gözetiyorsun!",
    icon: "Shield",
    pointsNeeded: 15
  },
  {
    id: "master-detective",
    title: "Usta Yapay Zekâ Dedektifi",
    description: "Tüm durumlarda mükemmel akıl yürüttün ve sınıfının en usta teknoloji dedektifi oldun!",
    icon: "Trophy",
    pointsNeeded: 25
  }
];

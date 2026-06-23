/* ============================================================
   KELİME SAVAŞI - KATEGORİ VERİ TABANI
   Her kategori, kabul edilen kelimelerin listesini tutar.
   "rare" dizisindeki kelimeler herkesin aklına gelmeyen,
   daha yüksek puanlı kelimelerdir.
   ============================================================ */
const CATEGORIES = [
  {
    name: "Meyveler",
    words: ["elma","armut","muz","portakal","mandalina","çilek","karpuz","kavun","üzüm","kiraz",
            "vişne","şeftali","kayısı","erik","incir","nar","ananas","kivi","mango","avokado",
            "böğürtlen","ahududu","dut","greyfurt","limon","hurma","yaban mersini","nektarin"],
    rare: ["nektarin","yaban mersini","böğürtlen","greyfurt","avokado","dut"]
  },
  {
    name: "Avrupa Başkentleri",
    words: ["paris","berlin","roma","madrid","londra","lizbon","atina","viyana","amsterdam","brüksel",
            "varşova","prag","budapeşte","stokholm","oslo","helsinki","kopenhag","dublin","bern","bükreş",
            "sofya","belgrad","zagreb","kiev","moskova","minsk","riga","tallinn","vilnius","reykjavik"],
    rare: ["tallinn","vilnius","reykjavik","minsk","riga","ljubljana","bratislava","podgorica"]
  },
  {
    name: "Hayvanlar",
    words: ["kedi","köpek","aslan","kaplan","fil","zürafa","maymun","ayı","kurt","tilki",
            "at","inek","koyun","keçi","tavuk","ördek","kaz","tavşan","sincap","kirpi",
            "yılan","kertenkele","timsah","kaplumbağa","balık","yunus","balina","ahtapot","kartal","baykuş",
            "panda","koala","kanguru","zebra","gergedan","su aygırı","leopar","jaguar","vaşak","panter"],
    rare: ["vaşak","kirpi","su aygırı","leopar","jaguar","panter","gergedan"]
  },
  {
    name: "Sıvı Maddeler",
    words: ["su","süt","ayran","kola","çay","kahve","meyve suyu","limonata","şerbet","kefir",
            "yağ","zeytinyağı","sirke","bal","pekmez","benzin","mazot","alkol","cıva","kan",
            "tükürük","gözyaşı","reçel","ketçap","mayonez","krema"],
    rare: ["cıva","pekmez","kefir","mazot","tükürük","krema"]
  },
  {
    name: "Meslekler",
    words: ["doktor","öğretmen","mühendis","avukat","hemşire","polis","asker","itfaiyeci","pilot","kaptan",
            "aşçı","garson","berber","kuaför","terzi","marangoz","elektrikçi","tesisatçı","çiftçi","balıkçı",
            "muhasebeci","mimar","eczacı","veteriner","gazeteci","yazar","ressam","müzisyen","oyuncu","hakim"],
    rare: ["tesisatçı","veteriner","marangoz","muhasebeci","savcı","noter"]
  },
  {
    name: "Şehirler (Türkiye)",
    words: ["istanbul","ankara","izmir","bursa","antalya","adana","konya","gaziantep","mersin","kayseri",
            "eskişehir","samsun","trabzon","diyarbakır","erzurum","malatya","van","mardin","rize","ordu",
            "aydın","muğla","denizli","manisa","balıkesir","çanakkale","sakarya","kocaeli","sivas","tokat",
            "amasya","çorum","yozgat","kars","ardahan","iğdır","bitlis","muş","siirt","hakkari"],
    rare: ["ardahan","iğdır","bitlis","hakkari","gümüşhane","bayburt","tunceli","kilis"]
  },
  {
    name: "Renkler",
    words: ["kırmızı","mavi","yeşil","sarı","turuncu","mor","pembe","siyah","beyaz","gri",
            "kahverengi","lacivert","turkuaz","bordo","bej","altın","gümüş","fıstık yeşili","eflatun","vişne çürüğü",
            "haki","krem","fuşya","mercan","lila"],
    rare: ["eflatun","fuşya","mercan","lila","vişne çürüğü","turkuaz","haki"]
  },
  {
    name: "Spor Dalları",
    words: ["futbol","basketbol","voleybol","tenis","yüzme","koşu","atletizm","güreş","boks","karate",
            "judo","tekvando","jimnastik","bisiklet","kayak","snowboard","golf","hentbol","masa tenisi","badminton",
            "okçuluk","eskrim","halter","binicilik","yelken","kürek","dağcılık","sörf","dalış","hokey"],
    rare: ["eskrim","okçuluk","kürek","dağcılık","binicilik","kriket","ragbi"]
  },
  {
    name: "Mutfak Eşyaları",
    words: ["tabak","çatal","bıçak","kaşık","bardak","tencere","tava","kepçe","kevgir","rende",
            "süzgeç","kase","fincan","çaydanlık","tepsi","kesme tahtası","açacak","spatula","oklava","merdane",
            "buzdolabı","fırın","ocak","mikser","blender","tost makinesi","su ısıtıcısı","mikrodalga"],
    rare: ["kevgir","oklava","merdane","spatula","rende","süzgeç"]
  },
  {
    name: "İçinde 'Z' harfi olanlar",
    words: ["zaman","zebra","zeytin","zil","zürafa","zemin","zarf","zorba","zambak","zümrüt",
            "kuzu","kuzey","gözlük","göz","yaz","kaz","tuz","buz","beyaz","kırmızı",
            "domuz","yıldız","deniz","peynir","bezelye","mezar","pazar","azar","hazır","tezgah"],
    rare: ["zümrüt","zambak","zorba","bezelye","tezgah","zarf"]
  },
  {
    name: "Çiçekler",
    words: ["gül","papatya","lale","menekşe","karanfil","orkide","zambak","nergis","sümbül","kardelen",
            "manolya","ortanca","begonya","gelincik","yasemin","leylak","kasımpatı","glayöl","açelya","kamelya"],
    rare: ["glayöl","açelya","kamelya","kasımpatı","begonya","kardelen","manolya"]
  },
  {
    name: "Ünlü Markalar",
    words: ["apple","samsung","nike","adidas","coca cola","pepsi","google","microsoft","amazon","sony",
            "toyota","mercedes","bmw","audi","ford","volkswagen","ferrari","gucci","zara","ikea",
            "netflix","spotify","intel","huawei","xiaomi","lego","disney","starbucks","mcdonalds","puma"],
    rare: ["volkswagen","starbucks","huawei","puma","intel"]
  }
];

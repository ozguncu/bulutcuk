// =========================================================================
// BULUT AKADEMİSİ - MÜFREDAT ADALARI (data/islands.js)
// =========================================================================
// 1. Haftadan 10. Haftaya kadar tüm İngilizce bültenler bu dosyadadır.
// Yeni bültenler (11., 12. hafta vb.) geldikçe listenin sonuna yeni bir ada
// ekleyebilir veya mevcut adalara kelime/cümle ilave edebilirsiniz.
// =========================================================================

window.BULUT_ISLANDS = [
  {
    "id": "island_1",
    "order": 1,
    "title": "Aile & Ev Adası",
    "subtitle": "Family, Rooms, am/is/are & Kısa 'a' Sesi",
    "bulletins": "Bülten 1 – 4",
    "color": "#FFB3CE",
    "bgSoft": "#FFF0F6",
    "icon": "🏡",
    "mascotId": "bulut_classic",
    "words": [
      {
        "en": "mother",
        "tr": "anne",
        "emoji": "👩",
        "example": "This is my mother.",
        "exampleTr": "Bu benim annem.",
        "cat": "Aile"
      },
      {
        "en": "father",
        "tr": "baba",
        "emoji": "👨",
        "example": "He is my father.",
        "exampleTr": "O benim babam.",
        "cat": "Aile"
      },
      {
        "en": "sister",
        "tr": "kız kardeş",
        "emoji": "👧",
        "example": "She is my sister.",
        "exampleTr": "O benim kız kardeşim.",
        "cat": "Aile"
      },
      {
        "en": "brother",
        "tr": "erkek kardeş",
        "emoji": "👦",
        "example": "He is my brother.",
        "exampleTr": "O benim erkek kardeşim.",
        "cat": "Aile"
      },
      {
        "en": "grandmother",
        "tr": "büyükanne",
        "emoji": "👵",
        "example": "Is this your grandmother?",
        "exampleTr": "Bu senin büyükannen mi?",
        "cat": "Aile"
      },
      {
        "en": "grandfather",
        "tr": "büyükbaba / dede",
        "emoji": "👴",
        "example": "Grandpa is in the living room.",
        "exampleTr": "Dede oturma odasında.",
        "cat": "Aile"
      },
      {
        "en": "parents",
        "tr": "ebeveynler (anne-baba)",
        "emoji": "👨‍👩",
        "example": "These are my parents.",
        "exampleTr": "Bunlar benim anne babam.",
        "cat": "Aile"
      },
      {
        "en": "grandparents",
        "tr": "büyükanne ve büyükbaba",
        "emoji": "👴👵",
        "example": "They are my grandparents.",
        "exampleTr": "Onlar benim dedem ve babaannem.",
        "cat": "Aile"
      },
      {
        "en": "family",
        "tr": "aile",
        "emoji": "👨‍👩‍👧‍👦",
        "example": "We are a happy family.",
        "exampleTr": "Biz mutlu bir aileyiz.",
        "cat": "Aile"
      },
      {
        "en": "aunt",
        "tr": "teyze / hala",
        "emoji": "👩🏻",
        "example": "This is my aunt.",
        "exampleTr": "Bu benim teyzem.",
        "cat": "Aile"
      },
      {
        "en": "uncle",
        "tr": "amca / dayı",
        "emoji": "👨🏻",
        "example": "He is my uncle.",
        "exampleTr": "O benim amcam.",
        "cat": "Aile"
      },
      {
        "en": "cousin",
        "tr": "kuzen",
        "emoji": "🧒",
        "example": "These are my cousins.",
        "exampleTr": "Bunlar benim kuzenlerim.",
        "cat": "Aile"
      },
      {
        "en": "house",
        "tr": "ev (müstakil)",
        "emoji": "🏠",
        "example": "This is our house.",
        "exampleTr": "Bu bizim evimiz.",
        "cat": "Ev"
      },
      {
        "en": "apartment",
        "tr": "apartman dairesi",
        "emoji": "🏢",
        "example": "They live in an apartment.",
        "exampleTr": "Bir apartman dairesinde yaşıyorlar.",
        "cat": "Ev"
      },
      {
        "en": "tent",
        "tr": "çadır",
        "emoji": "⛺",
        "example": "It is a red tent.",
        "exampleTr": "Bu kırmızı bir çadır.",
        "cat": "Ev"
      },
      {
        "en": "backyard",
        "tr": "arka bahçe",
        "emoji": "🌳",
        "example": "We play in the backyard.",
        "exampleTr": "Arka bahçede oynarız.",
        "cat": "Ev"
      },
      {
        "en": "bedroom",
        "tr": "yatak odası",
        "emoji": "🛏️",
        "example": "I sleep in my bedroom.",
        "exampleTr": "Yatak odamda uyurum.",
        "cat": "Odalar"
      },
      {
        "en": "living room",
        "tr": "oturma odası",
        "emoji": "🛋️",
        "example": "Grandpa is in the living room.",
        "exampleTr": "Dede oturma odasında.",
        "cat": "Odalar"
      },
      {
        "en": "kitchen",
        "tr": "mutfak",
        "emoji": "🍳",
        "example": "We eat in the kitchen.",
        "exampleTr": "Mutfakta yemek yeriz.",
        "cat": "Odalar"
      },
      {
        "en": "garden",
        "tr": "bahçe",
        "emoji": "🌻",
        "example": "My brother is in the garden.",
        "exampleTr": "Kardeşim bahçede.",
        "cat": "Odalar"
      },
      {
        "en": "pajamas",
        "tr": "pijama",
        "emoji": "👕",
        "example": "Put on your pajamas.",
        "exampleTr": "Pijamalarını giy.",
        "cat": "Günlük"
      },
      {
        "en": "bedtime",
        "tr": "uyku vakti",
        "emoji": "🌙",
        "example": "It is bedtime now.",
        "exampleTr": "Şimdi uyku vakti.",
        "cat": "Günlük"
      },
      {
        "en": "sleep",
        "tr": "uyumak",
        "emoji": "😴",
        "example": "Go to sleep!",
        "exampleTr": "Uyumaya git!",
        "cat": "Günlük"
      },
      {
        "en": "chores",
        "tr": "ev işleri",
        "emoji": "🧹",
        "example": "I help with the chores.",
        "exampleTr": "Ev işlerine yardım ederim.",
        "cat": "Günlük"
      },
      {
        "en": "eating pizza",
        "tr": "pizza yemek",
        "emoji": "🍕",
        "example": "We like eating pizza.",
        "exampleTr": "Pizza yemeyi severiz.",
        "cat": "Etkinlik"
      },
      {
        "en": "playing games",
        "tr": "oyun oynamak",
        "emoji": "🎲",
        "example": "My favorite activity is playing games.",
        "exampleTr": "En sevdiğim etkinlik oyun oynamak.",
        "cat": "Etkinlik"
      },
      {
        "en": "going to the movies",
        "tr": "sinemaya gitmek",
        "emoji": "🎬",
        "example": "We like going to the movies.",
        "exampleTr": "Sinemaya gitmeyi severiz.",
        "cat": "Etkinlik"
      },
      {
        "en": "Please",
        "tr": "Lütfen",
        "emoji": "🙏",
        "example": "Help me, please.",
        "exampleTr": "Lütfen bana yardım et.",
        "cat": "Nezaket"
      },
      {
        "en": "Thank you",
        "tr": "Teşekkür ederim",
        "emoji": "💖",
        "example": "Thank you very much!",
        "exampleTr": "Çok teşekkür ederim!",
        "cat": "Nezaket"
      }
    ],
    "sentences": [
      {
        "tr": "Ben yedi yaşındayım.",
        "en": "I am seven years old.",
        "tokens": [
          "I",
          "am",
          "seven",
          "years",
          "old."
        ],
        "hint": "I (Ben) kelimesinden sonra her zaman 'am' gelir.",
        "grammarTag": "am / is / are"
      },
      {
        "tr": "Ben Türkiyeliyim.",
        "en": "I am from Turkey.",
        "tokens": [
          "I",
          "am",
          "from",
          "Turkey."
        ],
        "hint": "Ülke isimleri büyük harfle başlar: Turkey!",
        "grammarTag": "am / is / are"
      },
      {
        "tr": "O benim annem.",
        "en": "She is my mother.",
        "tokens": [
          "She",
          "is",
          "my",
          "mother."
        ],
        "hint": "Kızlar ve kadınlar için 'She is' kullanırız.",
        "grammarTag": "am / is / are"
      },
      {
        "tr": "O benim erkek kardeşim.",
        "en": "He is my brother.",
        "tokens": [
          "He",
          "is",
          "my",
          "brother."
        ],
        "hint": "Erkekler için 'He is' kullanırız.",
        "grammarTag": "am / is / are"
      },
      {
        "tr": "Onlar benim anne babam.",
        "en": "They are my parents.",
        "tokens": [
          "They",
          "are",
          "my",
          "parents."
        ],
        "hint": "They (Onlar) ile her zaman 'are' kullanılır.",
        "grammarTag": "am / is / are"
      },
      {
        "tr": "Ben Japonya'dan değilim.",
        "en": "I am not from Japan.",
        "tokens": [
          "I",
          "am",
          "not",
          "from",
          "Japan."
        ],
        "hint": "Olumsuz yaparken 'am' kelimesinden sonra 'not' ekleriz.",
        "grammarTag": "Olumsuz"
      },
      {
        "tr": "Bu benim kız kardeşim.",
        "en": "This is my sister.",
        "tokens": [
          "This",
          "is",
          "my",
          "sister."
        ],
        "hint": "Tek bir kişiyi gösterirken 'This is' deriz.",
        "grammarTag": "This is / These are"
      },
      {
        "tr": "Bunlar benim kuzenlerim.",
        "en": "These are my cousins.",
        "tokens": [
          "These",
          "are",
          "my",
          "cousins."
        ],
        "hint": "Birden fazla kişi için 'These are' deriz.",
        "grammarTag": "This is / These are"
      },
      {
        "tr": "Bu senin annen mi?",
        "en": "Is this your mother?",
        "tokens": [
          "Is",
          "this",
          "your",
          "mother?"
        ],
        "hint": "Soru sorarken 'Is' başa gelir!",
        "grammarTag": "Yes/No Sorusu"
      },
      {
        "tr": "Bunlar senin ebeveynlerin mi?",
        "en": "Are these your parents?",
        "tokens": [
          "Are",
          "these",
          "your",
          "parents?"
        ],
        "hint": "Çoğul soru sorarken 'Are' başa gelir!",
        "grammarTag": "Yes/No Sorusu"
      },
      {
        "tr": "Dede nerede?",
        "en": "Where is Grandpa?",
        "tokens": [
          "Where",
          "is",
          "Grandpa?"
        ],
        "hint": "'Where' nerede demektir.",
        "grammarTag": "Where is...?"
      },
      {
        "tr": "Sana yardım edebilirim.",
        "en": "I can help you.",
        "tokens": [
          "I",
          "can",
          "help",
          "you."
        ],
        "hint": "Aileye yardım ederken 'I can help you.' deriz.",
        "grammarTag": "Nezaket"
      }
    ],
    "phonics": [
      {
        "group": "Kısa 'a' sesi",
        "promptTr": "Hangi kelime 'cat' (kedi) ile aynı kısa 'a' sesine sahip?",
        "targetWord": "cat",
        "targetEmoji": "🐱",
        "options": [
          {
            "word": "rat",
            "emoji": "🐭",
            "isCorrect": true
          },
          {
            "word": "dog",
            "emoji": "🐶",
            "isCorrect": false
          },
          {
            "word": "hen",
            "emoji": "🐔",
            "isCorrect": false
          }
        ],
        "explanationTr": "'cat' ve 'rat' kelimelerinin ikisi de kısa 'a' (-at) sesiyle biter!"
      },
      {
        "group": "-am ses grubu",
        "promptTr": "Hangi kelime 'jam' (reçel) ile kafiyelidir (-am)?",
        "targetWord": "jam",
        "targetEmoji": "🍓",
        "options": [
          {
            "word": "ram",
            "emoji": "🐏",
            "isCorrect": true
          },
          {
            "word": "can",
            "emoji": "🥫",
            "isCorrect": false
          },
          {
            "word": "pig",
            "emoji": "🐷",
            "isCorrect": false
          }
        ],
        "explanationTr": "jam - ram - yam - dam hepsi '-am' ses grubundadır!"
      },
      {
        "group": "-an ses grubu",
        "promptTr": "Hangi kelime 'fan' (vantilatör) ile kafiyelidir (-an)?",
        "targetWord": "fan",
        "targetEmoji": "🌀",
        "options": [
          {
            "word": "man",
            "emoji": "👨",
            "isCorrect": true
          },
          {
            "word": "jam",
            "emoji": "🍯",
            "isCorrect": false
          },
          {
            "word": "bat",
            "emoji": "🦇",
            "isCorrect": false
          }
        ],
        "explanationTr": "fan - can - man hepsi '-an' sesiyle biter!"
      },
      {
        "group": "Kısa 'a' sesi",
        "promptTr": "Hangi kelimenin sesi DİĞERLERİNDEN FARKLI?",
        "targetWord": "farklıyı bul",
        "targetEmoji": "🔎",
        "options": [
          {
            "word": "dog",
            "emoji": "🐶",
            "isCorrect": true
          },
          {
            "word": "cat",
            "emoji": "🐱",
            "isCorrect": false
          },
          {
            "word": "bat",
            "emoji": "🦇",
            "isCorrect": false
          }
        ],
        "explanationTr": "'cat' ve 'bat' kısa 'a' seslidir, 'dog' farklıdır!"
      },
      {
        "group": "Kısa 'a' sesi",
        "promptTr": "'apple' kelimesindeki kısa 'a' sesi hangisinde var?",
        "targetWord": "apple",
        "targetEmoji": "🍎",
        "options": [
          {
            "word": "ant",
            "emoji": "🐜",
            "isCorrect": true
          },
          {
            "word": "sun",
            "emoji": "☀️",
            "isCorrect": false
          },
          {
            "word": "pig",
            "emoji": "🐷",
            "isCorrect": false
          }
        ],
        "explanationTr": "'ant' (karınca) kısa 'a' sesiyle başlar!"
      },
      {
        "group": "-an ses grubu",
        "promptTr": "Hangi kelime 'can' ile aynı '-an' ses grubundadır?",
        "targetWord": "can",
        "targetEmoji": "🥫",
        "options": [
          {
            "word": "van",
            "emoji": "🚐",
            "isCorrect": true
          },
          {
            "word": "cap",
            "emoji": "🧢",
            "isCorrect": false
          },
          {
            "word": "ram",
            "emoji": "🐏",
            "isCorrect": false
          }
        ],
        "explanationTr": "can - van - fan - man hep '-an' ses grubudur!"
      }
    ]
  },
  {
    "id": "island_2",
    "order": 2,
    "title": "Okul Keşif Adası",
    "subtitle": "School Places, Günler, Wh- Soruları & This/That/These/Those",
    "bulletins": "Bülten 3, 4, 6, 7, 8, 9",
    "color": "#A2D9FF",
    "bgSoft": "#EDF7FF",
    "icon": "🏫",
    "mascotId": "bulut_school",
    "words": [
      {
        "en": "school",
        "tr": "okul",
        "emoji": "🏫",
        "example": "My school is big.",
        "exampleTr": "Benim okulum büyük.",
        "cat": "Okul Yerleri"
      },
      {
        "en": "classroom",
        "tr": "sınıf",
        "emoji": "👩‍🏫",
        "example": "This is my classroom.",
        "exampleTr": "Bu benim sınıfım.",
        "cat": "Okul Yerleri"
      },
      {
        "en": "library",
        "tr": "kütüphane",
        "emoji": "📚",
        "example": "I read books in the library.",
        "exampleTr": "Kütüphanede kitap okurum.",
        "cat": "Okul Yerleri"
      },
      {
        "en": "playground",
        "tr": "oyun alanı / park",
        "emoji": "🛝",
        "example": "We play on the playground.",
        "exampleTr": "Oyun alanında oynarız.",
        "cat": "Okul Yerleri"
      },
      {
        "en": "gym",
        "tr": "spor salonu",
        "emoji": "🏀",
        "example": "We play basketball in the gym.",
        "exampleTr": "Spor salonunda basketbol oynarız.",
        "cat": "Okul Yerleri"
      },
      {
        "en": "sports hall",
        "tr": "spor salonu",
        "emoji": "⚽",
        "example": "This is a sports hall.",
        "exampleTr": "Bu bir spor salonu.",
        "cat": "Okul Yerleri"
      },
      {
        "en": "cafeteria",
        "tr": "yemekhane",
        "emoji": "🍽️",
        "example": "We eat snacks in the cafeteria.",
        "exampleTr": "Yemekhanede atıştırmalık yeriz.",
        "cat": "Okul Yerleri"
      },
      {
        "en": "canteen",
        "tr": "kantin",
        "emoji": "🥪",
        "example": "He is in the canteen.",
        "exampleTr": "O kantinde.",
        "cat": "Okul Yerleri"
      },
      {
        "en": "lunch hall",
        "tr": "yemekhane",
        "emoji": "🥗",
        "example": "This is the lunch hall.",
        "exampleTr": "Bu yemekhane.",
        "cat": "Okul Yerleri"
      },
      {
        "en": "art room",
        "tr": "resim atölyesi",
        "emoji": "🎨",
        "example": "I draw pictures in the art room.",
        "exampleTr": "Resim atölyesinde resim çizerim.",
        "cat": "Okul Yerleri"
      },
      {
        "en": "music room",
        "tr": "müzik odası",
        "emoji": "🎵",
        "example": "We play flute in the music room.",
        "exampleTr": "Müzik odasında flüt çalarız.",
        "cat": "Okul Yerleri"
      },
      {
        "en": "computer lab",
        "tr": "bilgisayar laboratuvarı",
        "emoji": "💻",
        "example": "I like the computer lab.",
        "exampleTr": "Bilgisayar laboratuvarını severim.",
        "cat": "Okul Yerleri"
      },
      {
        "en": "science lab",
        "tr": "fen laboratuvarı",
        "emoji": "🔬",
        "example": "Where is the science lab?",
        "exampleTr": "Fen laboratuvarı nerede?",
        "cat": "Okul Yerleri"
      },
      {
        "en": "swimming pool",
        "tr": "yüzme havuzu",
        "emoji": "🏊",
        "example": "Our school has a swimming pool.",
        "exampleTr": "Okulumuzda yüzme havuzu var.",
        "cat": "Okul Yerleri"
      },
      {
        "en": "soccer field",
        "tr": "futbol sahası",
        "emoji": "🥅",
        "example": "That is the soccer field.",
        "exampleTr": "Şu futbol sahası.",
        "cat": "Okul Yerleri"
      },
      {
        "en": "teacher's room",
        "tr": "öğretmenler odası",
        "emoji": "☕",
        "example": "She is in the teacher's room.",
        "exampleTr": "O öğretmenler odasında.",
        "cat": "Okul Yerleri"
      },
      {
        "en": "bathroom",
        "tr": "tuvalet / lavabo",
        "emoji": "🚻",
        "example": "Can I go to the bathroom?",
        "exampleTr": "Tuvalete gidebilir miyim?",
        "cat": "Okul Yerleri"
      },
      {
        "en": "pupil",
        "tr": "öğrenci",
        "emoji": "🎒",
        "example": "I am a pupil.",
        "exampleTr": "Ben bir öğrenciyim.",
        "cat": "Okul Kişileri"
      },
      {
        "en": "classmate",
        "tr": "sınıf arkadaşı",
        "emoji": "👫",
        "example": "These are my classmates.",
        "exampleTr": "Bunlar benim sınıf arkadaşlarım.",
        "cat": "Okul Kişileri"
      },
      {
        "en": "teacher",
        "tr": "öğretmen",
        "emoji": "👩‍🏫",
        "example": "My teacher is nice.",
        "exampleTr": "Öğretmenim çok iyi.",
        "cat": "Okul Kişileri"
      },
      {
        "en": "principal",
        "tr": "okul müdürü",
        "emoji": "👔",
        "example": "Mr. Smith is our principal.",
        "exampleTr": "Bay Smith bizim okul müdürümüz.",
        "cat": "Okul Kişileri"
      },
      {
        "en": "headmaster",
        "tr": "erkek okul müdürü",
        "emoji": "👨‍💼",
        "example": "Where is the headmaster?",
        "exampleTr": "Müdür nerede?",
        "cat": "Okul Kişileri"
      },
      {
        "en": "headmistress",
        "tr": "kadın okul müdürü",
        "emoji": "👩‍💼",
        "example": "She is the headmistress.",
        "exampleTr": "O kadın okul müdürü.",
        "cat": "Okul Kişileri"
      },
      {
        "en": "nurse",
        "tr": "hemşire",
        "emoji": "🩺",
        "example": "She is the school nurse.",
        "exampleTr": "O okul hemşiresi.",
        "cat": "Okul Kişileri"
      },
      {
        "en": "uniform",
        "tr": "okul üniforması",
        "emoji": "🧥",
        "example": "My uniform is blue.",
        "exampleTr": "Üniformam mavi.",
        "cat": "Okul"
      },
      {
        "en": "math",
        "tr": "matematik",
        "emoji": "➕",
        "example": "We play number games in math.",
        "exampleTr": "Matematikte sayı oyunları oynarız.",
        "cat": "Dersler"
      },
      {
        "en": "reading",
        "tr": "okuma",
        "emoji": "📖",
        "example": "Reading is great!",
        "exampleTr": "Okuma harika!",
        "cat": "Dersler"
      },
      {
        "en": "writing",
        "tr": "yazma",
        "emoji": "✍️",
        "example": "She is in writing class.",
        "exampleTr": "O yazma dersinde.",
        "cat": "Dersler"
      },
      {
        "en": "new",
        "tr": "yeni",
        "emoji": "✨",
        "example": "My schoolbag is new.",
        "exampleTr": "Okul çantam yeni.",
        "cat": "Sıfat"
      },
      {
        "en": "old",
        "tr": "eski",
        "emoji": "📦",
        "example": "This is my old bag.",
        "exampleTr": "Bu benim eski çantam.",
        "cat": "Sıfat"
      },
      {
        "en": "Monday",
        "tr": "Pazartesi",
        "emoji": "1️⃣",
        "example": "It is Monday today.",
        "exampleTr": "Bugün Pazartesi.",
        "cat": "Günler"
      },
      {
        "en": "Tuesday",
        "tr": "Salı",
        "emoji": "2️⃣",
        "example": "It is Tuesday today.",
        "exampleTr": "Bugün Salı.",
        "cat": "Günler"
      },
      {
        "en": "Wednesday",
        "tr": "Çarşamba",
        "emoji": "3️⃣",
        "example": "It is Wednesday today.",
        "exampleTr": "Bugün Çarşamba.",
        "cat": "Günler"
      },
      {
        "en": "Thursday",
        "tr": "Perşembe",
        "emoji": "4️⃣",
        "example": "It is Thursday today.",
        "exampleTr": "Bugün Perşembe.",
        "cat": "Günler"
      },
      {
        "en": "Friday",
        "tr": "Cuma",
        "emoji": "5️⃣",
        "example": "It is Friday today.",
        "exampleTr": "Bugün Cuma.",
        "cat": "Günler"
      },
      {
        "en": "Saturday",
        "tr": "Cumartesi",
        "emoji": "6️⃣",
        "example": "It is Saturday today.",
        "exampleTr": "Bugün Cumartesi.",
        "cat": "Günler"
      },
      {
        "en": "Sunday",
        "tr": "Pazar",
        "emoji": "7️⃣",
        "example": "It is Sunday today.",
        "exampleTr": "Bugün Pazar.",
        "cat": "Günler"
      },
      {
        "en": "Who",
        "tr": "Kim",
        "emoji": "❓",
        "example": "Who is this?",
        "exampleTr": "Bu kim?",
        "cat": "Wh-"
      },
      {
        "en": "What",
        "tr": "Ne",
        "emoji": "❔",
        "example": "What is this?",
        "exampleTr": "Bu nedir?",
        "cat": "Wh-"
      },
      {
        "en": "Where",
        "tr": "Nerede",
        "emoji": "📍",
        "example": "Where is the cat?",
        "exampleTr": "Kedi nerede?",
        "cat": "Wh-"
      },
      {
        "en": "When",
        "tr": "Ne zaman",
        "emoji": "📅",
        "example": "When is your birthday?",
        "exampleTr": "Doğum günün ne zaman?",
        "cat": "Wh-"
      },
      {
        "en": "Why",
        "tr": "Neden / Niçin",
        "emoji": "🤔",
        "example": "Why are you sad?",
        "exampleTr": "Neden üzgünsün?",
        "cat": "Wh-"
      },
      {
        "en": "How",
        "tr": "Nasıl",
        "emoji": "😊",
        "example": "How are you?",
        "exampleTr": "Nasılsın?",
        "cat": "Wh-"
      }
    ],
    "sentences": [
      {
        "tr": "Bugün günlerden ne?",
        "en": "What day is it today?",
        "tokens": [
          "What",
          "day",
          "is",
          "it",
          "today?"
        ],
        "hint": "Günü sormak için 'What day is it today?' deriz.",
        "grammarTag": "Günler"
      },
      {
        "tr": "Bugün Cuma.",
        "en": "It is Friday today.",
        "tokens": [
          "It",
          "is",
          "Friday",
          "today."
        ],
        "hint": "Gün isimleri her zaman büyük harfle başlar!",
        "grammarTag": "Günler"
      },
      {
        "tr": "Bu (yakın, tekil) bir sıra.",
        "en": "This is a desk.",
        "tokens": [
          "This",
          "is",
          "a",
          "desk."
        ],
        "hint": "Yakındaki TEK nesne için 'This is' kullanılır.",
        "grammarTag": "This/That/These/Those"
      },
      {
        "tr": "Şu (uzak, tekil) spor salonu.",
        "en": "That is the gym.",
        "tokens": [
          "That",
          "is",
          "the",
          "gym."
        ],
        "hint": "Uzaktaki TEK yer/nesne için 'That is' kullanılır.",
        "grammarTag": "This/That/These/Those"
      },
      {
        "tr": "Bunlar (yakın, çoğul) benim tabletlerim.",
        "en": "These are my tablets.",
        "tokens": [
          "These",
          "are",
          "my",
          "tablets."
        ],
        "hint": "Yakındaki BİRDEN FAZLA nesne için 'These are' kullanılır.",
        "grammarTag": "This/That/These/Those"
      },
      {
        "tr": "Şunlar (uzak, çoğul) üniformalar.",
        "en": "Those are uniforms.",
        "tokens": [
          "Those",
          "are",
          "uniforms."
        ],
        "hint": "Uzaktaki BİRDEN FAZLA nesne için 'Those are' kullanılır.",
        "grammarTag": "This/That/These/Those"
      },
      {
        "tr": "Yemekhane nerede?",
        "en": "Where is the cafeteria?",
        "tokens": [
          "Where",
          "is",
          "the",
          "cafeteria?"
        ],
        "hint": "Yer sorarken 'Where' başa gelir, sona soru işareti (?) konur!",
        "grammarTag": "Wh- Sorusu"
      },
      {
        "tr": "Okulda yeni misin?",
        "en": "Are you new at school?",
        "tokens": [
          "Are",
          "you",
          "new",
          "at",
          "school?"
        ],
        "hint": "'Are you...?' Sen ... mısın? demektir.",
        "grammarTag": "Soru"
      },
      {
        "tr": "Bu çocuk kim?",
        "en": "Who is this boy?",
        "tokens": [
          "Who",
          "is",
          "this",
          "boy?"
        ],
        "hint": "Kişi sorarken 'Who' (Kim) kullanırız.",
        "grammarTag": "Wh- Sorusu"
      },
      {
        "tr": "Ödevimi yaparım.",
        "en": "I do my homework.",
        "tokens": [
          "I",
          "do",
          "my",
          "homework."
        ],
        "hint": "Sorumluluk cümlesi: I do my homework.",
        "grammarTag": "Sorumluluk"
      },
      {
        "tr": "Ellerimi yıkarım.",
        "en": "I wash my hands.",
        "tokens": [
          "I",
          "wash",
          "my",
          "hands."
        ],
        "hint": "wash = yıkamak, my hands = ellerim.",
        "grammarTag": "Sorumluluk"
      }
    ],
    "phonics": [
      {
        "group": "Kısa 'i' sesi",
        "promptTr": "Hangi kelime 'milk' (süt) ile aynı kısa 'i' sesine sahip?",
        "targetWord": "milk",
        "targetEmoji": "🥛",
        "options": [
          {
            "word": "fish",
            "emoji": "🐟",
            "isCorrect": true
          },
          {
            "word": "cat",
            "emoji": "🐱",
            "isCorrect": false
          },
          {
            "word": "dog",
            "emoji": "🐶",
            "isCorrect": false
          }
        ],
        "explanationTr": "milk - fish - six - big - wig hepsi kısa 'i' seslidir!"
      },
      {
        "group": "Kısa 'i' sesi",
        "promptTr": "Hangi kelime 'big' (büyük) ile kafiyelidir?",
        "targetWord": "big",
        "targetEmoji": "🐘",
        "options": [
          {
            "word": "wig",
            "emoji": "💇",
            "isCorrect": true
          },
          {
            "word": "hat",
            "emoji": "🎩",
            "isCorrect": false
          },
          {
            "word": "pot",
            "emoji": "🍲",
            "isCorrect": false
          }
        ],
        "explanationTr": "big - wig - fig hepsi '-ig' (kısa i) sesiyle biter!"
      },
      {
        "group": "-ad ses grubu",
        "promptTr": "Hangi kelime 'dad' (baba) ile aynı '-ad' ses grubundadır?",
        "targetWord": "dad",
        "targetEmoji": "👨",
        "options": [
          {
            "word": "pad",
            "emoji": "🗒️",
            "isCorrect": true
          },
          {
            "word": "bag",
            "emoji": "🎒",
            "isCorrect": false
          },
          {
            "word": "map",
            "emoji": "🗺️",
            "isCorrect": false
          }
        ],
        "explanationTr": "dad ve pad ikisi de '-ad' ses grubudur!"
      },
      {
        "group": "-ag ses grubu",
        "promptTr": "Hangi kelime 'bag' (çanta) ile aynı '-ag' ses grubundadır?",
        "targetWord": "bag",
        "targetEmoji": "🎒",
        "options": [
          {
            "word": "rag",
            "emoji": "🧽",
            "isCorrect": true
          },
          {
            "word": "cap",
            "emoji": "🧢",
            "isCorrect": false
          },
          {
            "word": "man",
            "emoji": "👨",
            "isCorrect": false
          }
        ],
        "explanationTr": "bag ve rag ikisi de '-ag' sesiyle biter!"
      },
      {
        "group": "-ap ses grubu",
        "promptTr": "Hangi kelime 'cap' (şapka) ile kafiyelidir (-ap)?",
        "targetWord": "cap",
        "targetEmoji": "🧢",
        "options": [
          {
            "word": "map",
            "emoji": "🗺️",
            "isCorrect": true
          },
          {
            "word": "cat",
            "emoji": "🐱",
            "isCorrect": false
          },
          {
            "word": "six",
            "emoji": "6️⃣",
            "isCorrect": false
          }
        ],
        "explanationTr": "cap - map - nap - tap hepsi '-ap' ses grubudur!"
      },
      {
        "group": "Kısa 'i' sesi",
        "promptTr": "Hangi kelimenin sesi 'grin' ile AYNIDIR?",
        "targetWord": "grin",
        "targetEmoji": "😁",
        "options": [
          {
            "word": "milk",
            "emoji": "🥛",
            "isCorrect": true
          },
          {
            "word": "desk",
            "emoji": "🪑",
            "isCorrect": false
          },
          {
            "word": "red",
            "emoji": "🔴",
            "isCorrect": false
          }
        ],
        "explanationTr": "'grin' ve 'milk' ikisi de kısa 'i' sesine sahiptir!"
      }
    ]
  },
  {
    "id": "island_3",
    "order": 3,
    "title": "Sınıf, Renkler & Sayılar",
    "subtitle": "Classroom Objects, 1–20, Colours, Komutlar & My/His/Her",
    "bulletins": "Bülten 5, 6, 8",
    "color": "#FFE08A",
    "bgSoft": "#FFFBF0",
    "icon": "🖍️",
    "mascotId": "kitty_painter",
    "words": [
      {
        "en": "desk",
        "tr": "sıra",
        "emoji": "🪑",
        "example": "This is a desk.",
        "exampleTr": "Bu bir sıra.",
        "cat": "Sınıf"
      },
      {
        "en": "chair",
        "tr": "sandalye",
        "emoji": "💺",
        "example": "Sit on your chair.",
        "exampleTr": "Sandalyene otur.",
        "cat": "Sınıf"
      },
      {
        "en": "pencil",
        "tr": "kurşun kalem",
        "emoji": "✏️",
        "example": "Pass the pencil, please.",
        "exampleTr": "Lütfen kalemi uzat.",
        "cat": "Sınıf"
      },
      {
        "en": "pencil case",
        "tr": "kalem kutusu",
        "emoji": "👝",
        "example": "My pencil case is green.",
        "exampleTr": "Kalem kutum yeşil.",
        "cat": "Sınıf"
      },
      {
        "en": "notebook",
        "tr": "defter",
        "emoji": "📓",
        "example": "Look at my notebook.",
        "exampleTr": "Defterime bak.",
        "cat": "Sınıf"
      },
      {
        "en": "book",
        "tr": "kitap",
        "emoji": "📘",
        "example": "Open your book!",
        "exampleTr": "Kitabını aç!",
        "cat": "Sınıf"
      },
      {
        "en": "rubber",
        "tr": "silgi",
        "emoji": "🧽",
        "example": "It is a pink rubber.",
        "exampleTr": "Bu pembe bir silgi.",
        "cat": "Sınıf"
      },
      {
        "en": "sharpener",
        "tr": "kalemtıraş",
        "emoji": "🔪",
        "example": "The sharpener is yellow.",
        "exampleTr": "Kalemtıraş sarı.",
        "cat": "Sınıf"
      },
      {
        "en": "scissors",
        "tr": "makas",
        "emoji": "✂️",
        "example": "These are green scissors.",
        "exampleTr": "Bunlar yeşil makas.",
        "cat": "Sınıf"
      },
      {
        "en": "glue",
        "tr": "yapıştırıcı",
        "emoji": "🧴",
        "example": "I have glue.",
        "exampleTr": "Yapıştırıcım var.",
        "cat": "Sınıf"
      },
      {
        "en": "ruler",
        "tr": "cetvel",
        "emoji": "📏",
        "example": "This is a yellow ruler.",
        "exampleTr": "Bu sarı bir cetvel.",
        "cat": "Sınıf"
      },
      {
        "en": "crayon",
        "tr": "boya kalemi",
        "emoji": "🖍️",
        "example": "Pass the crayons.",
        "exampleTr": "Boya kalemlerini uzat.",
        "cat": "Sınıf"
      },
      {
        "en": "whiteboard",
        "tr": "beyaz tahta",
        "emoji": "📋",
        "example": "Look at the whiteboard!",
        "exampleTr": "Tahtaya bak!",
        "cat": "Sınıf"
      },
      {
        "en": "bookcase",
        "tr": "kitaplık",
        "emoji": "🗄️",
        "example": "That is a bookcase.",
        "exampleTr": "Şu bir kitaplık.",
        "cat": "Sınıf"
      },
      {
        "en": "tablet",
        "tr": "tablet",
        "emoji": "📱",
        "example": "This is a tablet.",
        "exampleTr": "Bu bir tablet.",
        "cat": "Sınıf"
      },
      {
        "en": "window",
        "tr": "pencere",
        "emoji": "🪟",
        "example": "Open the window, please.",
        "exampleTr": "Lütfen pencereyi aç.",
        "cat": "Sınıf"
      },
      {
        "en": "door",
        "tr": "kapı",
        "emoji": "🚪",
        "example": "Close the door!",
        "exampleTr": "Kapıyı kapat!",
        "cat": "Sınıf"
      },
      {
        "en": "clock",
        "tr": "saat",
        "emoji": "⏰",
        "example": "Is it a clock?",
        "exampleTr": "O bir saat mi?",
        "cat": "Sınıf"
      },
      {
        "en": "red",
        "tr": "kırmızı",
        "emoji": "🔴",
        "example": "It is red.",
        "exampleTr": "O kırmızı.",
        "cat": "Renkler"
      },
      {
        "en": "blue",
        "tr": "mavi",
        "emoji": "🔵",
        "example": "My bag is blue.",
        "exampleTr": "Çantam mavi.",
        "cat": "Renkler"
      },
      {
        "en": "yellow",
        "tr": "sarı",
        "emoji": "🟡",
        "example": "The pencil is yellow.",
        "exampleTr": "Kalem sarı.",
        "cat": "Renkler"
      },
      {
        "en": "green",
        "tr": "yeşil",
        "emoji": "🟢",
        "example": "It is green.",
        "exampleTr": "O yeşil.",
        "cat": "Renkler"
      },
      {
        "en": "purple",
        "tr": "mor",
        "emoji": "🟣",
        "example": "I like purple.",
        "exampleTr": "Moru severim.",
        "cat": "Renkler"
      },
      {
        "en": "pink",
        "tr": "pembe",
        "emoji": "🩷",
        "example": "Her ribbon is pink.",
        "exampleTr": "Onun kurdelesi pembe.",
        "cat": "Renkler"
      },
      {
        "en": "orange",
        "tr": "turuncu",
        "emoji": "🟠",
        "example": "The book is orange.",
        "exampleTr": "Kitap turuncu.",
        "cat": "Renkler"
      },
      {
        "en": "brown",
        "tr": "kahverengi",
        "emoji": "🟤",
        "example": "The desk is brown.",
        "exampleTr": "Sıra kahverengi.",
        "cat": "Renkler"
      },
      {
        "en": "black",
        "tr": "siyah",
        "emoji": "⚫",
        "example": "It is black.",
        "exampleTr": "O siyah.",
        "cat": "Renkler"
      },
      {
        "en": "white",
        "tr": "beyaz",
        "emoji": "⚪",
        "example": "The board is white.",
        "exampleTr": "Tahta beyaz.",
        "cat": "Renkler"
      },
      {
        "en": "eleven",
        "tr": "on bir (11)",
        "emoji": "1️⃣1️⃣",
        "example": "Eleven pencils.",
        "exampleTr": "On bir kalem.",
        "cat": "Sayılar"
      },
      {
        "en": "twelve",
        "tr": "on iki (12)",
        "emoji": "1️⃣2️⃣",
        "example": "Twelve books.",
        "exampleTr": "On iki kitap.",
        "cat": "Sayılar"
      },
      {
        "en": "thirteen",
        "tr": "on üç (13)",
        "emoji": "1️⃣3️⃣",
        "example": "Thirteen crayons.",
        "exampleTr": "On üç boya kalemi.",
        "cat": "Sayılar"
      },
      {
        "en": "fourteen",
        "tr": "on dört (14)",
        "emoji": "1️⃣4️⃣",
        "example": "Fourteen stars.",
        "exampleTr": "On dört yıldız.",
        "cat": "Sayılar"
      },
      {
        "en": "fifteen",
        "tr": "on beş (15)",
        "emoji": "1️⃣5️⃣",
        "example": "Fifteen rubbers.",
        "exampleTr": "On beş silgi.",
        "cat": "Sayılar"
      },
      {
        "en": "sixteen",
        "tr": "on altı (16)",
        "emoji": "1️⃣6️⃣",
        "example": "Sixteen pencils.",
        "exampleTr": "On altı kalem.",
        "cat": "Sayılar"
      },
      {
        "en": "seventeen",
        "tr": "on yedi (17)",
        "emoji": "1️⃣7️⃣",
        "example": "Seventeen apples.",
        "exampleTr": "On yedi elma.",
        "cat": "Sayılar"
      },
      {
        "en": "eighteen",
        "tr": "on sekiz (18)",
        "emoji": "1️⃣8️⃣",
        "example": "Eighteen chairs.",
        "exampleTr": "On sekiz sandalye.",
        "cat": "Sayılar"
      },
      {
        "en": "nineteen",
        "tr": "on dokuz (19)",
        "emoji": "1️⃣9️⃣",
        "example": "Nineteen desks.",
        "exampleTr": "On dokuz sıra.",
        "cat": "Sayılar"
      },
      {
        "en": "twenty",
        "tr": "yirmi (20)",
        "emoji": "2️⃣0️⃣",
        "example": "Count to twenty!",
        "exampleTr": "Yirmiye kadar say!",
        "cat": "Sayılar"
      },
      {
        "en": "Stand up",
        "tr": "Ayağa kalk",
        "emoji": "🧍",
        "example": "Stand up, please!",
        "exampleTr": "Lütfen ayağa kalk!",
        "cat": "Komutlar"
      },
      {
        "en": "Sit down",
        "tr": "Otur",
        "emoji": "🪑",
        "example": "Sit down, please!",
        "exampleTr": "Lütfen otur!",
        "cat": "Komutlar"
      },
      {
        "en": "Be quiet",
        "tr": "Sessiz ol",
        "emoji": "🤫",
        "example": "Listen! Be quiet, please!",
        "exampleTr": "Dinle! Lütfen sessiz ol!",
        "cat": "Komutlar"
      },
      {
        "en": "Raise your hand",
        "tr": "Elini / parmak kaldır",
        "emoji": "🙋",
        "example": "Raise your hand, please!",
        "exampleTr": "Lütfen elini kaldır!",
        "cat": "Komutlar"
      },
      {
        "en": "Open your book",
        "tr": "Kitabını aç",
        "emoji": "📖",
        "example": "Open your book!",
        "exampleTr": "Kitabını aç!",
        "cat": "Komutlar"
      },
      {
        "en": "Close your book",
        "tr": "Kitabını kapat",
        "emoji": "📕",
        "example": "Close your book!",
        "exampleTr": "Kitabını kapat!",
        "cat": "Komutlar"
      },
      {
        "en": "Good morning",
        "tr": "Günaydın",
        "emoji": "🌅",
        "example": "Good morning, teacher!",
        "exampleTr": "Günaydın öğretmenim!",
        "cat": "Selamlaşma"
      },
      {
        "en": "Good afternoon",
        "tr": "İyi öğleden sonralar",
        "emoji": "☀️",
        "example": "Good afternoon, friends!",
        "exampleTr": "İyi öğlenler arkadaşlar!",
        "cat": "Selamlaşma"
      },
      {
        "en": "Good night",
        "tr": "İyi geceler",
        "emoji": "🌃",
        "example": "Good night, Mom!",
        "exampleTr": "İyi geceler anne!",
        "cat": "Selamlaşma"
      }
    ],
    "sentences": [
      {
        "tr": "O ne renk?",
        "en": "What colour is it?",
        "tokens": [
          "What",
          "colour",
          "is",
          "it?"
        ],
        "hint": "Renk sorarken 'What colour is it?' deriz.",
        "grammarTag": "Renk Sorusu"
      },
      {
        "tr": "Lütfen tahtaya gel!",
        "en": "Come to the board, please!",
        "tokens": [
          "Come",
          "to",
          "the",
          "board,",
          "please!"
        ],
        "hint": "Komut cümleleri eylemle (Come) başlar!",
        "grammarTag": "Sınıf Komutu"
      },
      {
        "tr": "Lütfen pencereyi aç!",
        "en": "Open the window, please!",
        "tokens": [
          "Open",
          "the",
          "window,",
          "please!"
        ],
        "hint": "Open = aç, window = pencere.",
        "grammarTag": "Sınıf Komutu"
      },
      {
        "tr": "Lütfen elini kaldır!",
        "en": "Raise your hand, please!",
        "tokens": [
          "Raise",
          "your",
          "hand,",
          "please!"
        ],
        "hint": "Raise = kaldır, your hand = elin.",
        "grammarTag": "Sınıf Komutu"
      },
      {
        "tr": "Lütfen kalemi uzat!",
        "en": "Pass the pencil, please!",
        "tokens": [
          "Pass",
          "the",
          "pencil,",
          "please!"
        ],
        "hint": "Pass = uzat / ver.",
        "grammarTag": "Sınıf Komutu"
      },
      {
        "tr": "Benim çantam mavi.",
        "en": "My bag is blue.",
        "tokens": [
          "My",
          "bag",
          "is",
          "blue."
        ],
        "hint": "My = benim.",
        "grammarTag": "my/your/his/her"
      },
      {
        "tr": "Senin öğretmenin çok iyi.",
        "en": "Your teacher is nice.",
        "tokens": [
          "Your",
          "teacher",
          "is",
          "nice."
        ],
        "hint": "Your = senin.",
        "grammarTag": "my/your/his/her"
      },
      {
        "tr": "Onun (kız) sırası sarı.",
        "en": "Her desk is yellow.",
        "tokens": [
          "Her",
          "desk",
          "is",
          "yellow."
        ],
        "hint": "Kızlar için 'onun' derken 'Her' kullanırız!",
        "grammarTag": "my/your/his/her"
      },
      {
        "tr": "Onun (erkek) beslenme çantası masada.",
        "en": "His lunchbox is on the table.",
        "tokens": [
          "His",
          "lunchbox",
          "is",
          "on",
          "the",
          "table."
        ],
        "hint": "Erkekler için 'onun' derken 'His' kullanırız!",
        "grammarTag": "my/your/his/her"
      },
      {
        "tr": "Bizim okulumuz büyük.",
        "en": "Our school is big.",
        "tokens": [
          "Our",
          "school",
          "is",
          "big."
        ],
        "hint": "Our = bizim.",
        "grammarTag": "our / their"
      },
      {
        "tr": "Onların kitapları masada.",
        "en": "Their books are on the desk.",
        "tokens": [
          "Their",
          "books",
          "are",
          "on",
          "the",
          "desk."
        ],
        "hint": "Their = onların.",
        "grammarTag": "our / their"
      }
    ],
    "phonics": [
      {
        "group": "-at ses grubu",
        "promptTr": "Hangi kelime 'hat' (şapka) ile kafiyelidir (-at)?",
        "targetWord": "hat",
        "targetEmoji": "🎩",
        "options": [
          {
            "word": "mat",
            "emoji": "🧘",
            "isCorrect": true
          },
          {
            "word": "map",
            "emoji": "🗺️",
            "isCorrect": false
          },
          {
            "word": "jam",
            "emoji": "🍓",
            "isCorrect": false
          }
        ],
        "explanationTr": "hat - mat - bat - rat - cat hepsi '-at' ses grubudur!"
      },
      {
        "group": "-at ses grubu",
        "promptTr": "Hangi kelime 'bat' (yarasa) ile aynı '-at' ses grubundadır?",
        "targetWord": "bat",
        "targetEmoji": "🦇",
        "options": [
          {
            "word": "rat",
            "emoji": "🐭",
            "isCorrect": true
          },
          {
            "word": "fan",
            "emoji": "🌀",
            "isCorrect": false
          },
          {
            "word": "dad",
            "emoji": "👨",
            "isCorrect": false
          }
        ],
        "explanationTr": "bat ve rat ikisi de '-at' sesiyle biter!"
      },
      {
        "group": "Farklı Sesi Bul",
        "promptTr": "Hangi kelimenin son sesi DİĞERLERİNDEN FARKLI?",
        "targetWord": "farklıyı bul",
        "targetEmoji": "🔎",
        "options": [
          {
            "word": "big",
            "emoji": "🐘",
            "isCorrect": true
          },
          {
            "word": "mat",
            "emoji": "🧘",
            "isCorrect": false
          },
          {
            "word": "hat",
            "emoji": "🎩",
            "isCorrect": false
          }
        ],
        "explanationTr": "'mat' ve 'hat' '-at' ile biter, 'big' kısa 'i' seslidir!"
      },
      {
        "group": "Kısa 'a' Tekrar",
        "promptTr": "Hangi kelime 'nap' (şekerleme) ile kafiyelidir?",
        "targetWord": "nap",
        "targetEmoji": "😴",
        "options": [
          {
            "word": "tap",
            "emoji": "🚰",
            "isCorrect": true
          },
          {
            "word": "ram",
            "emoji": "🐏",
            "isCorrect": false
          },
          {
            "word": "bag",
            "emoji": "🎒",
            "isCorrect": false
          }
        ],
        "explanationTr": "nap - tap - cap - map hepsi '-ap' ses grubundadır!"
      }
    ]
  },
  {
    "id": "island_4",
    "order": 4,
    "title": "Doğa & Gölet Adası",
    "subtitle": "Living Things, Pond Animals, There is / There are & Kısa 'o'",
    "bulletins": "Bülten 10",
    "color": "#9BE8B8",
    "bgSoft": "#ECFAF2",
    "icon": "🐸",
    "mascotId": "golet_kurbaga",
    "words": [
      {
        "en": "grass",
        "tr": "çimen",
        "emoji": "🌿",
        "example": "There is an earthworm on the grass.",
        "exampleTr": "Çimenin üstünde bir solucan var.",
        "cat": "Bitkiler"
      },
      {
        "en": "flower",
        "tr": "çiçek",
        "emoji": "🌸",
        "example": "There are red flowers.",
        "exampleTr": "Kırmızı çiçekler var.",
        "cat": "Bitkiler"
      },
      {
        "en": "tree",
        "tr": "ağaç",
        "emoji": "🌳",
        "example": "Trees are big plants.",
        "exampleTr": "Ağaçlar büyük bitkilerdir.",
        "cat": "Bitkiler"
      },
      {
        "en": "plant",
        "tr": "bitki",
        "emoji": "🪴",
        "example": "Plants are living things.",
        "exampleTr": "Bitkiler canlı varlıklardır.",
        "cat": "Bitkiler"
      },
      {
        "en": "water lily",
        "tr": "nilüfer çiçeği",
        "emoji": "🪷",
        "example": "There are water lilies in the pond.",
        "exampleTr": "Gölette nilüferler var.",
        "cat": "Gölet"
      },
      {
        "en": "pond",
        "tr": "gölet",
        "emoji": "🏞️",
        "example": "Many animals live in a pond.",
        "exampleTr": "Gölette birçok hayvan yaşar.",
        "cat": "Gölet"
      },
      {
        "en": "ant",
        "tr": "karınca",
        "emoji": "🐜",
        "example": "There are two ants.",
        "exampleTr": "İki karınca var.",
        "cat": "Hayvanlar"
      },
      {
        "en": "earthworm",
        "tr": "toprak solucanı",
        "emoji": "🪱",
        "example": "There is an earthworm.",
        "exampleTr": "Bir toprak solucanı var.",
        "cat": "Hayvanlar"
      },
      {
        "en": "bee",
        "tr": "arı",
        "emoji": "🐝",
        "example": "Bees like flowers.",
        "exampleTr": "Arılar çiçekleri sever.",
        "cat": "Hayvanlar"
      },
      {
        "en": "butterfly",
        "tr": "kelebek",
        "emoji": "🦋",
        "example": "There is a green butterfly.",
        "exampleTr": "Yeşil bir kelebek var.",
        "cat": "Hayvanlar"
      },
      {
        "en": "mosquito",
        "tr": "sivrisinek",
        "emoji": "🦟",
        "example": "There is a mosquito.",
        "exampleTr": "Bir sivrisinek var.",
        "cat": "Gölet"
      },
      {
        "en": "dragonfly",
        "tr": "yusufçuk / helikopter böceği",
        "emoji": "🪰",
        "example": "Dragonflies fly like helicopters!",
        "exampleTr": "Yusufçuklar helikopter gibi uçar!",
        "cat": "Gölet"
      },
      {
        "en": "water strider",
        "tr": "su örümceği",
        "emoji": "🕷️",
        "example": "It walks on the water!",
        "exampleTr": "Suyun üstünde yürür!",
        "cat": "Gölet"
      },
      {
        "en": "fish",
        "tr": "balık",
        "emoji": "🐠",
        "example": "There is an orange fish.",
        "exampleTr": "Turuncu bir balık var.",
        "cat": "Gölet"
      },
      {
        "en": "frog",
        "tr": "kurbağa",
        "emoji": "🐸",
        "example": "There is a frog on the rock.",
        "exampleTr": "Kayanın üstünde bir kurbağa var.",
        "cat": "Gölet"
      },
      {
        "en": "tadpole",
        "tr": "iribaş (yavru kurbağa)",
        "emoji": "🫧",
        "example": "Tadpoles are baby frogs.",
        "exampleTr": "İribaşlar yavru kurbağalardır.",
        "cat": "Gölet"
      },
      {
        "en": "animal",
        "tr": "hayvan",
        "emoji": "🐾",
        "example": "Animals are living things.",
        "exampleTr": "Hayvanlar canlı varlıklardır.",
        "cat": "Canlılar"
      },
      {
        "en": "living things",
        "tr": "canlı varlıklar",
        "emoji": "🌱",
        "example": "Plants and animals are living things.",
        "exampleTr": "Bitkiler ve hayvanlar canlı varlıklardır.",
        "cat": "Canlılar"
      }
    ],
    "sentences": [
      {
        "tr": "Bir kurbağa var.",
        "en": "There is a frog.",
        "tokens": [
          "There",
          "is",
          "a",
          "frog."
        ],
        "hint": "TEK bir varlıktan bahsederken 'There is' kullanırız!",
        "grammarTag": "There is"
      },
      {
        "tr": "Bir balık var.",
        "en": "There is a fish.",
        "tokens": [
          "There",
          "is",
          "a",
          "fish."
        ],
        "hint": "Tek bir balık olduğu için 'There is' gelir.",
        "grammarTag": "There is"
      },
      {
        "tr": "Bir kelebek var.",
        "en": "There is a butterfly.",
        "tokens": [
          "There",
          "is",
          "a",
          "butterfly."
        ],
        "hint": "Tekil: There is a butterfly.",
        "grammarTag": "There is"
      },
      {
        "tr": "Bir toprak solucanı var.",
        "en": "There is an earthworm.",
        "tokens": [
          "There",
          "is",
          "an",
          "earthworm."
        ],
        "hint": "'earthworm' sesli harfle başladığı için 'an' alır!",
        "grammarTag": "There is"
      },
      {
        "tr": "Çiçekler var.",
        "en": "There are flowers.",
        "tokens": [
          "There",
          "are",
          "flowers."
        ],
        "hint": "BİRDEN FAZLA varlık için 'There are' kullanırız!",
        "grammarTag": "There are"
      },
      {
        "tr": "Arılar var.",
        "en": "There are bees.",
        "tokens": [
          "There",
          "are",
          "bees."
        ],
        "hint": "Çoğul (-s) olduğu için 'There are' gelir.",
        "grammarTag": "There are"
      },
      {
        "tr": "İki karınca var.",
        "en": "There are two ants.",
        "tokens": [
          "There",
          "are",
          "two",
          "ants."
        ],
        "hint": "İki (two) çoğul olduğu için 'There are' kullanılır.",
        "grammarTag": "There are"
      },
      {
        "tr": "Gölette nilüferler var.",
        "en": "There are water lilies in the pond.",
        "tokens": [
          "There",
          "are",
          "water",
          "lilies",
          "in",
          "the",
          "pond."
        ],
        "hint": "Birden fazla nilüfer: There are water lilies...",
        "grammarTag": "There are"
      },
      {
        "tr": "İribaşlar yavru kurbağalardır.",
        "en": "Tadpoles are baby frogs.",
        "tokens": [
          "Tadpoles",
          "are",
          "baby",
          "frogs."
        ],
        "hint": "Tadpoles = iribaşlar, baby frogs = yavru kurbağalar.",
        "grammarTag": "Okuma"
      }
    ],
    "phonics": [
      {
        "group": "Kısa 'o' sesi",
        "promptTr": "Hangi kelime 'frog' (kurbağa) ile aynı kısa 'o' sesine sahip?",
        "targetWord": "frog",
        "targetEmoji": "🐸",
        "options": [
          {
            "word": "rock",
            "emoji": "🪨",
            "isCorrect": true
          },
          {
            "word": "cat",
            "emoji": "🐱",
            "isCorrect": false
          },
          {
            "word": "fish",
            "emoji": "🐟",
            "isCorrect": false
          }
        ],
        "explanationTr": "frog - rock - pot - hot - doll - sock hepsi kısa 'o' seslidir!"
      },
      {
        "group": "Kısa 'o' sesi",
        "promptTr": "Hangi kelime 'pot' (tencere/saksı) ile kafiyelidir?",
        "targetWord": "pot",
        "targetEmoji": "🍲",
        "options": [
          {
            "word": "hot",
            "emoji": "🔥",
            "isCorrect": true
          },
          {
            "word": "hat",
            "emoji": "🎩",
            "isCorrect": false
          },
          {
            "word": "six",
            "emoji": "6️⃣",
            "isCorrect": false
          }
        ],
        "explanationTr": "pot ve hot ikisi de '-ot' (kısa o) sesiyle biter!"
      },
      {
        "group": "Kısa 'o' sesi",
        "promptTr": "Hangi kelime 'rock' (kaya) ile kafiyelidir?",
        "targetWord": "rock",
        "targetEmoji": "🪨",
        "options": [
          {
            "word": "sock",
            "emoji": "🧦",
            "isCorrect": true
          },
          {
            "word": "bag",
            "emoji": "🎒",
            "isCorrect": false
          },
          {
            "word": "wig",
            "emoji": "💇",
            "isCorrect": false
          }
        ],
        "explanationTr": "rock ve sock ikisi de '-ock' (kısa o) sesiyle biter!"
      },
      {
        "group": "Kısa 'o' sesi",
        "promptTr": "Hangi kelimenin sesi DİĞERLERİNDEN FARKLI?",
        "targetWord": "farklıyı bul",
        "targetEmoji": "🔎",
        "options": [
          {
            "word": "milk",
            "emoji": "🥛",
            "isCorrect": true
          },
          {
            "word": "doll",
            "emoji": "🪆",
            "isCorrect": false
          },
          {
            "word": "frog",
            "emoji": "🐸",
            "isCorrect": false
          }
        ],
        "explanationTr": "'doll' ve 'frog' kısa 'o' seslidir, 'milk' kısa 'i' seslidir!"
      }
    ]
  },
  {
    "id": "island_5",
    "order": 5,
    "title": "Vücudumuz & Robix Adası",
    "subtitle": "Body Parts, Have Got / Has Got & Tüm Sesler Tekrarı",
    "bulletins": "Bülten 10",
    "color": "#CDB4FF",
    "bgSoft": "#F5F0FF",
    "icon": "🤖",
    "mascotId": "robix_buddy",
    "words": [
      {
        "en": "head",
        "tr": "kafa / baş",
        "emoji": "🗣️",
        "example": "Robix has got a head.",
        "exampleTr": "Robix'in bir kafası var.",
        "cat": "Vücut"
      },
      {
        "en": "hair",
        "tr": "saç",
        "emoji": "💇",
        "example": "I have got brown hair.",
        "exampleTr": "Kahverengi saçlarım var.",
        "cat": "Vücut"
      },
      {
        "en": "face",
        "tr": "yüz",
        "emoji": "😊",
        "example": "Wash your face.",
        "exampleTr": "Yüzünü yıka.",
        "cat": "Vücut"
      },
      {
        "en": "eye",
        "tr": "göz",
        "emoji": "👁️",
        "example": "I have got two eyes.",
        "exampleTr": "İki gözüm var.",
        "cat": "Vücut"
      },
      {
        "en": "ear",
        "tr": "kulak",
        "emoji": "👂",
        "example": "I have got two ears.",
        "exampleTr": "İki kulağım var.",
        "cat": "Vücut"
      },
      {
        "en": "nose",
        "tr": "burun",
        "emoji": "👃",
        "example": "I have got one nose.",
        "exampleTr": "Bir burnum var.",
        "cat": "Vücut"
      },
      {
        "en": "mouth",
        "tr": "ağız",
        "emoji": "👄",
        "example": "Robix has got a big mouth.",
        "exampleTr": "Robix'in büyük bir ağzı var.",
        "cat": "Vücut"
      },
      {
        "en": "neck",
        "tr": "boyun",
        "emoji": "🦒",
        "example": "I have got a neck.",
        "exampleTr": "Bir boynum var.",
        "cat": "Vücut"
      },
      {
        "en": "shoulder",
        "tr": "omuz",
        "emoji": "🤷",
        "example": "I have got two shoulders.",
        "exampleTr": "İki omzum var.",
        "cat": "Vücut"
      },
      {
        "en": "arm",
        "tr": "kol",
        "emoji": "💪",
        "example": "Robix has got long arms.",
        "exampleTr": "Robix'in uzun kolları var.",
        "cat": "Vücut"
      },
      {
        "en": "hand",
        "tr": "el",
        "emoji": "✋",
        "example": "We have got two hands.",
        "exampleTr": "İki elimiz var.",
        "cat": "Vücut"
      },
      {
        "en": "finger",
        "tr": "el parmağı",
        "emoji": "🖐️",
        "example": "I have got ten fingers.",
        "exampleTr": "On parmağım var.",
        "cat": "Vücut"
      },
      {
        "en": "body",
        "tr": "vücut",
        "emoji": "🧍",
        "example": "This is my body.",
        "exampleTr": "Bu benim vücudum.",
        "cat": "Vücut"
      },
      {
        "en": "leg",
        "tr": "bacak",
        "emoji": "🦵",
        "example": "It has got four legs.",
        "exampleTr": "Onun dört bacağı var.",
        "cat": "Vücut"
      },
      {
        "en": "knee",
        "tr": "diz",
        "emoji": "🦵",
        "example": "I have got two knees.",
        "exampleTr": "İki dizim var.",
        "cat": "Vücut"
      },
      {
        "en": "feet",
        "tr": "ayaklar",
        "emoji": "🦶",
        "example": "I have got two feet to run!",
        "exampleTr": "Koşmak için iki ayağım var!",
        "cat": "Vücut"
      },
      {
        "en": "toe",
        "tr": "ayak parmağı",
        "emoji": "🧦",
        "example": "I have got ten toes.",
        "exampleTr": "On ayak parmağım var.",
        "cat": "Vücut"
      },
      {
        "en": "glasses",
        "tr": "gözlük",
        "emoji": "👓",
        "example": "I've got black glasses.",
        "exampleTr": "Siyah gözlüğüm var.",
        "cat": "Görünüm"
      },
      {
        "en": "tall",
        "tr": "uzun boylu",
        "emoji": "🦒",
        "example": "I am tall.",
        "exampleTr": "Ben uzun boyluyum.",
        "cat": "Görünüm"
      },
      {
        "en": "big",
        "tr": "büyük",
        "emoji": "🐘",
        "example": "It is a big mouth.",
        "exampleTr": "O büyük bir ağız.",
        "cat": "Görünüm"
      },
      {
        "en": "small",
        "tr": "küçük",
        "emoji": "🐁",
        "example": "It has got a small tail.",
        "exampleTr": "Onun küçük bir kuyruğu var.",
        "cat": "Görünüm"
      }
    ],
    "sentences": [
      {
        "tr": "Benim iki gözüm var.",
        "en": "I have got two eyes.",
        "tokens": [
          "I",
          "have",
          "got",
          "two",
          "eyes."
        ],
        "hint": "I / You / We / They ile 'have got' kullanılır!",
        "grammarTag": "have got"
      },
      {
        "tr": "Benim kahverengi saçlarım var.",
        "en": "I have got brown hair.",
        "tokens": [
          "I",
          "have",
          "got",
          "brown",
          "hair."
        ],
        "hint": "I + have got + brown hair.",
        "grammarTag": "have got"
      },
      {
        "tr": "Senin mavi gözlerin var.",
        "en": "You have got blue eyes.",
        "tokens": [
          "You",
          "have",
          "got",
          "blue",
          "eyes."
        ],
        "hint": "'You' ile her zaman 'have got' gelir!",
        "grammarTag": "have got"
      },
      {
        "tr": "Bizim iki elimiz var.",
        "en": "We have got two hands.",
        "tokens": [
          "We",
          "have",
          "got",
          "two",
          "hands."
        ],
        "hint": "'We' (Biz) ile 'have got' kullanılır.",
        "grammarTag": "have got"
      },
      {
        "tr": "Onun (kız) uzun saçları var.",
        "en": "She has got long hair.",
        "tokens": [
          "She",
          "has",
          "got",
          "long",
          "hair."
        ],
        "hint": "He / She / It ile 'has got' kullanılır!",
        "grammarTag": "has got"
      },
      {
        "tr": "Onun (erkek) bir elması var.",
        "en": "He has got an apple.",
        "tokens": [
          "He",
          "has",
          "got",
          "an",
          "apple."
        ],
        "hint": "'He' ile 'has got' gelir!",
        "grammarTag": "has got"
      },
      {
        "tr": "Onun (hayvan/nesne) dört bacağı var.",
        "en": "It has got four legs.",
        "tokens": [
          "It",
          "has",
          "got",
          "four",
          "legs."
        ],
        "hint": "'It' ile 'has got' kullanılır!",
        "grammarTag": "has got"
      },
      {
        "tr": "Robix'in büyük bir ağzı var.",
        "en": "Robix has got a big mouth.",
        "tokens": [
          "Robix",
          "has",
          "got",
          "a",
          "big",
          "mouth."
        ],
        "hint": "Robix tek bir robot (It/He) olduğu için 'has got' alır!",
        "grammarTag": "has got"
      },
      {
        "tr": "Benim on parmağım var.",
        "en": "I have got ten fingers.",
        "tokens": [
          "I",
          "have",
          "got",
          "ten",
          "fingers."
        ],
        "hint": "I + have got + ten fingers.",
        "grammarTag": "have got"
      },
      {
        "tr": "Senin neyin var?",
        "en": "What have you got?",
        "tokens": [
          "What",
          "have",
          "you",
          "got?"
        ],
        "hint": "Soru sorarken 'What have you got?' deriz.",
        "grammarTag": "Soru"
      }
    ],
    "phonics": [
      {
        "group": "Büyük Tekrar: a / i / o",
        "promptTr": "Hangi kelimede kısa 'o' sesi var?",
        "targetWord": "kısa 'o'",
        "targetEmoji": "⭕",
        "options": [
          {
            "word": "sock",
            "emoji": "🧦",
            "isCorrect": true
          },
          {
            "word": "cat",
            "emoji": "🐱",
            "isCorrect": false
          },
          {
            "word": "milk",
            "emoji": "🥛",
            "isCorrect": false
          }
        ],
        "explanationTr": "'sock' (çorap) kısa 'o' seslidir!"
      },
      {
        "group": "Büyük Tekrar: a / i / o",
        "promptTr": "Hangi kelimede kısa 'i' sesi var?",
        "targetWord": "kısa 'i'",
        "targetEmoji": "🐟",
        "options": [
          {
            "word": "six",
            "emoji": "6️⃣",
            "isCorrect": true
          },
          {
            "word": "jam",
            "emoji": "🍓",
            "isCorrect": false
          },
          {
            "word": "pot",
            "emoji": "🍲",
            "isCorrect": false
          }
        ],
        "explanationTr": "'six' (altı) kısa 'i' seslidir!"
      },
      {
        "group": "Büyük Tekrar: a / i / o",
        "promptTr": "Hangi kelimede kısa 'a' sesi var?",
        "targetWord": "kısa 'a'",
        "targetEmoji": "🍎",
        "options": [
          {
            "word": "map",
            "emoji": "🗺️",
            "isCorrect": true
          },
          {
            "word": "frog",
            "emoji": "🐸",
            "isCorrect": false
          },
          {
            "word": "big",
            "emoji": "🐘",
            "isCorrect": false
          }
        ],
        "explanationTr": "'map' (harita) kısa 'a' (-ap) seslidir!"
      },
      {
        "group": "Büyük Tekrar: Kafiye",
        "promptTr": "Hangi kelime 'doll' ile aynı kısa 'o' sesine sahip?",
        "targetWord": "doll",
        "targetEmoji": "🪆",
        "options": [
          {
            "word": "hot",
            "emoji": "🔥",
            "isCorrect": true
          },
          {
            "word": "can",
            "emoji": "🥫",
            "isCorrect": false
          },
          {
            "word": "fish",
            "emoji": "🐟",
            "isCorrect": false
          }
        ],
        "explanationTr": "'doll' ve 'hot' ikisi de kısa 'o' seslidir!"
      }
    ]
  }
];

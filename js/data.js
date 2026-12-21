/*
 * Learning content. Edit here to add songs, films or phrases.
 * Item = { fr, tr, en, note? }  (note = short teaching tip, optional)
 * Songs/films are never hosted: they play from official YouTube links.
 */
window.CONTENT = {

  songs: [
    {
      id: "derniere-danse", level: "A1", title: "Dernière danse", artist: "Indila",
      yt: "K5KAc5CoCuk",
      spotify: "https://open.spotify.com/search/Indila%20Derni%C3%A8re%20Danse",
      why: { tr: "Yavaş tempo, net telaffuz ve çok basit kelimeler. İlk şarkın olsun.", en: "Slow tempo, clear pronunciation and very simple words. A perfect first song." },
      phrases: [
        { fr: "Je remue le ciel, le jour, la nuit", tr: "Gökyüzünü, gündüzü, geceyi sarsıyorum", en: "I stir up the sky, the day, the night", note: { tr: "« remuer » = kıpırdatmak, altüst etmek. -er ile biten filler je ile -e alır: je remue.", en: "« remuer » = to stir. -er verbs take -e with je: je remue." } },
        { fr: "Je danse avec le vent, la pluie", tr: "Rüzgârla, yağmurla dans ediyorum", en: "I dance with the wind, the rain", note: { tr: "« avec » = ile. Türkçedeki -le/-la eki gibi.", en: "« avec » = with." } }
      ],
      words: [
        { fr: "la danse", tr: "dans", en: "dance", note: { tr: "Dişil: la danse, bu yüzden « dernière » (son) da dişil.", en: "Feminine: la danse, so « dernière » is feminine too." } },
        { fr: "dernier / dernière", tr: "son, sonuncu", en: "last" },
        { fr: "le ciel", tr: "gökyüzü", en: "sky" },
        { fr: "la nuit", tr: "gece", en: "night" },
        { fr: "le vent", tr: "rüzgâr", en: "wind" },
        { fr: "la pluie", tr: "yağmur", en: "rain" }
      ]
    },
    {
      id: "je-veux", level: "A2", title: "Je veux", artist: "Zaz",
      yt: "0TFNGRYMz1U",
      spotify: "https://open.spotify.com/search/Zaz%20Je%20veux",
      why: { tr: "Tekrar eden « je veux » (istiyorum) kalıbı ve olumsuz cümleler için harika.", en: "Great for the repeated « je veux » (I want) pattern and for negative sentences." },
      phrases: [
        { fr: "Donnez-moi une suite au Ritz, je n'en veux pas", tr: "Bana Ritz'de bir süit verin, istemem", en: "Give me a suite at the Ritz, I don't want it", note: { tr: "« en » burada « onu/ondan » yerine geçer: je n'en veux pas = ondan istemiyorum.", en: "« en » replaces « it/of it »: je n'en veux pas." } },
        { fr: "Je veux d'l'amour, d'la joie, de la bonne humeur", tr: "Aşk, neşe, iyi bir ruh hali istiyorum", en: "I want love, joy, good humour", note: { tr: "Konuşma dilinde « de l'amour » → « d'l'amour » yutulur.", en: "In speech « de l'amour » becomes « d'l'amour »." } },
        { fr: "Ce n'est pas votre argent qui fera mon bonheur", tr: "Mutluluğumu sizin paranız sağlamayacak", en: "It's not your money that will make my happiness" }
      ],
      words: [
        { fr: "je veux", tr: "istiyorum", en: "I want" },
        { fr: "l'argent", tr: "para", en: "money" },
        { fr: "le bonheur", tr: "mutluluk", en: "happiness" },
        { fr: "la joie", tr: "neşe, sevinç", en: "joy" },
        { fr: "la bonne humeur", tr: "iyi ruh hali", en: "good mood" },
        { fr: "les bijoux", tr: "mücevherler", en: "jewellery" }
      ]
    },
    {
      id: "il-est-ou-le-bonheur", level: "A2", title: "Il est où le bonheur", artist: "Christophe Maé",
      yt: "m5qXr9lLdwA",
      spotify: "https://open.spotify.com/search/Christophe%20Ma%C3%A9%20Il%20est%20o%C3%B9%20le%20bonheur",
      why: { tr: "Günlük konuşma kalıbıyla soru sormayı öğreten pop şarkı.", en: "A pop song that shows how French people really ask questions." },
      phrases: [
        { fr: "Il est où le bonheur, il est où ?", tr: "Mutluluk nerede, nerede?", en: "Where is happiness, where is it?", note: { tr: "Konuşma dilinde soru sonda: « Il est où ? ». Yazıda: « Où est le bonheur ? ».", en: "Spoken French puts « où » last. Written: « Où est le bonheur ? »." } }
      ],
      words: [
        { fr: "le bonheur", tr: "mutluluk", en: "happiness" },
        { fr: "où", tr: "nerede / nereye", en: "where" },
        { fr: "chercher", tr: "aramak", en: "to look for" },
        { fr: "trouver", tr: "bulmak", en: "to find" },
        { fr: "la vie", tr: "hayat", en: "life" },
        { fr: "heureux / heureuse", tr: "mutlu", en: "happy" }
      ]
    },
    {
      id: "papaoutai", level: "B1", title: "Papaoutai", artist: "Stromae",
      yt: "oiKj0Z_Xnjc",
      spotify: "https://open.spotify.com/search/Stromae%20Papaoutai",
      why: { tr: "Başlığın kendisi bir kelime oyunu: Papa, où t'es ? Konuşma dili ve gelecek zaman için ideal.", en: "The title is a pun: Papa, où t'es? Ideal for spoken French and the future tense." },
      phrases: [
        { fr: "Où t'es, papa, où t'es ?", tr: "Neredesin baba, neredesin?", en: "Where are you, dad, where are you?", note: { tr: "« tu es » → « t'es ». Papaoutai = Papa où t'es.", en: "« tu es » → « t'es ». Papaoutai = Papa où t'es." } },
        { fr: "Dites-moi d'où il vient, enfin je saurai où je vais", tr: "Nereden geldiğini söyleyin, sonunda nereye gittiğimi bileceğim", en: "Tell me where he comes from, finally I'll know where I'm going", note: { tr: "« saurai » = savoir fiilinin gelecek zamanı (-acağım).", en: "« saurai » = future of savoir." } }
      ],
      words: [
        { fr: "le père / papa", tr: "baba", en: "father / dad" },
        { fr: "savoir", tr: "bilmek", en: "to know" },
        { fr: "venir", tr: "gelmek", en: "to come" },
        { fr: "aller", tr: "gitmek", en: "to go" },
        { fr: "d'où", tr: "nereden", en: "from where" },
        { fr: "enfin", tr: "sonunda", en: "finally" }
      ]
    },
    {
      id: "mais-je-taime", level: "B2", title: "Mais je t'aime", artist: "Grand Corps Malade & Camille Lellouche",
      yt: "7ss-xmvLGFw",
      spotify: "https://open.spotify.com/search/Mais%20je%20t%27aime%20Grand%20Corps%20Malade",
      why: { tr: "Slam + şarkı: hızlı, duygusal, zengin kelime. Dinleme için güzel bir B2 meydan okuması.", en: "Slam and song: fast, emotional, rich vocabulary. A great B2 listening challenge." },
      phrases: [
        { fr: "Mais je t'aime", tr: "Ama seni seviyorum", en: "But I love you", note: { tr: "« je t'aime »: je + te + aime. « te » önünde sesli harf olunca t' olur.", en: "« te » becomes t' before a vowel." } }
      ],
      words: [
        { fr: "aimer", tr: "sevmek", en: "to love" },
        { fr: "mais", tr: "ama", en: "but" },
        { fr: "toujours", tr: "her zaman", en: "always" },
        { fr: "jamais", tr: "asla", en: "never" },
        { fr: "ensemble", tr: "birlikte", en: "together" },
        { fr: "se disputer", tr: "tartışmak, kavga etmek", en: "to argue" }
      ]
    }
  ],

  films: [
    {
      id: "extra-french", level: "A1", title: "Extra French", kind: { tr: "Öğrenciler için dizi", en: "Series for learners" },
      yt: "EaNqp4FXh-s",
      netflix: "https://www.netflix.com/search?q=Extra%20French",
      why: { tr: "Fransızca öğrenenler için yapılmış; yavaş, net, sahnelerle desteklenen bir dizi. Sıfırdan başlayanlar için ideal.", en: "Made for French learners: slow, clear, supported by what you see. Ideal for beginners." },
      words: [
        { fr: "Je m'appelle Sam.", tr: "Benim adım Sam.", en: "My name is Sam." },
        { fr: "Tu habites où ?", tr: "Nerede yaşıyorsun?", en: "Where do you live?" },
        { fr: "J'habite à Paris.", tr: "Paris'te yaşıyorum.", en: "I live in Paris." },
        { fr: "Enchanté !", tr: "Memnun oldum!", en: "Nice to meet you!" }
      ]
    },
    {
      id: "petit-prince", level: "A2", title: "Le Petit Prince", kind: { tr: "Animasyon film (2015)", en: "Animated film (2015)" },
      yt: "Ih5b_Jk0g3M",
      netflix: "https://www.netflix.com/search?q=Le%20Petit%20Prince",
      why: { tr: "Dünyanın en çok okunan Fransızca kitabının filmi. Anlaşılır cümleler, güzel ifadeler.", en: "The film of the most-read French book in the world. Clear sentences, beautiful expressions." },
      words: [
        { fr: "S'il te plaît, dessine-moi un mouton.", tr: "Lütfen bana bir koyun çiz.", en: "Please, draw me a sheep.", note: { tr: "Emir kipi: dessine + moi = dessine-moi.", en: "Imperative: dessine + moi." } },
        { fr: "On ne voit bien qu'avec le cœur.", tr: "İnsan ancak yüreğiyle iyi görür.", en: "One only sees well with the heart." },
        { fr: "L'essentiel est invisible pour les yeux.", tr: "Asıl önemli olan gözle görünmez.", en: "What is essential is invisible to the eye." },
        { fr: "apprivoiser", tr: "evcilleştirmek, bağ kurmak", en: "to tame, to build a bond" }
      ]
    },
    {
      id: "amelie", level: "B1", title: "Le Fabuleux Destin d'Amélie Poulain", kind: { tr: "Film (2001)", en: "Film (2001)" },
      yt: "FBh0Bt5fmEo",
      netflix: "https://www.netflix.com/search?q=Am%C3%A9lie",
      why: { tr: "Paris, mizah, günlük konuşma ve deyimler. Sinemadaki en sevilen Fransız filmlerinden.", en: "Paris, humour, everyday speech and idioms. One of the best-loved French films." },
      words: [
        { fr: "C'est pas vrai !", tr: "Yok artık! / Olamaz!", en: "No way!", note: { tr: "Konuşmada « ne » düşer: « ce n'est pas » → « c'est pas ».", en: "Spoken French drops « ne »." } },
        { fr: "Tu as raison.", tr: "Haklısın.", en: "You're right." },
        { fr: "Ça me fait plaisir.", tr: "Çok sevindim / Bana zevk veriyor.", en: "That makes me happy." },
        { fr: "avoir la tête dans les nuages", tr: "hayal dünyasında olmak", en: "to have your head in the clouds" }
      ]
    },
    {
      id: "lupin", level: "B1", title: "Lupin", kind: { tr: "Netflix dizisi", en: "Netflix series" },
      yt: "gCmuYqeeNpc",
      netflix: "https://www.netflix.com/search?q=Lupin",
      why: { tr: "Sürükleyici, modern, kısa bölümler. Netflix'te Fransızca ses ve altyazıyı aynı anda açabilirsin.", en: "Gripping, modern, short episodes. On Netflix you can set French audio and French subtitles together." },
      words: [
        { fr: "Il faut qu'on parle.", tr: "Konuşmamız lazım.", en: "We need to talk.", note: { tr: "« il faut que » + subjonctif.", en: "« il faut que » + subjunctive." } },
        { fr: "Tu me fais confiance ?", tr: "Bana güveniyor musun?", en: "Do you trust me?" },
        { fr: "On n'a pas le choix.", tr: "Başka seçeneğimiz yok.", en: "We have no choice." },
        { fr: "un cambrioleur", tr: "hırsız", en: "a burglar" }
      ]
    },
    {
      id: "intouchables", level: "B2", title: "Intouchables", kind: { tr: "Film (2011)", en: "Film (2011)" },
      yt: "cXu2MhWYUuE",
      netflix: "https://www.netflix.com/search?q=Intouchables",
      why: { tr: "Gerçek konuşma hızı, argo ve duygu. Komik ve dokunaklı; B2 dinleme için çok iyi.", en: "Real speed, slang and emotion. Funny and moving; excellent B2 listening." },
      words: [
        { fr: "Ça marche !", tr: "Tamam! / Olur!", en: "Deal! / OK!" },
        { fr: "Qu'est-ce que tu racontes ?", tr: "Ne diyorsun sen?", en: "What are you on about?" },
        { fr: "C'est n'importe quoi !", tr: "Saçmalık!", en: "That's nonsense!" },
        { fr: "T'inquiète pas.", tr: "Merak etme.", en: "Don't worry." }
      ]
    },
    {
      id: "dix-pour-cent", level: "B2", title: "Dix pour cent", kind: { tr: "Dizi (Call My Agent)", en: "Series (Call My Agent)" },
      yt: "garltKyX40Y",
      netflix: "https://www.netflix.com/search?q=Dix%20pour%20cent",
      why: { tr: "İş hayatı Fransızcası, hızlı diyaloglar ve ünlü Fransız oyuncular. Telefon konuşmaları için süper.", en: "Workplace French, fast dialogue and famous French actors. Great for phone conversations." },
      words: [
        { fr: "Je m'en occupe.", tr: "Ben hallederim.", en: "I'll take care of it." },
        { fr: "Rappelle-moi.", tr: "Beni ara.", en: "Call me back." },
        { fr: "C'est un désastre !", tr: "Tam bir felaket!", en: "It's a disaster!" },
        { fr: "un agent", tr: "menajer, temsilci", en: "an agent" }
      ]
    }
  ],

  cafe: [
    { id: "boulangerie", icon: "🥐", name: { tr: "Fırın", en: "Bakery" }, words: [
      { fr: "Une baguette, s'il vous plaît.", tr: "Bir baget lütfen.", en: "A baguette, please." },
      { fr: "Je voudrais deux croissants.", tr: "İki kruvasan istiyorum.", en: "I would like two croissants.", note: { tr: "« Je voudrais » = « Je veux »'dan daha kibar.", en: "« Je voudrais » is more polite than « je veux »." } },
      { fr: "Ça fait combien ?", tr: "Ne kadar tuttu?", en: "How much is it?" },
      { fr: "Je peux payer par carte ?", tr: "Kartla ödeyebilir miyim?", en: "Can I pay by card?" },
      { fr: "C'est pour emporter.", tr: "Paket olsun / Götürüyorum.", en: "It's to take away." }
    ]},
    { id: "prefecture", icon: "🏛️", name: { tr: "Préfecture", en: "Préfecture" }, words: [
      { fr: "J'ai rendez-vous à dix heures.", tr: "Saat ondaya randevum var.", en: "I have an appointment at ten." },
      { fr: "Voici mes documents.", tr: "İşte belgelerim.", en: "Here are my documents." },
      { fr: "Je voudrais renouveler mon titre de séjour.", tr: "Oturum kartımı yenilemek istiyorum.", en: "I would like to renew my residence permit." },
      { fr: "Est-ce qu'il manque un document ?", tr: "Eksik bir belge var mı?", en: "Is a document missing?" },
      { fr: "Pouvez-vous répéter, s'il vous plaît ?", tr: "Tekrar edebilir misiniz lütfen?", en: "Could you repeat, please?" },
      { fr: "Où est-ce que je dois signer ?", tr: "Nereyi imzalamalıyım?", en: "Where do I have to sign?" }
    ]},
    { id: "medecin", icon: "🩺", name: { tr: "Doktor", en: "Doctor" }, words: [
      { fr: "J'ai mal à la tête.", tr: "Başım ağrıyor.", en: "I have a headache.", note: { tr: "« avoir mal à » + vücut bölümü.", en: "« avoir mal à » + body part." } },
      { fr: "Je ne me sens pas bien.", tr: "Kendimi iyi hissetmiyorum.", en: "I don't feel well." },
      { fr: "Ça fait deux jours.", tr: "İki gündür.", en: "For two days now." },
      { fr: "Je suis allergique à la pénicilline.", tr: "Penisiline alerjim var.", en: "I'm allergic to penicillin." },
      { fr: "Je voudrais prendre rendez-vous.", tr: "Randevu almak istiyorum.", en: "I would like to make an appointment." },
      { fr: "Est-ce que c'est grave ?", tr: "Ciddi mi?", en: "Is it serious?" }
    ]},
    { id: "restaurant", icon: "🍽️", name: { tr: "Restoran", en: "Restaurant" }, words: [
      { fr: "Une table pour deux, s'il vous plaît.", tr: "İki kişilik masa lütfen.", en: "A table for two, please." },
      { fr: "Qu'est-ce que vous me conseillez ?", tr: "Bana ne tavsiye edersiniz?", en: "What do you recommend?" },
      { fr: "Je suis végétarien.", tr: "Ben vejetaryenim.", en: "I'm vegetarian.", note: { tr: "Kadınsan: « végétarienne ».", en: "If you're a woman: « végétarienne »." } },
      { fr: "C'était délicieux !", tr: "Çok lezzetliydi!", en: "It was delicious!" },
      { fr: "L'addition, s'il vous plaît.", tr: "Hesap lütfen.", en: "The bill, please." }
    ]}
  ],

  books: [
    { level: "A1", file: "pdf/DELF-A1-esma-polyglot.pdf", color: "#7a1f2b" },
    { level: "A2", file: "pdf/DELF-A2-esma-polyglot.pdf", color: "#14213d" },
    { level: "B1", file: "pdf/DELF-B1-esma-polyglot.pdf", color: "#1f4d36" },
    { level: "B2", file: "pdf/DELF-B2-esma-polyglot.pdf", color: "#6b4a12" }
  ],

  keywords: [
    ["ETRE", { tr: "être mi avoir mı", en: "être or avoir" }],
    ["BON", { tr: "bon mu bien mi", en: "bon or bien" }],
    ["JOUR", { tr: "jour mu journée mi", en: "jour or journée" }],
    ["SON", { tr: "son harf okunur mu", en: "silent last letters" }],
    ["IFADE", { tr: "20 kurtarıcı ifade", en: "20 lifesaver phrases" }],
    ["CUMLE", { tr: "kurtarıcı cümleler", en: "lifesaver sentences" }],
    ["KONUS", { tr: "5 dakika planı", en: "5-minute plan" }],
    ["SURE", { tr: "kaç ayda konuşurum", en: "how long until I speak" }]
  ]
};

/*
 * Cinéma: full series that are free on YouTube as complete episodes.
 * list = YouTube playlist ID. The player shows the episode list, so viewers choose the episode.
 * official: true = the rights holder's own channel.
 * To add a series: copy a line, paste the playlist ID from youtube.com/playlist?list=XXXX
 */
window.SERIES = [
  // ---------- French ----------
  { id: "extra-fr", lang: "fr", level: "A1", genre: "sitcom", title: "Extr@ (Extra French)", list: "PLiSXvPiNzG5Lse4bbWiNKzt40bb4Q5qz_", eps: "13 × 25 dk",
    d: { tr: "Dil öğrenenler için çekilmiş komedi dizisi. Yavaş, net Fransızca ve altyazı. İlk dizin bu olsun.", en: "A sitcom made for learners. Slow, clear French with subtitles. Start here." } },
  { id: "peppa-fr", lang: "fr", level: "A1", genre: "anim", official: true, title: "Peppa Pig (français)", list: "PLwQp67ldSPkTESxdZWT0_v_n1j5zqVdAw", eps: "Sezon 1",
    d: { tr: "Kısa bölümler, çok basit günlük cümleler. Yeni başlayanlar için en kolay dinleme.", en: "Short episodes, very simple everyday sentences. The easiest listening for beginners." } },
  { id: "petit-nicolas", lang: "fr", level: "A2", genre: "anim", official: true, title: "Le Petit Nicolas", list: "PL5u_xLu4mddkxbqtgWqBiemWHJNoF8kvh", eps: "Sezon 1",
    d: { tr: "Okul, aile, arkadaşlar. Çocuk dili ama gerçek, doğal Fransızca.", en: "School, family, friends. Kids' language but real, natural French." } },
  { id: "miraculous", lang: "fr", level: "A2", genre: "anim", official: true, title: "Miraculous – Ladybug & Chat Noir", list: "PLxSkhyb5SYw_ERUetj6QsNpKABk5WMudO", eps: "Sezon 1 · tam bölümler",
    d: { tr: "Paris'te geçiyor. Gençlerin konuştuğu güncel Fransızca.", en: "Set in Paris. Up-to-date French as teenagers speak it." } },
  { id: "cites-or", lang: "fr", level: "A2", genre: "anim", official: true, title: "Les Mystérieuses Cités d'or", list: "PLRFUgwfPCwtk3LWq2TN7skWm1pimzlMyA", eps: "Sezon 1",
    d: { tr: "Klasik macera çizgi dizisi. Anlatım net ve yavaş.", en: "Classic adventure cartoon. Clear, slow narration." } },
  { id: "il-etait-vie", lang: "fr", level: "B1", genre: "anim", official: true, title: "Il était une fois… (Hello Maestro)", list: "PLIfEw7GtDnKVovRXf9G0ZOAiBUNA17aFW", eps: "Tüm seriler",
    d: { tr: "İnsan vücudu, tarih, uzay. Bilim kelimelerini eğlenerek öğren.", en: "The body, history, space. Learn science vocabulary while having fun." } },
  { id: "bref", lang: "fr", level: "B1", genre: "sitcom", official: true, title: "Bref.", list: "PLlFikkv2B2ffwYiFQJmcao3RKtw1DFMz5", eps: "Tüm bölümler · 2 dk",
    d: { tr: "2 dakikalık, çok hızlı anlatılan kült dizi. Günlük argo için mükemmel.", en: "Cult 2-minute episodes told very fast. Perfect for everyday slang." } },
  { id: "visiteur-1", lang: "fr", level: "B1", genre: "scifi", official: true, title: "Le Visiteur du Futur – Saison 2", list: "PLE9168E5332167ECF", eps: "Sezon 2",
    d: { tr: "Zaman yolculuğu komedisi. Kısa bölümler, gençlerin konuşma dili.", en: "Time-travel comedy. Short episodes, young people's spoken French." } },
  { id: "camera-cafe", lang: "fr", level: "B1", genre: "sitcom", official: true, title: "Caméra Café", list: "PL3TvTZFQm1075fLe4NZY96bpwlUrjMr1o", eps: "Sezon 1 · 3 dk",
    d: { tr: "Ofiste kahve makinesinin önünde geçen skeçler. İş hayatı Fransızcası.", en: "Office sketches at the coffee machine. Workplace French." } },
  { id: "camera-cafe-3", lang: "fr", level: "B1", genre: "sitcom", official: true, title: "Caméra Café – Saison 3", list: "PL3TvTZFQm1061RDpyb5glr0RvKO_FeRva", eps: "Sezon 3",
    d: { tr: "Caméra Café'nin devamı.", en: "More Caméra Café." } },
  { id: "gars-fille", lang: "fr", level: "B1", genre: "sitcom", official: true, title: "Un gars, une fille", list: "PL4Thr8YVtetPiYqZqXthiEsyWM8v4o0PQ", eps: "Sezon 1",
    d: { tr: "Bir çiftin günlük hayatı. Kısa, komik, tamamen doğal konuşma.", en: "A couple's daily life. Short, funny, completely natural speech." } },
  { id: "kaamelott", lang: "fr", level: "B2", genre: "sitcom", title: "Kaamelott – Livre I", list: "PLb0mW2mpv85uaap01kFDQeGx6Q2ZaWe4I", eps: "Livre I",
    d: { tr: "Kral Arthur parodisi. Fransızların en çok alıntı yaptığı dizi; B2+ için.", en: "King Arthur parody. The series French people quote the most; for B2+." } },
  { id: "kassos", lang: "fr", level: "B2", genre: "anim", official: true, title: "Les Kassos – Saison 5", list: "PLPkQoAsYuIp0WAxF7q4WlEAQSfr2QpWTC", eps: "Sezon 5 · yetişkin",
    d: { tr: "Yetişkinler için çizgi film, bol argo. Sadece ileri seviye.", en: "Adult cartoon, lots of slang. Advanced learners only." } },
  // ---------- Learning channels (French) ----------
  { id: "easyfr-a1", lang: "fr", level: "A1", genre: "learn", official: true, title: "Easy French – Beginners (A1)", list: "PLnazreCxpqRlvlt5Pf4qn4bUoua5nU2Im", eps: "Playlist",
    d: { tr: "Sokak röportajları, çift altyazılı (Fransızca + İngilizce).", en: "Street interviews with double subtitles (French + English)." } },
  { id: "easyfr-a2", lang: "fr", level: "A2", genre: "learn", official: true, title: "Easy French – A2/B1", list: "PLnazreCxpqRmpb4lGvzvCGXIXZkL3Nc27", eps: "Playlist",
    d: { tr: "Gerçek Fransızlarla sokakta konuşmalar.", en: "Real conversations with French people in the street." } },
  { id: "easyfr-b2", lang: "fr", level: "B2", genre: "learn", official: true, title: "Easy French – B2/C1", list: "PLnazreCxpqRncZ__JlexKjoZvIhpLwU3i", eps: "Playlist",
    d: { tr: "Doğal hızda konuşmalar, ileri seviye.", en: "Natural-speed conversations, advanced." } },
  { id: "innerfrench", lang: "fr", level: "B1", genre: "learn", official: true, title: "innerFrench Podcast", list: "PLycTNLUo2y2EAKEhVfxB9gYo6r0OTMgM0", eps: "Podcast",
    d: { tr: "Orta seviye için yavaş ve net anlatılan podcast.", en: "A slow, clear podcast for intermediate learners." } },
  { id: "fr-authentique", lang: "fr", level: "B1", genre: "learn", official: true, title: "Français Authentique", list: "PLFjbBR3UHcAKt9A8OIr3McNaHw3vmoMjE", eps: "Playlist",
    d: { tr: "Günlük ifadeler ve gerçek konuşma dili.", en: "Everyday expressions and real spoken French." } },
  // ---------- English ----------
  { id: "extra-en", lang: "en", level: "A1", genre: "sitcom", title: "Extr@ (Extra English)", list: "PLiSXvPiNzG5L-xuQETbubWE4Ejabr2l3X", eps: "30 bölüm",
    d: { tr: "Extra'nın İngilizce versiyonu, altyazılı.", en: "The English version of Extra, with subtitles." } },
  { id: "peppa-en", lang: "en", level: "A1", genre: "anim", official: true, title: "Peppa Pig (English)", list: "PLFEgnf4tmQe_YHkXH2p7X-dqnBzR0FIJn", eps: "Playlist",
    d: { tr: "Yeni başlayanlar için en basit İngilizce.", en: "The simplest English for beginners." } },
  { id: "bbc-6min", lang: "en", level: "B1", genre: "learn", official: true, title: "BBC – 6 Minute English", list: "PLcetZ6gSk96-FECmH9l7Vlx5VDigvgZpt", eps: "Playlist",
    d: { tr: "6 dakikada bir konu ve yeni kelimeler.", en: "One topic and new words in 6 minutes." } },
  { id: "easyen", lang: "en", level: "A2", genre: "learn", official: true, title: "Easy English – Street Interviews", list: "PLUiFeF9KuaPYJrmMK6RhEN-u1rHaYcoUE", eps: "Playlist",
    d: { tr: "Sokakta gerçek İngilizce konuşmalar.", en: "Real English conversations in the street." } }
];

/* Free, legal platforms with complete French films and series */
window.PLATFORMS = [
  { name: "TV5MONDEplus", url: "https://www.tv5mondeplus.com/", d: { tr: "Ücretsiz, Türkiye'den de açılır. Binlerce Fransızca film ve dizi, Fransızca altyazı ile.", en: "Free, works worldwide. Thousands of French films and series with French subtitles." } },
  { name: "ARTE", url: "https://www.arte.tv/fr/videos/cinema/", d: { tr: "Ücretsiz Avrupa sineması ve belgeseller.", en: "Free European cinema and documentaries." } },
  { name: "france.tv", url: "https://www.france.tv/films/", d: { tr: "Fransa devlet kanalı. Fransa'dan ücretsiz (yurt dışında VPN gerekebilir).", en: "French public TV. Free from France (may be geo-blocked abroad)." } },
  { name: "Netflix", url: "https://www.netflix.com/search?q=french", d: { tr: "Lupin, Dix pour cent, Emily in Paris… Ses ve altyazıyı Fransızca seç.", en: "Lupin, Call My Agent, Emily in Paris… Set audio and subtitles to French." } }
];

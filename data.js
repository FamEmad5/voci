/* Voci — story content. Original short stories written for this app. */
const STORIES = [
  {
    id: "caffe",
    title: "Il caffè del mattino",
    en: "Morning coffee",
    level: "A1",
    minutes: 1,
    theme: "Everyday life",
    img: "story-1.jpg",
    lines: [
      { it: "Ogni mattina mi sveglio alle sette.", en: "Every morning I wake up at seven.", ar: "كل صباح أستيقظ الساعة السابعة." },
      { it: "La prima cosa che faccio è mettere la moka sul fuoco.", en: "The first thing I do is put the moka pot on the stove.", ar: "أول حاجة بعملها إني أحطّ الموكا على النار." },
      { it: "Il caffè riempie la cucina di un buon profumo.", en: "The coffee fills the kitchen with a good smell.", ar: "القهوة تملأ المطبخ بريحة حلوة." },
      { it: "Apro la finestra e guardo il cielo.", en: "I open the window and look at the sky.", ar: "أفتح الشباك وأبصّ على السما." },
      { it: "Bevo il caffè piano, senza zucchero.", en: "I drink the coffee slowly, without sugar.", ar: "أشرب القهوة بالراحة، من غير سكر." },
      { it: "Mio fratello invece beve un cappuccino al bar.", en: "My brother, on the other hand, drinks a cappuccino at the bar.", ar: "أخويا بالعكس بيشرب كابتشينو في البار." },
      { it: "Alle otto prendo la borsa ed esco di casa.", en: "At eight I take my bag and leave the house.", ar: "الساعة تمانية باخد الشنطة وأخرج من البيت." },
      { it: "Il giorno può cominciare.", en: "The day can begin.", ar: "اليوم يقدر يبدأ." }
    ],
    words: [
      { it: "la moka", en: "the moka pot", ar: "الموكا" },
      { it: "il fuoco", en: "the stove / fire", ar: "النار" },
      { it: "il profumo", en: "the smell, aroma", ar: "الريحة" },
      { it: "piano", en: "slowly", ar: "بالراحة" },
      { it: "invece", en: "instead, on the other hand", ar: "بالعكس" }
    ]
  },
  {
    id: "roma",
    title: "Un giorno a Roma",
    en: "A day in Rome",
    level: "A2",
    minutes: 2,
    theme: "Travel",
    img: "story-2.jpg",
    lines: [
      { it: "Sono arrivato a Roma con il treno delle nove.", en: "I arrived in Rome on the nine o'clock train.", ar: "وصلت روما بقطار الساعة تسعة." },
      { it: "La stazione era piena di gente e di rumore.", en: "The station was full of people and noise.", ar: "المحطة كانت مليانة ناس وضجة." },
      { it: "Ho camminato fino al Colosseo senza mappa.", en: "I walked all the way to the Colosseum without a map.", ar: "مشيت لحدّ الكولوسيوم من غير خريطة." },
      { it: "Il sole era forte e le pietre erano calde.", en: "The sun was strong and the stones were warm.", ar: "الشمس كانت قوية والحجارة كانت سخنة." },
      { it: "Un signore mi ha chiesto da dove venivo.", en: "A gentleman asked me where I came from.", ar: "راجل سألني جاي منين." },
      { it: "Gli ho detto che venivo dall'Egitto e lui ha sorriso.", en: "I told him I came from Egypt and he smiled.", ar: "قلتله إني جاي من مصر وهو ابتسم." },
      { it: "Abbiamo bevuto un caffè insieme in un bar piccolo.", en: "We drank a coffee together in a small bar.", ar: "شربنا قهوة مع بعض في بار صغير." },
      { it: "Lui mi ha consigliato di vedere Trastevere la sera.", en: "He advised me to see Trastevere in the evening.", ar: "نصحني أشوف تراستيفيري بالليل." },
      { it: "È stata la parte migliore della giornata.", en: "It was the best part of the day.", ar: "كانت أحلى حاجة في اليوم." }
    ],
    words: [
      { it: "la mappa", en: "the map", ar: "الخريطة" },
      { it: "le pietre", en: "the stones", ar: "الحجارة" },
      { it: "consigliare", en: "to advise, to recommend", ar: "ينصح" },
      { it: "insieme", en: "together", ar: "مع بعض" },
      { it: "la giornata", en: "the day (as a whole)", ar: "اليوم" }
    ]
  },
  {
    id: "nonna",
    title: "La ricetta della nonna",
    en: "Grandmother's recipe",
    level: "A2",
    minutes: 2,
    theme: "Family & food",
    img: "story-3.jpg",
    lines: [
      { it: "Mia nonna faceva la pasta ogni domenica mattina.", en: "My grandmother made pasta every Sunday morning.", ar: "جدتي كانت بتعمل المكرونة كل يوم حد الصبح." },
      { it: "Metà della farina finiva sul tavolo e metà sui suoi vestiti.", en: "Half the flour ended up on the table and half on her clothes.", ar: "نص الدقيق كان يقع على الترابيزة ونص على هدومها." },
      { it: "Lei diceva sempre che la pasta vuole pazienza.", en: "She always said that pasta needs patience.", ar: "كانت دايمًا تقول إن المكرونة عايزة صبر." },
      { it: "Io guardavo le sue mani e provavo a copiare i movimenti.", en: "I watched her hands and tried to copy the movements.", ar: "كنت أبصّ على إيديها وأحاول أقلّد الحركة." },
      { it: "Il sugo cuoceva per tre ore a fuoco basso.", en: "The sauce cooked for three hours on low heat.", ar: "الصوص كان يستوي تلات ساعات على نار هادية." },
      { it: "La casa era piena del profumo del pomodoro e del basilico.", en: "The house was full of the smell of tomato and basil.", ar: "البيت كان مليان بريحة الطماطم والريحان." },
      { it: "A tavola c'erano sempre venti persone.", en: "There were always twenty people at the table.", ar: "على السفرة كان فيه دايمًا عشرين واحد." },
      { it: "Adesso provo a fare la stessa ricetta nella mia cucina.", en: "Now I try to make the same recipe in my own kitchen.", ar: "دلوقتي بحاول أعمل نفس الوصفة في مطبخي." },
      { it: "Non è mai buona come la sua, ma ci provo.", en: "It is never as good as hers, but I keep trying.", ar: "عمرها ما تطلع حلوة زي بتاعتها، بس بجرّب." }
    ],
    words: [
      { it: "la farina", en: "the flour", ar: "الدقيق" },
      { it: "la pazienza", en: "patience", ar: "الصبر" },
      { it: "il sugo", en: "the sauce", ar: "الصوص" },
      { it: "a fuoco basso", en: "on low heat", ar: "على نار هادية" },
      { it: "provare", en: "to try", ar: "يحاول / يجرّب" }
    ]
  },
  {
    id: "treno",
    title: "Il treno per Milano",
    en: "The train to Milan",
    level: "A1",
    minutes: 1,
    theme: "Travel",
    img: "story-4.jpg",
    lines: [
      { it: "Devo prendere il treno per Milano alle sei e mezza.", en: "I have to catch the train to Milan at half past six.", ar: "لازم ألحق قطار ميلانو الساعة ستة ونص." },
      { it: "Il binario è il numero quattro.", en: "The platform is number four.", ar: "الرصيف رقم أربعة." },
      { it: "Chiedo a un impiegato: «Scusi, questo treno va a Milano?»", en: "I ask an employee: \"Excuse me, does this train go to Milan?\"", ar: "سألت موظف: «لو سمحت، القطر ده رايح ميلانو؟»" },
      { it: "Lui risponde: «Sì, ma è in ritardo di dieci minuti.»", en: "He answers: \"Yes, but it is ten minutes late.\"", ar: "ردّ: «أيوه، بس متأخر عشر دقايق.»" },
      { it: "Aspetto sotto la pensilina con la valigia in mano.", en: "I wait under the shelter with my suitcase in my hand.", ar: "استنيت تحت المظلة والشنطة في إيدي." },
      { it: "Un ragazzo mi offre un pezzo di cioccolata.", en: "A boy offers me a piece of chocolate.", ar: "شاب عرض عليّا حتة شوكولاتة." },
      { it: "Quando il treno arriva, siamo già amici.", en: "When the train arrives, we are already friends.", ar: "لما القطر وصل، كنا بقينا أصحاب." },
      { it: "Milano è ancora lontana, ma il viaggio è cominciato bene.", en: "Milan is still far away, but the trip has started well.", ar: "ميلانو لسه بعيدة، بس الرحلة بدأت حلو." }
    ],
    words: [
      { it: "il binario", en: "the platform, track", ar: "الرصيف" },
      { it: "in ritardo", en: "late, delayed", ar: "متأخر" },
      { it: "la valigia", en: "the suitcase", ar: "الشنطة" },
      { it: "offrire", en: "to offer", ar: "يعرض" },
      { it: "il viaggio", en: "the trip, journey", ar: "الرحلة" }
    ]
  },
  {
    id: "mercato",
    title: "Al mercato di Palermo",
    en: "At the market in Palermo",
    level: "A2",
    minutes: 2,
    theme: "Food & people",
    img: "story-5.jpg",
    lines: [
      { it: "Il mercato di Palermo si sveglia prima del sole.", en: "The market in Palermo wakes up before the sun.", ar: "سوق باليرمو بيصحى قبل الشمس." },
      { it: "I venditori gridano i prezzi e ridono.", en: "The sellers shout the prices and laugh.", ar: "البيّاعة بيزعّقوا الأسعار ويضحكوا." },
      { it: "Ho comprato tre limoni per un euro.", en: "I bought three lemons for one euro.", ar: "اشتريت تلات ليمونات بيورو واحد." },
      { it: "Il pesce era fresco e brillava sul ghiaccio.", en: "The fish was fresh and shone on the ice.", ar: "السمك كان طازة وبيلمع على التلج." },
      { it: "Una signora mi ha offerto un pezzo di pane con l'olio.", en: "A lady offered me a piece of bread with oil.", ar: "ست عرضت عليّا حتة عيش بزيت." },
      { it: "Le ho chiesto come si cucina la pasta con le sarde.", en: "I asked her how to cook pasta with sardines.", ar: "سألتها إزاي تتعمل المكرونة بالسردين." },
      { it: "Mi ha spiegato la ricetta in dialetto, con le mani.", en: "She explained the recipe to me in dialect, with her hands.", ar: "شرحتلي الوصفة باللهجة، وبإيديها كمان." },
      { it: "Non ho capito tutte le parole, ma ho capito il gesto.", en: "I did not understand all the words, but I understood the gesture.", ar: "مفهمتش كل الكلام، بس فهمت الحركة." },
      { it: "Sono tornato a casa con la spesa e un sorriso.", en: "I went home with the shopping and a smile.", ar: "رجعت البيت ومعايا المشتريات وابتسامة." }
    ],
    words: [
      { it: "i venditori", en: "the sellers", ar: "البيّاعة" },
      { it: "gridare", en: "to shout", ar: "يزعّق" },
      { it: "fresco", en: "fresh", ar: "طازة" },
      { it: "il dialetto", en: "the dialect", ar: "اللهجة" },
      { it: "la spesa", en: "the shopping, groceries", ar: "المشتريات" }
    ]
  }
];

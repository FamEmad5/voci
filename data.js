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
  },
  {
    id: "gatta",
    title: "La gatta del terzo piano",
    en: "The cat on the third floor",
    level: "A2",
    minutes: 2,
    theme: "Neighbours",
    img: "story-6.jpg",
    lines: [
      { it: "Ogni pomeriggio una gatta arancione si siede sul balcone del terzo piano.", en: "Every afternoon an orange cat sits on the third-floor balcony.", ar: "كل بعد الضهر قطة برتقالي بتقعد على بلكونة الدور التالت." },
      { it: "Abitava lì da più tempo di me, e lo sapeva bene.", en: "She had lived there longer than me, and she knew it.", ar: "كانت عايشة هناك أطول مني، وكانت عارفة ده كويس." },
      { it: "Un giorno ho provato a salutarla e lei ha chiuso gli occhi, come per dire: «Va bene, ti accetto».", en: "One day I tried to say hello and she closed her eyes, as if to say: \"All right, I accept you.\"", ar: "يوم حاولت أسلم عليها، قفلت عينيها كأنها بتقول: «ماشي، قبلتك»." },
      { it: "La padrona si chiama Marta e la domenica prepara il caffè per tutto il palazzo.", en: "Her owner is called Marta and on Sundays she makes coffee for the whole building.", ar: "صاحبتها اسمها مارتا ويوم الحد بتعمل قهوة لكل العمارة." },
      { it: "Così ho conosciuto i vicini: un professore in pensione, due studentesse e un ragazzo che suona la chitarra.", en: "That is how I met the neighbours: a retired teacher, two students and a boy who plays guitar.", ar: "وكده عرفت الجيران: أستاذ متقاعد، طالبتين، وشاب بيعزف جيتار." },
      { it: "Adesso, quando torno a casa, guardo sempre in su.", en: "Now, when I come home, I always look up.", ar: "دلوقتي لما أرجع البيت ببصّ لفوق دايمًا." },
      { it: "Se la gatta è sul balcone, so che qualcuno è in casa.", en: "If the cat is on the balcony, I know someone is home.", ar: "لو القطة على البلكونة، أعرف إن فيه حد في البيت." },
      { it: "E se non c'è, forse è il momento di bussare alla porta.", en: "And if she is not there, maybe it is time to knock on the door.", ar: "ولو مش موجودة، يمكن يكون الوقت جه إني أخبط على الباب." }
    ],
    words: [
      { it: "la gatta", en: "the (female) cat", ar: "القطة" },
      { it: "il balcone", en: "the balcony", ar: "البلكونة" },
      { it: "la padrona", en: "the owner (f.)", ar: "صاحبة المكان" },
      { it: "in pensione", en: "retired", ar: "متقاعد" },
      { it: "bussare", en: "to knock", ar: "يخبط" }
    ]
  },
  {
    id: "farmacia",
    title: "In farmacia",
    en: "At the pharmacy",
    level: "A1",
    minutes: 1,
    theme: "Health",
    img: "story-7.jpg",
    lines: [
      { it: "Ieri mattina mi sono svegliato con mal di gola e la febbre.", en: "Yesterday morning I woke up with a sore throat and a fever.", ar: "امبارح الصبح صحيت بوجع في زوري وحرارة." },
      { it: "Sono andato in farmacia all'angolo.", en: "I went to the pharmacy on the corner.", ar: "رحت للصيدلية اللي على الناصية." },
      { it: "«Buongiorno, non mi sento bene», ho detto alla farmacista.", en: "\"Good morning, I don't feel well,\" I said to the pharmacist.", ar: "«صباح الخير، مش حاسس نفسي كويس»، قلت للصيدلانية." },
      { it: "Lei mi ha chiesto se avevo la tosse.", en: "She asked me if I had a cough.", ar: "سألتني لو عندي كحة." },
      { it: "Le ho risposto che tossivo molto la notte.", en: "I answered that I coughed a lot at night.", ar: "رديت عليها إني بكحّ كتير بالليل." },
      { it: "Mi ha dato uno sciroppo e delle pastiglie per la gola.", en: "She gave me a syrup and some throat lozenges.", ar: "أدتني شراب وأقراص للحلق." },
      { it: "«Se la febbre non passa in tre giorni, chiami il medico», ha aggiunto.", en: "\"If the fever doesn't go away in three days, call the doctor,\" she added.", ar: "«لو الحرارة مش نزلت في تلات أيام، كلّم الدكتور»، أضافت." },
      { it: "È costato undici euro e cinquanta.", en: "It cost eleven euros fifty.", ar: "كلّف حداشر يورو وخمسين." },
      { it: "Sono tornato a casa, ho bevuto un tè caldo e ho dormito tutto il pomeriggio.", en: "I went back home, drank a hot tea and slept all afternoon.", ar: "رجعت البيت، شربت شاي سخن ونمت طول بعد الضهر." }
    ],
    words: [
      { it: "il mal di gola", en: "a sore throat", ar: "وجع الزور" },
      { it: "la febbre", en: "the fever", ar: "الحرارة" },
      { it: "la tosse", en: "the cough", ar: "الكحة" },
      { it: "lo sciroppo", en: "the syrup", ar: "الشراب" },
      { it: "il medico", en: "the doctor", ar: "الدكتور" }
    ]
  },
  {
    id: "pizzeria",
    title: "Il primo giorno in pizzeria",
    en: "The first day at the pizzeria",
    level: "A2",
    minutes: 2,
    theme: "Work",
    img: "story-8.jpg",
    lines: [
      { it: "Il mio primo giorno in pizzeria è cominciato alle quattro del pomeriggio.", en: "My first day at the pizzeria started at four in the afternoon.", ar: "أول يوم ليا في البيتزا بدأ الساعة أربعة بعد الضهر." },
      { it: "Il padrone, Gino, mi ha messo un grembiule e mi ha detto: «Prima guarda, poi fai».", en: "The owner, Gino, put an apron on me and said: \"First watch, then do.\"", ar: "صاحب المكان، جينو، لبّسني مريلة وقاللي: «الأول بصّ، بعدين اعمل»." },
      { it: "Ho guardato per due ore come si stende la pasta.", en: "I watched for two hours how the dough is stretched.", ar: "بصّيت ساعتين إزاي بيفردوا العجين." },
      { it: "Le mie prime pizze erano troppo grandi e troppo cotte.", en: "My first pizzas were too big and too well done.", ar: "أول بيتزات ليا كانت كبيرة أوي ومستوية زيادة." },
      { it: "Gino rideva, ma non si è arrabbiato.", en: "Gino laughed, but he didn't get angry.", ar: "جينو ضحك، بس مااتعصبش." },
      { it: "Alle nove di sera ho preparato quaranta pizze da solo.", en: "At nine in the evening I made forty pizzas on my own.", ar: "الساعة تسعة بالليل عملت أربعين بيتزا لوحدي." },
      { it: "Avevo le mani piene di farina e le braccia stanche.", en: "My hands were full of flour and my arms were tired.", ar: "إيديا كانت مليانة دقيق ودراعاتي تعبانة." },
      { it: "Ma quando un cliente ha detto «Questa è buonissima», mi sono sentito fiero.", en: "But when a customer said \"This is really good,\" I felt proud.", ar: "بس لما زبون قال «دي حلوة أوي»، حسيت بفخر." },
      { it: "Adesso lavoro lì tre sere alla settimana e la domenica dormo fino a mezzogiorno.", en: "Now I work there three evenings a week and on Sundays I sleep until noon.", ar: "دلوقتي بشتغل هناك تلات ليالي في الأسبوع ويوم الحد بنام لحد الضهر." }
    ],
    words: [
      { it: "il grembiule", en: "the apron", ar: "المريلة" },
      { it: "stendere", en: "to stretch, to roll out", ar: "يفرد" },
      { it: "la farina", en: "the flour", ar: "الدقيق" },
      { it: "stanco", en: "tired", ar: "تعبان" },
      { it: "fiero", en: "proud", ar: "فخور" }
    ]
  },
  {
    id: "pioggia",
    title: "Bicicletta sotto la pioggia",
    en: "Bicycle in the rain",
    level: "A2",
    minutes: 2,
    theme: "City life",
    img: "story-9.jpg",
    lines: [
      { it: "Ieri sera sono uscita dal lavoro che pioveva.", en: "Yesterday evening I left work and it was raining.", ar: "امبارح بالليل خرجت من الشغل وكانت بتشتي." },
      { it: "Non avevo l'ombrello, solo una bicicletta vecchia e un cappotto rosso.", en: "I didn't have an umbrella, only an old bicycle and a red coat.", ar: "ماكانش معايا شمسية، بس عجلة قديمة وبالطو أحمر." },
      { it: "Ho deciso di pedalare lo stesso, perché l'autobus era pieno.", en: "I decided to cycle anyway, because the bus was full.", ar: "قررت أسوق العجلة برضو، لأن الأتوبيس كان مليان." },
      { it: "L'acqua mi entrava negli occhi e le luci della strada diventavano lunghe.", en: "The water got into my eyes and the street lights became long.", ar: "المية كانت بتدخل في عيني ونور الشارع بيطول." },
      { it: "A metà strada ho visto un bar aperto e mi sono fermata.", en: "Halfway there I saw an open café and I stopped.", ar: "في نص الطريق شفت كافيه مفتوح ووقفت." },
      { it: "Ho bevuto una cioccolata calda e ho aspettato dieci minuti.", en: "I drank a hot chocolate and waited ten minutes.", ar: "شربت شوكولاتة سخنة واستنيت عشر دقايق." },
      { it: "Quando la pioggia è diventata più leggera, sono ripartita.", en: "When the rain became lighter, I set off again.", ar: "لما المطر خفّ، رجعت أكمل." },
      { it: "A casa ero bagnata fradicia, ma ridevo da sola come una bambina.", en: "At home I was soaked through, but I was laughing to myself like a child.", ar: "في البيت كنت مبلولة لآخر حتة، بس كنت بضحك لوحدي زي طفلة." }
    ],
    words: [
      { it: "l'ombrello", en: "the umbrella", ar: "الشمسية" },
      { it: "pedalare", en: "to pedal, to cycle", ar: "يسوق عجلة" },
      { it: "lo stesso", en: "anyway, all the same", ar: "برضو" },
      { it: "fermarsi", en: "to stop", ar: "يقف" },
      { it: "bagnato fradicio", en: "soaked through", ar: "مبلول لآخره" }
    ]
  },
  {
    id: "lago",
    title: "Una domenica al lago",
    en: "A Sunday at the lake",
    level: "A1",
    minutes: 1,
    theme: "Free time",
    img: "story-10.jpg",
    lines: [
      { it: "La domenica andiamo al lago con la macchina di mio padre.", en: "On Sundays we go to the lake in my father's car.", ar: "يوم الحد بنروح البحيرة بعربية بابا." },
      { it: "Partiamo presto, alle sette, perché la strada è lunga.", en: "We leave early, at seven, because the road is long.", ar: "بنطلع بدري، الساعة سبعة، لأن الطريق طويل." },
      { it: "Portiamo pane, formaggio, pomodori e una bottiglia d'acqua.", en: "We bring bread, cheese, tomatoes and a bottle of water.", ar: "بناخد عيش وجبنة وطماطم وازازة مية." },
      { it: "Mio fratello piccolo vuole sempre guidare la barca.", en: "My little brother always wants to row the boat.", ar: "أخويا الصغير عايز دايمًا يسوق المركب." },
      { it: "L'acqua del lago è fredda, ma lui entra lo stesso.", en: "The lake water is cold, but he goes in anyway.", ar: "مية البحيرة باردة، بس هو بينزل برضو." },
      { it: "Dopo mangiato dormiamo sull'erba all'ombra di un albero.", en: "After eating we sleep on the grass in the shade of a tree.", ar: "بعد الأكل بننام على النجيلة في ضل شجرة." },
      { it: "Il pomeriggio passa lentamente, senza telefono e senza fretta.", en: "The afternoon passes slowly, without a phone and without hurry.", ar: "بعد الضهر بيعدي بالراحة، من غير تليفون ومن غير عجلة." },
      { it: "Verso le sei torniamo a casa, stanchi e contenti.", en: "Around six we go back home, tired and happy.", ar: "حوالين الستة بنرجع البيت، تعبانين ومبسوطين." }
    ],
    words: [
      { it: "il lago", en: "the lake", ar: "البحيرة" },
      { it: "la barca", en: "the boat", ar: "المركب" },
      { it: "l'ombra", en: "the shade", ar: "الضل" },
      { it: "lentamente", en: "slowly", ar: "بالراحة" },
      { it: "la fretta", en: "the hurry", ar: "العجلة" }
    ]
  }

];

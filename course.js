/* Voci — Corso A1. Original lessons written for this app, following the topic order of a
   standard A1 syllabus (CEFR). All explanations, examples and exercises are our own wording. */
const COURSE = [
  {
    id: "suoni", n: 1, title: "Suoni e lettere", en: "Sounds and letters",
    goal: "Read Italian aloud without guessing: vowels, c and g, gli, gn, double consonants and where the stress falls.",
    goalAr: "تقرأ إيطالي بصوت عالي من غير تخمين: الحروف المتحركة، وc وg، وgli وgn، والحروف المضاعفة، وفين يقع التشديد.",
    sections: [
      { h: "Le cinque vocali", body: "<p>Italian has five vowels and you pronounce every one of them, clearly and short: <b>a e i o u</b>. There are no silent vowels and no diphthong mush like in English. <i>a</i> is open as in “father”, <i>e</i> is between “bed” and “say”, <i>i</i> is “ee”, <i>o</i> is round as in “more”, <i>u</i> is “oo”.</p>", ar: "الحروف المتحركة الخمسة بتتنطق كلها وبوضوح. مفيش حرف ساكن بيتبلع زي الإنجليزي." },
      { h: "C e G: duro o dolce?", body: "<p>The letter <b>c</b> is hard /k/ before <b>a, o, u</b> and soft /tʃ/ (like “church”) before <b>e, i</b>. The letter <b>g</b> follows the same pattern: hard /g/ before a, o, u and soft /dʒ/ (like “jam”) before e, i.</p><p>To keep the hard sound before e or i you add an <b>h</b>: <i>chi</i> (kee), <i>spaghetti</i>. To keep the soft sound before a, o, u you add an <b>i</b>: <i>ciao</i>, <i>giorno</i>.</p>", table: { head: ["Scritto", "Suono", "Esempio"], rows: [["ca co cu", "k", "casa, cosa, cucina"], ["ce ci", "ch", "cena, cinema"], ["che chi", "k", "perché, chiave"], ["ga go gu", "g", "gatto, gonna, gusto"], ["ge gi", "j", "gente, giro"], ["ghe ghi", "g", "spaghetti, ghiaccio"]] }, ar: "لو عايز صوت c أو g قوي قبل e أو i، بتحط h. ولو عايزه ناعم قبل a/o/u، بتحط i." },
      { h: "Gli, gn, sc", body: "<p><b>gli</b> sounds like the “lli” in “million”: <i>famiglia</i>, <i>aglio</i>. <b>gn</b> sounds like the “ny” in “canyon”: <i>gnocchi</i>, <i>signore</i>. <b>sc</b> before e or i sounds like “sh”: <i>pesce</i>, <i>scienza</i>. Before a, o, u it is hard “sk”: <i>scala</i>.</p>", ar: "gli = زي «لي» مضعفة، gn = زي «ني»، وsc قبل e أو i = «ش»." },
      { h: "Le doppie contano", body: "<p>A double consonant is held longer, and it changes the meaning: <i>pala</i> (shovel) and <i>palla</i> (ball), <i>casa</i> (house) and <i>cassa</i> (cash desk), <i>nono</i> (ninth) and <i>nonno</i> (grandfather). Say the double one as if you are pushing through it.</p>", ar: "الحرف المضاعف بيتشدد وبيغيّر المعنى: casa بيت، cassa كاشير." },
      { h: "Dove cade l'accento", body: "<p>Most words are stressed on the second-to-last syllable: <i>ca-<b>me</b>-ra</i>, <i>a-<b>mi</b>-co</i>. When the stress falls on the last syllable the word carries an accent: <i>città</i>, <i>perché</i>, <i>caffè</i>, <i>università</i>. The <b>h</b> in <i>ho, hai, ha, hanno</i> is silent but keeps them apart from <i>o</i> (or), <i>ai</i> (to the), <i>a</i> (to), <i>anno</i> (year).</p>", ar: "أغلب الكلمات التشديد فيها على المقطع قبل الأخير. لو التشديد على الآخر، بنحط أكسنت." }
    ],
    examples: [
      { it: "Chi ha la chiave della cucina?", en: "Who has the key of the kitchen?", ar: "مين معاه مفتاح المطبخ؟" },
      { it: "Gino mangia gli gnocchi con la famiglia.", en: "Gino eats gnocchi with the family.", ar: "جينو بياكل النيوكي مع العيلة." },
      { it: "Il pesce è fresco, la scienza no.", en: "The fish is fresh, the science isn't.", ar: "السمك طازة، العلم لأ." },
      { it: "Ho un anno di corso a Perugia.", en: "I have a year of course in Perugia.", ar: "عندي سنة كورس في بيروجيا." },
      { it: "La città è grande e il caffè è buono.", en: "The city is big and the coffee is good.", ar: "المدينة كبيرة والقهوة حلوة." }
    ],
    quiz: [
      { q: "How do you pronounce the c in “cinema”?", opts: ["like k", "like ch in “church”", "like s"], a: 1, why: "c before i is soft: chee-neh-ma." },
      { q: "Which word starts with the hard k sound?", opts: ["cena", "chiave", "città"], a: 1, why: "ch keeps the hard k: key-ah-veh." },
      { q: "How many syllables are pronounced in “gnocchi”?", opts: ["two: gno-cci", "two: gno-chi", "three"], a: 1, why: "gn is one sound and ch is k: GNO-kee." },
      { q: "Which pair has a real difference in meaning?", opts: ["casa / cassa", "casa / kasa", "pala / palla"], a: 2, why: "Both pairs do: pala is a shovel, palla is a ball." },
      { q: "Where does the accent fall in “università”?", opts: ["on the first syllable", "on the last syllable", "on the third syllable"], a: 1, why: "The written accent always marks stress on the last syllable." },
      { q: "“Ho” and “o” sound the same. What does “ho” mean?", opts: ["or", "I have", "to"], a: 1, why: "The silent h separates ho (I have) from o (or)." }
    ]
  },
  {
    id: "saluti", n: 2, title: "Saluti e presentazioni", en: "Greetings and introductions",
    goal: "Greet people at the right time of day, introduce yourself, ask someone's name, origin and age, and choose between tu and Lei.",
    goalAr: "تسلّم في الوقت المناسب، تعرّف نفسك، وتسأل عن الاسم والبلد والعمر، وتفرّق بين tu وLei.",
    sections: [
      { h: "Saluti per ora", body: "<p><b>Buongiorno</b> until about five in the afternoon, <b>buonasera</b> after that, <b>buonanotte</b> only when you are going to bed or leaving late. <b>Ciao</b> is for friends, family and people your age; with a stranger, a shopkeeper or a professor use <b>buongiorno</b> and <b>arrivederci</b>.</p>", table: { head: ["Italiano", "English", "Quando"], rows: [["Buongiorno", "Good morning", "until ~17:00"], ["Buonasera", "Good evening", "after ~17:00"], ["Buonanotte", "Good night", "going to bed"], ["Arrivederci / Arrivederla", "Goodbye", "neutral / formal"], ["A domani / A presto", "See you tomorrow / soon", "friends"]] }, ar: "«Ciao» للصحاب والعيلة بس. مع الغريب أو في المحل بنقول buongiorno." },
      { h: "Presentarsi", body: "<p><b>Mi chiamo Foma.</b> — My name is Foma.<br><b>Sono Foma.</b> — I'm Foma.<br><b>Piacere.</b> — Nice to meet you.<br><b>Di dove sei?</b> — Where are you from? <b>Sono egiziano / Sono di Il Cairo.</b><br><b>Quanti anni hai?</b> — How old are you? <b>Ho ventotto anni.</b><br><b>Che lavoro fai?</b> — What do you do? <b>Faccio lo sviluppatore web.</b></p>", ar: "«Piacere» معناها تشرفنا. و«Di dove sei؟» يعني إنت منين." },
      { h: "Tu o Lei?", body: "<p>With friends, family, children and colleagues your age use <b>tu</b>. With strangers, older people, officials and in shops use <b>Lei</b>, which takes third-person verbs: <i>Come si chiama? Di dove è? Come sta?</i> If someone says <b>diamoci del tu</b>, you can switch.</p>", table: { head: ["Informale (tu)", "Formale (Lei)"], rows: [["Come ti chiami?", "Come si chiama?"], ["Di dove sei?", "Di dove è?"], ["Come stai?", "Come sta?"], ["Hai tempo?", "Ha tempo?"], ["Sei italiano?", "È italiano?"]] }, ar: "مع الناس الكبيرة أو الغريبة بنستخدم Lei، والفعل بيبقى للغائب: Come sta؟" },
      { h: "Nazionalità e lingue", body: "<p>Nationalities are adjectives and change with gender: <i>italiano / italiana</i>, <i>egiziano / egiziana</i>, <i>francese / francese</i>. To talk about languages: <b>Parlo arabo e un po' di italiano.</b> <b>Non parlo tedesco.</b></p>", ar: "الجنسيات بتتغير مع المذكر والمؤنث: italiano / italiana." }
    ],
    examples: [
      { it: "Buongiorno, mi chiamo Marta. Piacere.", en: "Good morning, my name is Marta. Nice to meet you.", ar: "صباح الخير، اسمي مارتا. تشرفنا." },
      { it: "Ciao, di dove sei? — Sono egiziano, di Il Cairo.", en: "Hi, where are you from? — I'm Egyptian, from Cairo.", ar: "أهلاً، إنت منين؟ — أنا مصري من القاهرة." },
      { it: "Scusi, come si chiama? — Mi chiamo Rossi, Luigi Rossi.", en: "Excuse me, what's your name? — My name is Rossi, Luigi Rossi.", ar: "لو سمحت، اسم حضرتك؟ — روسي، لويجي روسي." },
      { it: "Quanti anni hai? — Ho ventotto anni.", en: "How old are you? — I'm twenty-eight.", ar: "عندك كام سنة؟ — عندي تمانية وعشرين سنة." },
      { it: "Parlo arabo, inglese e un po' di italiano.", en: "I speak Arabic, English and a little Italian.", ar: "بتكلم عربي وإنجليزي وشوية إيطالي." }
    ],
    quiz: [
      { q: "It is 8 pm and you enter a shop. What do you say?", opts: ["Buongiorno", "Buonasera", "Buonanotte"], a: 1, why: "After about five in the afternoon, buonasera." },
      { q: "You are talking to a professor. Which question is correct?", opts: ["Come ti chiami?", "Come si chiama?", "Come stai?"], a: 1, why: "Formal Lei takes the third person: Come si chiama?" },
      { q: "How do you say “I am Egyptian” (male speaker)?", opts: ["Sono egiziana", "Sono egiziano", "Ho egiziano"], a: 1, why: "A male speaker uses the -o form: egiziano." },
      { q: "Complete: “___ ventotto anni.”", opts: ["Sono", "Ho", "Faccio"], a: 1, why: "Age uses avere: ho ventotto anni." },
      { q: "Which greeting is only for people you know well?", opts: ["Arrivederci", "Ciao", "Buongiorno"], a: 1, why: "Ciao is informal; with strangers use buongiorno or arrivederci." },
      { q: "Someone says “Piacere”. What are they doing?", opts: ["Saying goodbye", "Saying nice to meet you", "Asking your age"], a: 1, why: "Piacere is what you say when you meet someone." }
    ]
  },
  {
    id: "essere-avere", n: 3, title: "Essere e avere", en: "To be and to have",
    goal: "Use the two most important verbs, make negative sentences, and ask simple yes/no questions.",
    goalAr: "تستخدم أهم فعلين، وتنفي الجملة، وتسأل أسئلة بإجابة آه أو لأ.",
    sections: [
      { h: "Essere — to be", body: "<p><b>io sono, tu sei, lui/lei è, noi siamo, voi siete, loro sono</b>. Use it for identity, origin, nationality, profession, character and place: <i>Sono italiano. Sei a casa? È un insegnante.</i></p>", table: { head: ["Persona", "Essere", "Avere"], rows: [["io", "sono", "ho"], ["tu", "sei", "hai"], ["lui / lei", "è", "ha"], ["noi", "siamo", "abbiamo"], ["voi", "siete", "avete"], ["loro", "sono", "hanno"]] }, ar: "essere للهوية والبلد والشغل. avoir للملكية والعمر والجوع." },
      { h: "Avere — to have", body: "<p><b>io ho, tu hai, lui/lei ha, noi abbiamo, voi avete, loro hanno</b>. Italian uses <i>avere</i> for things English does with “to be”: <b>ho fame</b> (I'm hungry), <b>ho sete</b> (thirsty), <b>ho freddo / caldo</b> (cold / hot), <b>ho sonno</b> (sleepy), <b>ho paura</b> (afraid), <b>ho ventotto anni</b> (I'm 28).</p>", ar: "الجوع والعطش والبرد والسنة كلها بـ avere: ho fame، ho freddo، ho sonno." },
      { h: "Negazione e domande", body: "<p>Put <b>non</b> before the verb: <i>Non sono italiano. Non ho tempo.</i> For a yes/no question you only change the melody of your voice and add a question mark: <i>Sei italiano? Hai tempo?</i> You can also add <b>vero?</b> at the end: <i>Sei italiano, vero?</i></p>", ar: "النفي بـ non قبل الفعل. السؤال نعم/لا بيكفي فيه نغمة السؤال وعلامة استفهام." }
    ],
    examples: [
      { it: "Sono egiziano, ma abito in Italia.", en: "I'm Egyptian, but I live in Italy.", ar: "أنا مصري، بس ساكن في إيطاليا." },
      { it: "Lei è una studentessa e ha vent'anni.", en: "She is a student and she is twenty.", ar: "هي طالبة وعندها عشرين سنة." },
      { it: "Non abbiamo tempo, abbiamo fretta.", en: "We don't have time, we're in a hurry.", ar: "معندناش وقت، إحنا مستعجلين." },
      { it: "Avete fame? — Sì, abbiamo molta fame.", en: "Are you hungry? — Yes, we're very hungry.", ar: "إنتو جعانين؟ — أيوه، إحنا جعانين أوي." },
      { it: "Loro sono a casa, ma non hanno sonno.", en: "They are at home, but they are not sleepy.", ar: "هم في البيت، بس مش نعسانين." }
    ],
    quiz: [
      { q: "Complete: “Noi ___ italiani.”", opts: ["siamo", "sono", "siete"], a: 0, why: "noi goes with siamo." },
      { q: "Complete: “Loro ___ due figli.”", opts: ["ha", "hanno", "avete"], a: 1, why: "loro goes with hanno." },
      { q: "How do you say “I'm hungry”?", opts: ["Sono fame", "Ho fame", "Sono affamato di fame"], a: 1, why: "Italian uses avere: ho fame." },
      { q: "Which sentence is negative?", opts: ["Sei a casa?", "Non sei a casa.", "Sei a casa, vero?"], a: 1, why: "Non before the verb makes it negative." },
      { q: "Complete: “Tu ___ un amico simpatico.”", opts: ["sei", "è", "siamo"], a: 0, why: "tu goes with sei." },
      { q: "“Ho freddo” means…", opts: ["I'm cold", "I have a cold", "I am freezing cold water"], a: 0, why: "Ho freddo is the normal way to say I'm cold." }
    ]
  },
  {
    id: "nomi-articoli", n: 4, title: "Nomi e articoli", en: "Nouns and articles",
    goal: "Know whether a noun is masculine or feminine, make it plural, and choose the right article.",
    goalAr: "تعرف الاسم مذكر ولا مؤنث، تجمعه، وتختار الأداة الصح.",
    sections: [
      { h: "Maschile o femminile?", body: "<p>Most nouns ending in <b>-o</b> are masculine: <i>libro, tavolo, ragazzo</i>. Most nouns ending in <b>-a</b> are feminine: <i>casa, penna, ragazza</i>. Nouns in <b>-e</b> can be either: <i>il pane</i> (m), <i>la notte</i> (f). Learn the article together with the noun; the article tells you the gender.</p>", ar: "اللي بيخلص بـ o مذكر غالبًا، واللي بـ a مؤنث. اللي بـ e ممكن أي حاجة، فاحفظ الاسم مع الأداة." },
      { h: "Il plurale", body: "<p>Masculine <b>-o</b> becomes <b>-i</b>: <i>libro → libri</i>. Feminine <b>-a</b> becomes <b>-e</b>: <i>casa → case</i>. Nouns in <b>-e</b> become <b>-i</b> for both genders: <i>pane → pani</i>, <i>notte → notti</i>. Words ending in an accented vowel or a consonant do not change: <i>città, caffè, bar, film</i>.</p>", table: { head: ["Singolare", "Plurale", "Tipo"], rows: [["libro", "libri", "m. -o → -i"], ["casa", "case", "f. -a → -e"], ["pane", "pani", "m. -e → -i"], ["notte", "notti", "f. -e → -i"], ["città", "città", "invariabile"], ["film", "film", "invariabile"]] }, ar: "الجمع: o→i، a→e، e→i. الكلمات المنتهية بأكسنت أو ساكن ما بتتغيرش." },
      { h: "Gli articoli determinativi", body: "<p>“The” has seven forms. Choose by gender, number and the first sound of the next word.</p>", table: { head: ["", "Singolare", "Plurale"], rows: [["m. consonante", "il libro", "i libri"], ["m. s+cons., z, gn, ps, y", "lo studente", "gli studenti"], ["m. vocale", "l'amico", "gli amici"], ["f. consonante", "la casa", "le case"], ["f. vocale", "l'amica", "le amiche"]] }, ar: "il / lo / l’ / la / i / gli / le. lo قبل s+ساكن وz وgn." },
      { h: "Gli articoli indeterminativi", body: "<p>“A / an”: <b>un</b> libro, <b>uno</b> studente, <b>una</b> casa, <b>un'</b>amica. Use <i>uno</i> before s+consonant, z, gn, ps, x, y; use <i>un'</i> with an apostrophe only for feminine words starting with a vowel.</p>", ar: "un / uno / una / un’. الفاصلة العليا للمؤنث اللي بيبدأ بحرف متحرك بس." },
      { h: "Attenzione a questi", body: "<p>Some masculine nouns end in <b>-a</b>: <i>il problema, il sistema, il programma, il cinema, il tema</i>. Some feminine nouns are irregular: <i>la mano</i> (f) but <i>le mani</i>; <i>l'uovo</i> (m) but <i>le uova</i> (f). <i>Il padre / la madre</i>, <i>il fratello / la sorella</i>.</p>", ar: "فيه مذكرات بتخلص بـ a: problema, cinema, programma. خد بالك." }
    ],
    examples: [
      { it: "Il libro è sul tavolo, la penna è nella borsa.", en: "The book is on the table, the pen is in the bag.", ar: "الكتاب على الترابيزة، والقلم في الشنطة." },
      { it: "Gli studenti hanno un problema con il programma.", en: "The students have a problem with the program.", ar: "الطلبة عندهم مشكلة مع البرنامج." },
      { it: "Le amiche di mia sorella sono simpatiche.", en: "My sister's friends are nice.", ar: "صحاب أختي لطفاء." },
      { it: "Ho comprato un caffè e un cornetto.", en: "I bought a coffee and a croissant.", ar: "اشتريت قهوة وكرواسان." },
      { it: "L'amica di Luca è una dottoressa.", en: "Luca's friend is a doctor.", ar: "صاحبة لوكا دكتورة." }
    ],
    quiz: [
      { q: "Which article goes with “studente”?", opts: ["il", "lo", "l'"], a: 1, why: "s + consonant takes lo: lo studente." },
      { q: "What is the plural of “casa”?", opts: ["casi", "case", "casa"], a: 1, why: "Feminine -a becomes -e: case." },
      { q: "What is the plural of “il problema”?", opts: ["i problemi", "le probleme", "i problema"], a: 0, why: "Masculine -a nouns in -ma take -i: i problemi." },
      { q: "Which is correct?", opts: ["un amica", "un'amica", "una amica"], a: 1, why: "Feminine + vowel takes un' with an apostrophe." },
      { q: "Complete: “___ notte è lunga.”", opts: ["Il", "La", "Lo"], a: 1, why: "Notte is feminine: la notte." },
      { q: "Which noun does NOT change in the plural?", opts: ["libro", "città", "casa"], a: 1, why: "Words ending in an accented vowel stay the same: città." }
    ]
  },
  {
    id: "aggettivi", n: 5, title: "Aggettivi", en: "Adjectives",
    goal: "Make adjectives agree with the noun, put them in the right place, and use questo and quello.",
    goalAr: "تطابق الصفة مع الاسم، وتحطها في مكانها الصح، وتستخدم questo وquello.",
    sections: [
      { h: "Quattro forme", body: "<p>Adjectives in <b>-o</b> have four forms: <i>alto, alta, alti, alte</i>. Adjectives in <b>-e</b> have two: <i>grande, grandi</i>. The adjective copies the gender and number of the noun.</p>", table: { head: ["", "m. sing.", "f. sing.", "m. pl.", "f. pl."], rows: [["alto", "alto", "alta", "alti", "alte"], ["grande", "grande", "grande", "grandi", "grandi"], ["italiano", "italiano", "italiana", "italiani", "italiane"]] }, ar: "الصفة بتاخد نفس جنس وعدد الاسم: casa alta، libri alti." },
      { h: "Prima o dopo il nome?", body: "<p>Usually the adjective comes <b>after</b> the noun: <i>una casa grande</i>, <i>un libro interessante</i>. Short, common adjectives can come before: <i>bello, buono, piccolo, grande</i>. Both are correct; after the noun is always safe.</p>", ar: "الصفة عادة بعد الاسم. وآمن إنك تحطها بعد الاسم دايمًا." },
      { h: "Bello e buono", body: "<p>Before a noun, <b>bello</b> behaves like an article: <i>bel libro, bello studente, bell'amico, bella casa, bei libri, begli amici, belle case</i>. <b>Buono</b> behaves like un/una: <i>buon caffè, buono studente, buon'amica, buona pizza</i>.</p>", ar: "bello قبل الاسم بتتصرف زي الأداة: bel، bello، bell’، bella." },
      { h: "Questo e quello", body: "<p><b>Questo</b> (this) follows the article pattern: <i>questo libro, questo studente, quest'amico, questa casa, questi libri, questi studenti, queste case</i>. <b>Quello</b> (that) also copies the article: <i>quel libro, quello studente, quell'amico, quella casa, quei libri, quegli amici, quelle case</i>.</p>", ar: "questo = ده، quello = دا. الاتنين بياخدوا شكل الأداة." }
    ],
    examples: [
      { it: "Ho una macchina piccola e vecchia.", en: "I have a small, old car.", ar: "عندي عربية صغيرة وقديمة." },
      { it: "Questi esercizi sono difficili, ma interessanti.", en: "These exercises are difficult but interesting.", ar: "التمارين دي صعبة بس مشوقة." },
      { it: "Quell'uomo è un buon insegnante.", en: "That man is a good teacher.", ar: "الراجل دا مدرس شاطر." },
      { it: "Le case di questo quartiere sono belle.", en: "The houses in this neighbourhood are beautiful.", ar: "بيوت الحي دا حلوة." },
      { it: "Prendo un caffè buono e una pizza grande.", en: "I'll have a good coffee and a big pizza.", ar: "هاخد قهوة حلوة وبيتزا كبيرة." }
    ],
    quiz: [
      { q: "Complete: “una casa ___”", opts: ["alto", "alta", "alti"], a: 1, why: "Casa is feminine singular: alta." },
      { q: "Complete: “due ragazze ___”", opts: ["italiano", "italiana", "italiane"], a: 2, why: "Feminine plural: italiane." },
      { q: "Which adjective has only two forms?", opts: ["alto", "grande", "piccolo"], a: 1, why: "Adjectives in -e have two: grande / grandi." },
      { q: "Which is correct?", opts: ["un bello libro", "un bel libro", "un bei libro"], a: 1, why: "Before a masculine singular noun with a consonant: bel libro." },
      { q: "Complete: “___ studente è simpatico.”", opts: ["Questo", "Quest'", "Questa"], a: 0, why: "Questo before s+consonant: questo studente." },
      { q: "Where does the adjective usually go?", opts: ["before the noun", "after the noun", "at the end of the sentence"], a: 1, why: "After the noun is the normal and always-safe position." }
    ]
  },
  {
    id: "numeri-ora", n: 6, title: "Numeri, età, ora e date", en: "Numbers, age, time and dates",
    goal: "Count to a hundred, say your age, tell the time, and give a date.",
    goalAr: "تعد لحد مية، تقول سنك، تقول الساعة، وتقول التاريخ.",
    sections: [
      { h: "Da 0 a 100", body: "<p>0 zero, 1 uno, 2 due, 3 tre, 4 quattro, 5 cinque, 6 sei, 7 sette, 8 otto, 9 nove, 10 dieci, 11 undici, 12 dodici, 13 tredici, 14 quattordici, 15 quindici, 16 sedici, 17 diciassette, 18 diciotto, 19 diciannove, 20 venti. From 21 you join the words: <b>ventuno, ventidue, ventotto, trentatré</b>. Tens: 30 trenta, 40 quaranta, 50 cinquanta, 60 sessanta, 70 settanta, 80 ottanta, 90 novanta, 100 cento.</p><p>Note the drop of the final vowel before uno and otto: <i>venti + uno = ventuno</i>, <i>trenta + otto = trentotto</i>.</p>", ar: "21 = ventuno (بنشيل الحرف الأخير قبل uno وotto)، و33 = trentatré." },
      { h: "L'età", body: "<p>Age uses <b>avere</b>: <i>Ho ventotto anni. Quanti anni hai? — Ne ho ventotto.</i> Never “sono ventotto anni”.</p>", ar: "العمر بـ avere: ho 28 anni." },
      { h: "Che ora è?", body: "<p><b>Che ora è? / Che ore sono?</b> — <i>È l'una.</i> (1:00) <i>Sono le due.</i> <i>Sono le tre e un quarto.</i> <i>Sono le quattro e mezza.</i> <i>Sono le cinque meno un quarto.</i> (4:45) <i>Sono le sei e dieci.</i> <i>È mezzogiorno</i> (12:00), <i>è mezzanotte</i> (00:00). For a timetable: <b>A che ora?</b> — <b>Alle otto.</b></p>", ar: "الساعة واحدة = È l'una، والباقي Sono le...، والنص = e mezza، والربع = e un quarto." },
      { h: "Giorni, mesi, date", body: "<p>Days: lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica. Months: gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre, dicembre. Dates use the article: <b>il primo maggio</b>, <b>il due giugno</b>, <b>il venticinque dicembre</b>. Only the first of the month is <i>primo</i>; the others are plain numbers. Days and months are not capitalised.</p>", ar: "التاريخ: il primo maggio، وبعد كده أرقام عادية il due giugno. الشهور بحروف صغيرة." }
    ],
    examples: [
      { it: "Ho ventotto anni e mia sorella ne ha ventitré.", en: "I'm twenty-eight and my sister is twenty-three.", ar: "عندي تمانية وعشرين، وأختي عندها تلاتة وعشرين." },
      { it: "Il treno parte alle sette e mezza.", en: "The train leaves at half past seven.", ar: "القطر بيقوم الساعة سبعة ونص." },
      { it: "Che ore sono? — Sono le quattro meno un quarto.", en: "What time is it? — It's a quarter to four.", ar: "الساعة كام؟ — تلاتة إلا ربع." },
      { it: "Il mio compleanno è il quattro febbraio.", en: "My birthday is on the fourth of February.", ar: "عيد ميلادي أربعة فبراير." },
      { it: "Costa trentadue euro e cinquanta.", en: "It costs thirty-two euros fifty.", ar: "بيكلف اتنين وتلاتين يورو وخمسين." }
    ],
    quiz: [
      { q: "What is 21 in Italian?", opts: ["ventiuno", "ventuno", "venti e uno"], a: 1, why: "The final -i drops before uno: ventuno." },
      { q: "Complete: “___ ventotto anni.”", opts: ["Sono", "Ho", "Sto"], a: 1, why: "Age uses avere: ho ventotto anni." },
      { q: "It is 4:45. What do you say?", opts: ["Sono le quattro e quarantacinque", "Sono le cinque meno un quarto", "È l'una e tre quarti"], a: 1, why: "Italians count back to the next hour: cinque meno un quarto." },
      { q: "How do you say “the first of May”?", opts: ["il uno maggio", "il primo maggio", "il primo maggio giorno"], a: 1, why: "Only the first of the month uses primo." },
      { q: "Which is 38?", opts: ["trentotto", "trentaotto", "trenta e otto"], a: 0, why: "Trenta + otto drops the final vowel: trentotto." },
      { q: "How do you ask “at what time?”", opts: ["Che ora è?", "A che ora?", "Quante ore?"], a: 1, why: "A che ora? asks for the time of an event; the answer is alle otto." }
    ]
  },
  {
    id: "presente", n: 7, title: "Il presente: -are, -ere, -ire", en: "The present tense",
    goal: "Conjugate the three regular groups in the present tense and talk about what you do every day.",
    goalAr: "تصرف المجموعات التلاتة المنتظمة في المضارع، وتتكلم عن اللي بتعمله كل يوم.",
    sections: [
      { h: "Tre gruppi", body: "<p>Italian verbs end in <b>-are</b>, <b>-ere</b> or <b>-ire</b>. You remove that ending and add the person ending. The ending already tells you who does the action, so the subject pronoun is usually left out.</p>", table: { head: ["Persona", "parlare", "credere", "dormire"], rows: [["io", "parlo", "credo", "dormo"], ["tu", "parli", "credi", "dormi"], ["lui / lei", "parla", "crede", "dorme"], ["noi", "parliamo", "crediamo", "dormiamo"], ["voi", "parlate", "credete", "dormite"], ["loro", "parlano", "credono", "dormono"]] }, ar: "بنشيل النهاية (are/ere/ire) وبنحط نهاية الشخص. الضمير غالبًا مش محتاج." },
      { h: "I verbi in -isc-", body: "<p>A large group of <b>-ire</b> verbs adds <b>-isc-</b> in three persons: <i>capire → capisco, capisci, capisce, capiamo, capite, capiscono</i>. The same happens with <i>finire, preferire, pulire, spedire, costruire</i>. Others, like <i>dormire, partire, sentire, aprire</i>, do not.</p>", table: { head: ["Persona", "capire", "dormire"], rows: [["io", "capisco", "dormo"], ["tu", "capisci", "dormi"], ["lui / lei", "capisce", "dorme"], ["noi", "capiamo", "dormiamo"], ["voi", "capite", "dormite"], ["loro", "capiscono", "dormono"]] }, ar: "فيه أفعال ire بتزود isc في io/tu/lui/loro: capisco، capisci، capisce، capiscono." },
      { h: "A cosa serve", body: "<p>The present tense covers three English tenses: <i>Parlo italiano</i> = I speak / I am speaking / I do speak. It also expresses the near future: <i>Domani parto per Roma.</i> Time expressions help: <b>ogni giorno, spesso, sempre, di solito, adesso, oggi, stasera, domani</b>.</p>", ar: "المضارع الإيطالي بيغطي الحاضر والمستقبل القريب: domani parto." }
    ],
    examples: [
      { it: "Ogni mattina parlo con mia madre al telefono.", en: "Every morning I speak to my mother on the phone.", ar: "كل صباح بتكلم أمي في التليفون." },
      { it: "Non capisco questa parola, ma capisco la frase.", en: "I don't understand this word, but I understand the sentence.", ar: "مش فاهم الكلمة دي، بس فاهم الجملة." },
      { it: "Dove abitate? — Abitiamo in centro.", en: "Where do you live? — We live in the centre.", ar: "إنتو ساكنين فين؟ — إحنا ساكنين في الوسط." },
      { it: "Loro credono che il treno arrivi alle nove.", en: "They think the train arrives at nine.", ar: "هم فاكرين إن القطر بيوصل تسعة." },
      { it: "Stasera ceno con un amico egiziano.", en: "Tonight I'm having dinner with an Egyptian friend.", ar: "الليلة بتعشى مع صاحب مصري." }
    ],
    quiz: [
      { q: "Complete: “Noi ___ italiano a scuola.” (parlare)", opts: ["parlo", "parliamo", "parlano"], a: 1, why: "noi takes -iamo: parliamo." },
      { q: "Complete: “Loro ___ a Roma.” (abitare)", opts: ["abita", "abitate", "abitano"], a: 2, why: "loro takes -ano: abitano." },
      { q: "Which verb takes -isc-?", opts: ["dormire", "capire", "partire"], a: 1, why: "capire adds -isc-: capisco, capisci, capisce." },
      { q: "Complete: “Io ___ due lingue.” (capire)", opts: ["capo", "capisco", "capio"], a: 1, why: "First person of capire is capisco." },
      { q: "Complete: “Tu ___ sempre la verità.” (credere)", opts: ["credi", "crede", "credono"], a: 0, why: "tu takes -i: credi." },
      { q: "“Domani parto” means…", opts: ["Tomorrow I leave", "Yesterday I left", "I am leaving now"], a: 0, why: "The present can express the near future." }
    ]
  },
  {
    id: "irregolari", n: 8, title: "Verbi irregolari e modali", en: "Irregular and modal verbs",
    goal: "Handle the irregular verbs that appear in every conversation, and use potere, volere and dovere before another verb.",
    goalAr: "تتعامل مع الأفعال الشاذة اللي بتتكرر كل يوم، وتستخدم potere وvolere وdovere قبل فعل تاني.",
    sections: [
      { h: "I più frequenti", body: "<p>These five cover a huge part of daily speech. Learn them as a block.</p>", table: { head: ["", "andare", "fare", "stare", "venire", "uscire"], rows: [["io", "vado", "faccio", "sto", "vengo", "esco"], ["tu", "vai", "fai", "stai", "vieni", "esci"], ["lui / lei", "va", "fa", "sta", "viene", "esce"], ["noi", "andiamo", "facciamo", "stiamo", "veniamo", "usciamo"], ["voi", "andate", "fate", "state", "venite", "uscite"], ["loro", "vanno", "fanno", "stanno", "vengono", "escono"]] }, ar: "andare, fare, stare, venire, uscire: احفظهم كمجموعة واحدة." },
      { h: "Altri utili", body: "<p><b>dare</b>: do, dai, dà, diamo, date, danno. <b>sapere</b>: so, sai, sa, sappiamo, sapete, sanno. <b>bere</b>: bevo, bevi, beve, beviamo, bevete, bevono. <b>dire</b>: dico, dici, dice, diciamo, dite, dicono. <b>rimanere</b>: rimango, rimani, rimane, rimaniamo, rimanete, rimangono.</p>", ar: "dare, sapere, bere, dire كمان شاذة." },
      { h: "I modali", body: "<p><b>potere</b> (can), <b>volere</b> (want), <b>dovere</b> (must) are followed by an infinitive: <i>Posso entrare? Voglio un caffè. Devo studiare.</i></p>", table: { head: ["", "potere", "volere", "dovere"], rows: [["io", "posso", "voglio", "devo"], ["tu", "puoi", "vuoi", "devi"], ["lui / lei", "può", "vuole", "deve"], ["noi", "possiamo", "vogliamo", "dobbiamo"], ["voi", "potete", "volete", "dovete"], ["loro", "possono", "vogliono", "devono"]] }, ar: "بعد المودال بنحط الفعل في المصدر: posso entrare، devo studiare." },
      { h: "Stare per fare", body: "<p><b>stare + per + infinito</b> means “to be about to”: <i>Sto per uscire.</i> (I'm about to go out.) <b>Stare</b> is also the verb for how you are: <i>Come stai? — Sto bene, grazie.</i></p>", ar: "stare per + مصدر = على وشك. وCome stai = إزيك." }
    ],
    examples: [
      { it: "Vado al lavoro in metro, ma oggi faccio tardi.", en: "I go to work by metro, but today I'm running late.", ar: "بروح الشغل بالمترو، بس النهاردة هتأخر." },
      { it: "Puoi parlare più lentamente, per favore?", en: "Can you speak more slowly, please?", ar: "ممكن تتكلم أهدى، لو سمحت؟" },
      { it: "Voglio imparare l'italiano e devo studiare ogni giorno.", en: "I want to learn Italian and I have to study every day.", ar: "عايز أتعلم إيطالي ولازم أدرس كل يوم." },
      { it: "Loro vengono a cena e portano un dolce.", en: "They're coming to dinner and they're bringing a dessert.", ar: "هم جايين يتعشوا ومعاهم حلو." },
      { it: "Non so dove sia la stazione, sto per chiedere.", en: "I don't know where the station is, I'm about to ask.", ar: "مش عارف المحطة فين، على وشك أسأل." }
    ],
    quiz: [
      { q: "Complete: “Io ___ al cinema.” (andare)", opts: ["ando", "vado", "ando via"], a: 1, why: "Andare is irregular: vado." },
      { q: "Complete: “Loro ___ colazione alle otto.” (fare)", opts: ["fano", "fanno", "facciano"], a: 1, why: "loro: fanno." },
      { q: "Complete: “Noi ___ partire domani.” (potere)", opts: ["possono", "possiamo", "potiamo"], a: 1, why: "noi: possiamo." },
      { q: "Which sentence is correct?", opts: ["Devo vado a casa", "Devo andare a casa", "Devo vado casa"], a: 1, why: "A modal is followed by the infinitive: devo andare." },
      { q: "Complete: “Come ___? — Bene, grazie.”", opts: ["sei", "stai", "fai"], a: 1, why: "Come stai? is the standard question about how someone is." },
      { q: "“Sto per uscire” means…", opts: ["I am going out", "I am about to go out", "I went out"], a: 1, why: "stare per + infinitive means to be about to." }
    ]
  },
  {
    id: "negazione-domande", n: 9, title: "Negazione e domande", en: "Negation and questions",
    goal: "Say no properly, use never / nothing / nobody, and ask questions with the right question word.",
    goalAr: "تنفي بشكل صح، تستخدم عمرك/ولا حاجة/ولا حد، وتسأل بأداة الاستفهام الصح.",
    sections: [
      { h: "La negazione", body: "<p><b>non</b> goes directly before the verb: <i>Non parlo tedesco. Non ho tempo. Non è vero.</i> With an infinitive it goes before the infinitive: <i>Preferisco non uscire.</i></p>", ar: "non قبل الفعل على طول." },
      { h: "Negazione doppia", body: "<p>Italian keeps the <b>non</b> even when another negative word follows: <i>Non mangio mai la carne.</i> (I never eat meat.) <i>Non ho niente.</i> (I have nothing.) <i>Non c'è nessuno.</i> (There's nobody.) <i>Non parlo né inglese né francese.</i></p>", table: { head: ["Italiano", "English"], rows: [["non ... mai", "never"], ["non ... niente / nulla", "nothing"], ["non ... nessuno", "nobody"], ["non ... né ... né", "neither ... nor"], ["non ... più", "no longer"], ["non ... ancora", "not yet"]] }, ar: "الإيطالي بيسيب non حتى مع كلمة نفي تانية: non mangio mai." },
      { h: "Le parole interrogative", body: "<p><b>Chi?</b> who · <b>Che cosa? / Cosa?</b> what · <b>Dove?</b> where · <b>Quando?</b> when · <b>Come?</b> how · <b>Perché?</b> why / because · <b>Quanto?</b> how much / how many · <b>Quale?</b> which.</p><p>Word order stays the same as in a statement: <i>Tu abiti a Roma.</i> → <i>Dove abiti?</i> Yes/no questions only need intonation: <i>Parli italiano?</i></p>", ar: "ترتيب الكلام ما بيتغيرش في السؤال: Dove abiti؟" },
      { h: "Quanto e quale", body: "<p><b>Quanto</b> agrees with the noun: <i>quanto zucchero, quanta acqua, quanti anni, quante persone</i>. <b>Quale</b> becomes <i>qual</i> before a vowel or a consonant: <i>qual è, qual è il tuo nome</i>; plural <i>quali</i>.</p>", ar: "quanto بتتطابق: quanta acqua، quanti anni. quale = qual قبل حرف متحرك." }
    ],
    examples: [
      { it: "Non capisco perché non vieni con noi.", en: "I don't understand why you're not coming with us.", ar: "مش فاهم ليه مش جاي معانا." },
      { it: "Non bevo mai caffè dopo le cinque.", en: "I never drink coffee after five.", ar: "عمري ما بشرب قهوة بعد الخمسة." },
      { it: "Dove si trova il bagno, per favore?", en: "Where is the bathroom, please?", ar: "الحمام فين، لو سمحت؟" },
      { it: "Quanto costa questa camicia?", en: "How much does this shirt cost?", ar: "القميص دا بكام؟" },
      { it: "Non c'è nessuno in ufficio oggi.", en: "There's nobody in the office today.", ar: "مفيش حد في المكتب النهاردة." }
    ],
    quiz: [
      { q: "How do you say “I never eat meat”?", opts: ["Mai mangio carne", "Non mangio mai carne", "Non mangio carne mai no"], a: 1, why: "Italian keeps non with mai: non mangio mai carne." },
      { q: "Complete: “___ abiti?”", opts: ["Chi", "Dove", "Quando"], a: 1, why: "Dove asks where." },
      { q: "Complete: “___ anni hai?”", opts: ["Quanto", "Quanta", "Quanti"], a: 2, why: "Anni is masculine plural: quanti anni." },
      { q: "Which sentence means “There's nobody”?", opts: ["Non c'è niente", "Non c'è nessuno", "Non c'è mai"], a: 1, why: "Nessuno means nobody." },
      { q: "How do you ask “why” in Italian?", opts: ["Perché", "Come", "Quale"], a: 0, why: "Perché means why (and also because)." },
      { q: "Complete: “Non ho ___ da fare.”", opts: ["niente", "nessuno", "mai"], a: 0, why: "Non ho niente da fare — I have nothing to do." }
    ]
  },
  {
    id: "preposizioni", n: 10, title: "Preposizioni e luogo", en: "Prepositions and place",
    goal: "Say where things are and where you go, use c'è / ci sono, and combine prepositions with articles.",
    goalAr: "تقول الحاجة فين وبتريح فين، وتستخدم c’è / ci sono، وتدمج حروف الجر مع الأدوات.",
    sections: [
      { h: "Le preposizioni semplici", body: "<p><b>di</b> of · <b>a</b> to / at · <b>da</b> from / at someone's · <b>in</b> in · <b>con</b> with · <b>su</b> on · <b>per</b> for · <b>tra / fra</b> between / in (time).</p><p><i>Il libro di Marco. Vado a Roma. Vengo dall'Egitto. Sono in ufficio. Esco con Anna. Il gatto è sul tavolo. Questo è per te. Arrivo tra dieci minuti.</i></p>", ar: "di, a, da, in, con, su, per, tra/fra." },
      { h: "Preposizioni articolate", body: "<p>With a definite article, <i>a, di, da, in, su</i> merge with it. <i>con</i> usually stays separate.</p>", table: { head: ["", "il", "lo / l'", "la", "i", "gli", "le"], rows: [["a", "al", "allo / all'", "alla", "ai", "agli", "alle"], ["di", "del", "dello / dell'", "della", "dei", "degli", "delle"], ["da", "dal", "dallo / dall'", "dalla", "dai", "dagli", "dalle"], ["in", "nel", "nello / nell'", "nella", "nei", "negli", "nelle"], ["su", "sul", "sullo / sull'", "sulla", "sui", "sugli", "sulle"]] }, ar: "a+il=al، di+la=della، in+il=nel. مفيش «a il» أبدًا." },
      { h: "C'è e ci sono", body: "<p><b>C'è</b> (there is) + singular, <b>ci sono</b> (there are) + plural: <i>C'è un bar qui. Ci sono due stanze.</i> Negative: <i>Non c'è tempo.</i> Question: <i>C'è un supermercato vicino?</i></p>", ar: "c’è للمفرد، ci sono للجمع." },
      { h: "In o a?", body: "<p>Use <b>a</b> with cities and small places: <i>a Roma, a Milano, a casa, a scuola, al bar</i>. Use <b>in</b> with countries, regions and most buildings: <i>in Italia, in Egitto, in Toscana, in banca, in farmacia, in ufficio</i>. Some places take <b>da</b>: <i>da Marco</i> (at Marco's), <i>dal medico</i> (at the doctor's).</p>", ar: "a للمدن والأماكن الصغيرة، in للبلاد والمباني، da للأشخاص (da Marco)." }
    ],
    examples: [
      { it: "Vado in farmacia e poi al supermercato.", en: "I'm going to the pharmacy and then to the supermarket.", ar: "بروح الصيدلية وبعدين السوبرماركت." },
      { it: "Ci sono tre stanze nell'appartamento.", en: "There are three rooms in the flat.", ar: "فيه تلات أوض في الشقة." },
      { it: "Il libro è sul tavolo, vicino alla finestra.", en: "The book is on the table, near the window.", ar: "الكتاب على الترابيزة، جنب الشباك." },
      { it: "Vengo dall'Egitto e abito in Italia da due anni.", en: "I come from Egypt and I've been living in Italy for two years.", ar: "أنا من مصر وساكن في إيطاليا من سنتين." },
      { it: "C'è un treno per Milano alle sei?", en: "Is there a train to Milan at six?", ar: "فيه قطر لميلانو الساعة ستة؟" }
    ],
    quiz: [
      { q: "Complete: “Vado ___ Italia.”", opts: ["a", "in", "al"], a: 1, why: "Countries take in: in Italia." },
      { q: "Complete: “Vado ___ Roma.”", opts: ["a", "in", "da"], a: 0, why: "Cities take a: a Roma." },
      { q: "Complete: “Il libro è ___ tavolo.”", opts: ["su il", "sul", "sullo"], a: 1, why: "su + il becomes sul." },
      { q: "Complete: “___ due finestre in cucina.”", opts: ["C'è", "Ci sono", "Sono"], a: 1, why: "Plural needs ci sono." },
      { q: "Complete: “Vado ___ Marco.”", opts: ["a", "in", "da"], a: 2, why: "At someone's home takes da: da Marco." },
      { q: "Which is correct?", opts: ["di il fratello", "del fratello", "di lo fratello"], a: 1, why: "di + il becomes del." }
    ]
  },
  {
    id: "possessivi", n: 11, title: "Possessivi e famiglia", en: "Possessives and family",
    goal: "Say what belongs to whom, talk about your family, and drop the article where Italian does.",
    goalAr: "تقول الحاجة بتاعة مين، تتكلم عن عيلتك، وتعرف إمتى بتشيل الأداة.",
    sections: [
      { h: "Le forme", body: "<p>Possessives agree with the thing possessed, not with the owner.</p>", table: { head: ["", "m. sing.", "f. sing.", "m. pl.", "f. pl."], rows: [["my", "mio", "mia", "miei", "mie"], ["your (tu)", "tuo", "tua", "tuoi", "tue"], ["his / her", "suo", "sua", "suoi", "sue"], ["our", "nostro", "nostra", "nostri", "nostre"], ["your (voi)", "vostro", "vostra", "vostri", "vostre"], ["their", "loro", "loro", "loro", "loro"]] }, ar: "الملكية بتتطابق مع الحاجة نفسها مش مع صاحبها: mia sorella، mio fratello." },
      { h: "Con o senza articolo", body: "<p>Normally the article stays: <i>il mio libro, la tua casa</i>. With a singular family member you drop it: <b>mia madre, mio padre, mio fratello, tua sorella</b>. But the article comes back when the family word is plural or affectionate: <b>i miei fratelli, la mia mamma, il mio papà</b>, and always with <b>loro</b>: <b>il loro figlio</b>.</p>", ar: "مع أفراد العيلة المفرد بنشيل الأداة: mia madre. مع الجمع أو loro بترجع: i miei fratelli، il loro figlio." },
      { h: "La famiglia", body: "<p>madre / mamma, padre / papà, genitori, figlio / figlia, fratello / sorella, nonno / nonna, zio / zia, cugino / cugina, marito, moglie, nipote (both nephew and grandson), suocera / suocero.</p>", ar: "كلمات العيلة الأساسية." },
      { h: "Dimostrativi", body: "<p><b>Questo</b> (this) and <b>quello</b> (that) also agree: <i>questo ragazzo, questa ragazza, questi libri, quelle case</i>. <b>Quello</b> before a noun copies the article: <i>quel ragazzo, quell'uomo, quella casa</i>.</p>", ar: "questo/quello بيتطابقوا مع الاسم." }
    ],
    examples: [
      { it: "Mia madre abita al Cairo con mio fratello.", en: "My mother lives in Cairo with my brother.", ar: "أمي ساكنة في القاهرة مع أخويا." },
      { it: "I miei genitori vengono a trovarmi a marzo.", en: "My parents are coming to visit me in March.", ar: "أهلي جايين يزوروني في مارس." },
      { it: "Dov'è la tua macchina? — È dal meccanico.", en: "Where's your car? — It's at the mechanic's.", ar: "عربيتك فين؟ — عند الميكانيكي." },
      { it: "Il loro figlio ha tre anni.", en: "Their son is three.", ar: "ابنهم عنده تلات سنين." },
      { it: "Questa è mia sorella e quello è suo marito.", en: "This is my sister and that is her husband.", ar: "دي أختي ودا جوزها." }
    ],
    quiz: [
      { q: "Complete: “___ sorella abita a Roma.”", opts: ["La mia", "Mia", "Mio"], a: 1, why: "Singular family member drops the article: mia sorella." },
      { q: "Complete: “___ fratelli sono studenti.”", opts: ["Miei", "I miei", "Mio"], a: 1, why: "Plural keeps the article: i miei fratelli." },
      { q: "Which is correct?", opts: ["il loro padre", "loro padre", "la loro padre"], a: 0, why: "With loro the article always stays: il loro padre." },
      { q: "“Mia” agrees with…", opts: ["the owner", "the thing possessed"], a: 1, why: "Possessives agree with what is possessed: mia sorella, mio fratello." },
      { q: "Complete: “___ case sono vecchie.” (that)", opts: ["Quelle", "Quei", "Quella"], a: 0, why: "Feminine plural of quello is quelle." },
      { q: "How do you say “my parents”?", opts: ["miei genitori", "i miei genitori", "la mia genitori"], a: 1, why: "Plural family words keep the article: i miei genitori." }
    ]
  },
  {
    id: "riflessivi", n: 12, title: "Verbi riflessivi e routine", en: "Reflexive verbs and daily routine",
    goal: "Describe your day with reflexive verbs, and place frequency adverbs correctly.",
    goalAr: "تحكي يومك بأفعال انعكاسية، وتحط ظروف التكرار في مكانها.",
    sections: [
      { h: "Come funzionano", body: "<p>Reflexive verbs take a pronoun that refers back to the subject: <b>mi, ti, si, ci, vi, si</b>. <i>chiamarsi</i> → mi chiamo, ti chiami, si chiama, ci chiamiamo, vi chiamate, si chiamano.</p>", table: { head: ["Persona", "alzarsi", "vestirsi"], rows: [["io", "mi alzo", "mi vesto"], ["tu", "ti alzi", "ti vesti"], ["lui / lei", "si alza", "si veste"], ["noi", "ci alziamo", "ci vestiamo"], ["voi", "vi alzate", "vi vestite"], ["loro", "si alzano", "si vestono"]] }, ar: "الضمير (mi, ti, si, ci, vi, si) بيرجع للفاعل: mi alzo." },
      { h: "La giornata", body: "<p><b>svegliarsi</b> to wake up · <b>alzarsi</b> to get up · <b>lavarsi</b> to wash · <b>farsi la doccia</b> to shower · <b>vestirsi</b> to get dressed · <b>pettinarsi</b> to comb · <b>prepararsi</b> to get ready · <b>divertirsi</b> to have fun · <b>sentirsi</b> to feel · <b>addormentarsi</b> to fall asleep.</p>", ar: "أفعال الروتين اليومي." },
      { h: "Avverbi di frequenza", body: "<p><b>sempre</b> always · <b>quasi sempre</b> almost always · <b>spesso</b> often · <b>a volte / qualche volta</b> sometimes · <b>raramente</b> rarely · <b>mai</b> never (with non). They usually go after the verb: <i>Vado spesso in palestra. Non bevo mai caffè la sera.</i></p>", ar: "الظروف بعد الفعل: vado spesso. مع mai لازم non." },
      { h: "Che ora?", body: "<p><i>Mi sveglio alle sette. Mi alzo subito. Faccio colazione alle sette e mezza. Esco di casa alle otto. Torno a casa alle sei di sera. La sera guardo un film e vado a letto alle undici.</i></p>", ar: "الوقت بـ alle: alle sette." }
    ],
    examples: [
      { it: "Mi sveglio alle sette e mi alzo subito.", en: "I wake up at seven and get up right away.", ar: "بصحى الساعة سبعة وأقوم على طول." },
      { it: "Ci vediamo dopo il lavoro, ti va?", en: "See you after work, is that ok?", ar: "نتقابل بعد الشغل، تمام؟" },
      { it: "Si chiama Giulia e si sente bene oggi.", en: "Her name is Giulia and she feels well today.", ar: "اسمها جوليا وحاسة نفسها كويسة النهاردة." },
      { it: "La domenica mi alzo tardi e non faccio niente.", en: "On Sundays I get up late and do nothing.", ar: "يوم الحد بصحى متأخر ومبعملش حاجة." },
      { it: "Ci divertiamo sempre quando andiamo al mare.", en: "We always have fun when we go to the sea.", ar: "بنبسط دايمًا لما نروح البحر." }
    ],
    quiz: [
      { q: "Complete: “Io ___ alle sette.” (alzarsi)", opts: ["alzo", "mi alzo", "si alzo"], a: 1, why: "io takes mi: mi alzo." },
      { q: "Complete: “Loro ___ alle sei.” (svegliarsi)", opts: ["si svegliano", "si sveglia", "ci svegliamo"], a: 0, why: "loro takes si + -ano: si svegliano." },
      { q: "Where does “spesso” usually go?", opts: ["before the subject", "after the verb", "at the end only"], a: 1, why: "Vado spesso in palestra — after the verb." },
      { q: "Complete: “Non bevo ___ alcolici.”", opts: ["mai", "sempre", "spesso"], a: 0, why: "With non, mai means never." },
      { q: "What does “mi vesto” mean?", opts: ["I dress myself", "I dress someone", "I am dressed"], a: 0, why: "vestirsi is reflexive: I get dressed." },
      { q: "Complete: “___ chiamiamo Foma e Anna.”", opts: ["Mi", "Ci", "Si"], a: 1, why: "noi takes ci: ci chiamiamo." }
    ]
  },
  {
    id: "piacere", n: 13, title: "Piacere, tempo libero e meteo", en: "Likes, free time and weather",
    goal: "Say what you like and don't like, talk about hobbies, and describe the weather and the seasons.",
    goalAr: "تقول بتحب إيه ومش بتحب إيه، تتكلم عن هواياتك، وتوصف الجو والفصول.",
    sections: [
      { h: "Mi piace / mi piacciono", body: "<p>The verb is <b>piacere</b>, but the subject is the thing you like. Singular → <b>mi piace</b>, plural → <b>mi piacciono</b>: <i>Mi piace il caffè. Mi piacciono i film italiani.</i> With a verb, always singular: <i>Mi piace leggere.</i></p>", table: { head: ["Persona", "Forma", "Esempio"], rows: [["io", "mi piace / piacciono", "mi piace la musica"], ["tu", "ti piace / piacciono", "ti piace Roma?"], ["lui / lei", "gli / le piace", "le piace cucinare"], ["noi", "ci piace", "ci piace viaggiare"], ["voi", "vi piace", "vi piace il calcio?"], ["loro", "gli piace", "gli piace la pizza"]] }, ar: "mi piace للمفرد، mi piacciono للجمع. مع الفعل دايمًا mi piace." },
      { h: "Quanto ti piace?", body: "<p><i>Mi piace molto. Mi piace un po'. Non mi piace per niente. Mi piace di più il tè.</i> To ask: <i>Ti piace l'Italia? Che cosa ti piace fare?</i></p>", ar: "molto، un po’، per niente." },
      { h: "Tempo libero", body: "<p>leggere, scrivere, ascoltare musica, guardare film, cucinare, viaggiare, camminare, correre, nuotare, giocare a calcio, andare in palestra, suonare la chitarra, uscire con gli amici, stare a casa.</p>", ar: "كلمات وقت الفراغ." },
      { h: "Il tempo", body: "<p><b>Che tempo fa?</b> — <i>Fa caldo / fa freddo / fa bel tempo / fa brutto tempo. C'è il sole / c'è vento / c'è nebbia. Piove. Nevica.</i> Seasons: <b>la primavera, l'estate, l'autunno, l'inverno</b>. <i>In estate fa molto caldo. In inverno piove spesso.</i></p>", ar: "الجو: fa caldo، piove، c’è il sole. الفصول: primavera، estate، autunno، inverno." }
    ],
    examples: [
      { it: "Mi piace molto leggere, ma non mi piace guardare la TV.", en: "I really like reading, but I don't like watching TV.", ar: "بحب القراية أوي، بس مش بحب التليفزيون." },
      { it: "Ti piacciono i film italiani?", en: "Do you like Italian films?", ar: "بتحب الأفلام الإيطالية؟" },
      { it: "Oggi fa caldo e c'è il sole.", en: "Today it's hot and sunny.", ar: "النهاردة الحر شديد والشمس طالعة." },
      { it: "In inverno piove spesso e fa freddo.", en: "In winter it often rains and it's cold.", ar: "في الشتا بتمطر كتير والجو بارد." },
      { it: "Nel tempo libero suono la chitarra e vado in palestra.", en: "In my free time I play guitar and go to the gym.", ar: "في وقت الفراغ بعزف جيتار وبروح الجيم." }
    ],
    quiz: [
      { q: "Complete: “___ i libri.”", opts: ["Mi piace", "Mi piacciono", "Mi piace molto i libri"], a: 1, why: "Plural noun needs piacciono." },
      { q: "Complete: “Mi ___ leggere.”", opts: ["piace", "piacciono", "piaci"], a: 0, why: "With an infinitive, always piace." },
      { q: "How do you ask about the weather?", opts: ["Che tempo fa?", "Che ora è?", "Come stai?"], a: 0, why: "Che tempo fa? is the standard question." },
      { q: "Which is a season?", opts: ["l'autunno", "il lunedì", "il mattino"], a: 0, why: "Autunno is autumn; the others are day and time of day." },
      { q: "Complete: “A lei ___ la musica classica.”", opts: ["gli piace", "le piace", "si piace"], a: 1, why: "For a female, le piace." },
      { q: "“Non mi piace per niente” means…", opts: ["I don't like it at all", "I like it a little", "I don't know it"], a: 0, why: "Per niente means not at all." }
    ]
  },
  {
    id: "bar-ristorante", n: 14, title: "Al bar, al ristorante, alla spesa", en: "At the bar, restaurant and shops",
    goal: "Order food and drinks, ask for the bill, buy quantities at the market, and use polite requests.",
    goalAr: "تطلب أكل وشرب، تطلب الحساب، تشتري كميات، وتستخدم صيغة مؤدبة.",
    sections: [
      { h: "Al bar", body: "<p><i>Un caffè, per favore. Un cappuccino e un cornetto. Un bicchiere d'acqua. Vorrei un tè. Quanto costa? — Due euro.</i> In Italy a <b>caffè</b> is an espresso; if you want it long ask for <b>un caffè lungo</b>, with milk <b>un caffè macchiato</b>.</p>", ar: "caffè معناها إسبريسو. الحليب الزيادة = macchiato." },
      { h: "Al ristorante", body: "<p><b>Vorrei</b> is the polite way to order (from volere). <i>Vorrei un primo, per favore. Per me la pasta. Come secondo, il pesce. Da bere, acqua naturale. Il conto, per favore.</i> Menu words: <b>antipasto</b> starter, <b>primo</b> pasta or rice dish, <b>secondo</b> meat or fish, <b>contorno</b> side dish, <b>dolce</b> dessert, <b>coperto</b> cover charge.</p>", ar: "الطلب المؤدب بـ vorrei. primo = مكرونة، secondo = لحمة أو سمك." },
      { h: "Le quantità", body: "<p><b>un chilo di</b> mele · <b>mezzo chilo di</b> pomodori · <b>un etto di</b> formaggio (100 g) · <b>un litro di</b> latte · <b>una bottiglia di</b> vino · <b>un pacco di</b> pasta · <b>una fetta di</b> torta · <b>un po' di</b> sale.</p>", ar: "un etto = 100 جرام، un chilo = كيلو." },
      { h: "I negozi", body: "<p>il supermercato, il mercato, la panetteria (bread), la macelleria (meat), la pescheria (fish), la frutteria (fruit and vegetables), la farmacia, il negozio di alimentari. <i>Dove posso comprare il pane? — In panetteria.</i></p>", ar: "أسماء المحلات." }
    ],
    examples: [
      { it: "Buongiorno, vorrei un caffè e un cornetto.", en: "Good morning, I'd like a coffee and a croissant.", ar: "صباح الخير، عايز قهوة وكرواسان." },
      { it: "Per me un primo e un contorno, grazie.", en: "For me a first course and a side dish, thanks.", ar: "أنا عايز طبق أول وطبق جانبي، شكرًا." },
      { it: "Vorrei un etto di formaggio e mezzo chilo di pomodori.", en: "I'd like a hundred grams of cheese and half a kilo of tomatoes.", ar: "عايز مية جرام جبنة ونص كيلو طماطم." },
      { it: "Il conto, per favore. — Sono ventidue euro.", en: "The bill, please. — It's twenty-two euros.", ar: "الحساب، لو سمحت. — اتنين وعشرين يورو." },
      { it: "Dove posso comprare il pesce fresco?", en: "Where can I buy fresh fish?", ar: "أشتري سمك طازة منين؟" }
    ],
    quiz: [
      { q: "What is the polite way to order?", opts: ["Voglio un caffè", "Vorrei un caffè", "Dammi un caffè"], a: 1, why: "Vorrei is the polite conditional." },
      { q: "What does “un etto” weigh?", opts: ["1 kg", "100 g", "10 g"], a: 1, why: "Un etto is 100 grams." },
      { q: "How do you ask for the bill?", opts: ["Il conto, per favore", "Il costo, per favore", "La carta, per favore"], a: 0, why: "Il conto is the bill." },
      { q: "In Italy, “un caffè” is…", opts: ["a filter coffee", "an espresso", "a cappuccino"], a: 1, why: "A plain caffè is an espresso." },
      { q: "Where do you buy bread?", opts: ["in macelleria", "in panetteria", "in pescheria"], a: 1, why: "Panetteria is the bakery." },
      { q: "Complete: “Vorrei un litro ___ latte.”", opts: ["di", "da", "a"], a: 0, why: "Quantities use di: un litro di latte." }
    ]
  },
  {
    id: "citta", n: 15, title: "In città: indicazioni e trasporti", en: "In the city: directions and transport",
    goal: "Ask for and give directions, buy a ticket, and use buses, trains and the metro.",
    goalAr: "تسأل عن الطريق وتوصفها، تشتري تذكرة، وتستخدم الأتوبيس والقطر والمترو.",
    sections: [
      { h: "Chiedere la strada", body: "<p><i>Scusi, dov'è la stazione? Come posso arrivare al centro? È lontano? Dov'è la fermata dell'autobus?</i> Answers: <b>sempre dritto</b> straight on, <b>a destra</b> right, <b>a sinistra</b> left, <b>sulla destra</b> on your right, <b>dietro</b> behind, <b>davanti a</b> in front of, <b>vicino a</b> near, <b>lontano da</b> far from, <b>accanto a</b> next to, <b>di fronte a</b> opposite.</p>", ar: "dritto، a destra، a sinistra، vicino، lontano." },
      { h: "I trasporti", body: "<p><b>prendere</b> l'autobus / il treno / la metro / il taxi · <b>scendere</b> alla fermata / alla stazione · <b>cambiare</b> (change line) · <b>il biglietto</b> ticket · <b>il binario</b> platform · <b>la coincidenza</b> connection · <b>lo sciopero</b> strike.</p><p><i>Prendo la metro e scendo alla seconda fermata. Devo cambiare a Termini.</i></p>", ar: "prendere = تاخد، scendere = تنزل." },
      { h: "In stazione", body: "<p><i>Un biglietto per Roma, per favore. Andata e ritorno? — Solo andata. A che ora parte il treno? Da quale binario? Quanto costa?</i></p>", ar: "andata e ritorno = رايح جاي، solo andata = رايح بس." },
      { h: "La città", body: "<p>il centro, la piazza, la strada, il ponte, il museo, la chiesa, il supermercato, l'ospedale, la banca, la posta, il parcheggio. <i>Abita in centro, vicino al Duomo.</i></p>", ar: "كلمات المدينة." }
    ],
    examples: [
      { it: "Scusi, dov'è la stazione, per favore?", en: "Excuse me, where is the station, please?", ar: "لو سمحت، المحطة فين؟" },
      { it: "Vada sempre dritto e poi giri a sinistra.", en: "Go straight on and then turn left.", ar: "امشي على طول وبعدين لف شمال." },
      { it: "Devo prendere l'autobus numero cinque.", en: "I have to take bus number five.", ar: "لازم آخد الأتوبيس رقم خمسة." },
      { it: "Un biglietto solo andata per Firenze, grazie.", en: "A one-way ticket to Florence, thanks.", ar: "تذكرة رايح بس لفلورنسا، شكرًا." },
      { it: "La farmacia è di fronte al supermercato, accanto alla banca.", en: "The pharmacy is opposite the supermarket, next to the bank.", ar: "الصيدلية قصاد السوبرماركت، جنب البنك." }
    ],
    quiz: [
      { q: "How do you ask where the station is?", opts: ["Dov'è la stazione?", "Chi è la stazione?", "Quando è la stazione?"], a: 0, why: "Dov'è = where is." },
      { q: "“Sempre dritto” means…", opts: ["turn right", "straight on", "go back"], a: 1, why: "Dritto is straight ahead." },
      { q: "Which verb means “to get off”?", opts: ["prendere", "scendere", "cambiare"], a: 1, why: "Scendere alla fermata — get off at the stop." },
      { q: "“Solo andata” means…", opts: ["return ticket", "one-way ticket", "first class"], a: 1, why: "Solo andata is one way." },
      { q: "Complete: “La banca è ___ al bar.” (next to)", opts: ["accanto", "davanti", "lontano"], a: 0, why: "Accanto a means next to." },
      { q: "Which one is a place to catch a train?", opts: ["il binario", "la fermata", "il parcheggio"], a: 0, why: "Il binario is the platform." }
    ]
  },
  {
    id: "ripasso", n: 16, title: "Ripasso ed esame finale", en: "Review and final test",
    goal: "Check the whole A1 programme with a short test and a summary of the key tables.",
    goalAr: "تراجع كل منهج A1 باختبار قصير وملخص لأهم الجداول.",
    sections: [
      { h: "Cosa sai fare a A1", body: "<p>By the end of A1 you can: greet and introduce yourself; ask and answer simple personal questions (name, age, origin, work, family); describe your home, your day and your free time; order food and drinks; shop for basic quantities; ask for directions and buy a ticket; talk about the weather and the past weekend with the passato prossimo you will meet at A2; write a short message or a postcard; understand slow, clear speech about familiar topics.</p>", ar: "دي مهارات A1: تعرّف نفسك، تسأل وتجاوب أسئلة شخصية، توصف يومك وبيتك، تطلب أكل، تشتري، تسأل عن الطريق، وتفهم كلام واضح وبطيء." },
      { h: "Le tabelle da ricordare", body: "<p><b>essere</b>: sono, sei, è, siamo, siete, sono. <b>avere</b>: ho, hai, ha, abbiamo, avete, hanno. <b>presente -are</b>: -o, -i, -a, -iamo, -ate, -ano. <b>articoli</b>: il, lo, l', la / i, gli, le. <b>preposizioni articolate</b>: al, del, nel, sul, dalla… <b>negazione</b>: non + verbo. <b>piacere</b>: mi piace / mi piacciono.</p>", ar: "أهم الجداول في مكان واحد." },
      { h: "Consiglio per lo studio", body: "<p>Twenty minutes a day beats three hours on Sunday. Read one story aloud every day, save five sentences you want to use, and write three sentences about your day in the Scrivi section, then press Corregi. Correcting your own mistakes is what makes them stick.</p>", ar: "عشرين دقيقة كل يوم أحسن من تلات ساعات يوم الحد. اقرأ قصة بصوت عالي، احفظ خمس جمل، واكتب تلات جمل عن يومك وادوس تصحيح." }
    ],
    examples: [
      { it: "Ciao, mi chiamo Foma, sono egiziano e abito al Cairo.", en: "Hi, my name is Foma, I'm Egyptian and I live in Cairo.", ar: "أهلاً، اسمي فوما، أنا مصري وساكن في القاهرة." },
      { it: "Ieri sono andato al mercato e ho comprato un chilo di pomodori.", en: "Yesterday I went to the market and bought a kilo of tomatoes.", ar: "امبارح رحت السوق واشتريت كيلو طماطم." },
      { it: "Mi piace molto leggere, ma non mi piacciono i film doppiati.", en: "I really like reading, but I don't like dubbed films.", ar: "بحب القراية أوي، بس مش بحب الأفلام المدبلجة." },
      { it: "Scusi, dov'è la fermata dell'autobus per il centro?", en: "Excuse me, where is the bus stop for the centre?", ar: "لو سمحت، موقف الأتوبيس للوسط فين؟" },
      { it: "Vorrei un caffè e il conto, per favore.", en: "I'd like a coffee and the bill, please.", ar: "عايز قهوة والحساب، لو سمحت." }
    ],
    quiz: [
      { q: "Complete: “Noi ___ studenti.”", opts: ["siamo", "siete", "sono"], a: 0, why: "noi: siamo." },
      { q: "Complete: “___ 28 anni.”", opts: ["Sono", "Ho", "Faccio"], a: 1, why: "Age: ho." },
      { q: "Which article with “amici”?", opts: ["i", "gli", "le"], a: 1, why: "Masculine plural before a vowel: gli amici." },
      { q: "Complete: “Vado ___ banca.”", opts: ["a la", "alla", "in la"], a: 1, why: "a + la = alla." },
      { q: "Complete: “Mi ___ i film italiani.”", opts: ["piace", "piacciono", "piaci"], a: 1, why: "Plural: piacciono." },
      { q: "Complete: “Non ___ mai carne.”", opts: ["mangio", "mangiare", "mangia io"], a: 0, why: "First person: non mangio mai carne." },
      { q: "Which is the correct plural of “il giornale”?", opts: ["i giornali", "le giornali", "i giornale"], a: 0, why: "Masculine -e → -i, article i." },
      { q: "Complete: “___ al cinema ieri.”", opts: ["Ho andato", "Sono andato", "Sono andare"], a: 1, why: "Andare takes essere: sono andato." },
      { q: "How do you say “a quarter past three”?", opts: ["le tre e un quarto", "le tre e mezza", "le tre meno un quarto"], a: 0, why: "E un quarto is a quarter past." },
      { q: "Complete: “___ casa è grande.” (my house)", opts: ["Mia", "Mio", "La mia"], a: 2, why: "With a thing (not a singular family member) the article stays: la mia casa." },
      { q: "Complete: “Io ___ la doccia alle otto.” (farsi)", opts: ["mi faccio", "faccio mi", "si faccio"], a: 0, why: "io takes mi: mi faccio la doccia." },
      { q: "What does “in panetteria” sell?", opts: ["bread", "meat", "fish"], a: 0, why: "Pane is bread." },
      { q: "Complete: “___ un caffè, per favore.”", opts: ["Voglio", "Vorrei", "Dammi"], a: 1, why: "Vorrei is the polite form." },
      { q: "Complete: “Loro ___ a casa.”", opts: ["sono", "siamo", "siete"], a: 0, why: "loro: sono." },
      { q: "Which question asks about origin?", opts: ["Di dove sei?", "Quanti anni hai?", "Come stai?"], a: 0, why: "Di dove sei? = where are you from?" },
      { q: "Complete: “Non c'è ___ in ufficio.”", opts: ["nessuno", "niente", "mai"], a: 0, why: "Nessuno = nobody." },
      { q: "Complete: “Il treno parte ___ binario 4.”", opts: ["al", "dal", "sul"], a: 1, why: "Partire da: parte dal binario 4." },
      { q: "Which sentence is in the present tense?", opts: ["Ho mangiato", "Mangio", "Mangerò"], a: 1, why: "Mangio is present." },
      { q: "Complete: “___ spesso in palestra.”", opts: ["Vado", "Vai", "Va"], a: 0, why: "io: vado." },
      { q: "What is “il conto”?", opts: ["the menu", "the bill", "the tip"], a: 1, why: "Il conto is the bill." }
    ]
  }

];

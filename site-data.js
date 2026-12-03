// =====================================================================
//  DATELE SITE-ULUI — singurul fișier pe care trebuie să-l editezi
//  pentru evenimente, cifre de impact și formulare.
// =====================================================================
window.SITE_DATA = {
    domain: 'https://tineretinreactiune.ro',
    contactEmail: 'salut@tineretinreactiune.ro',

    // Formularul de înscriere (Google Forms). Toate butoanele „Înscrie-te!” duc aici.
    signupUrl: 'https://forms.gle/Et9LzJrL6iJFySSk9',

    // Cheia primită pe email de la https://web3forms.com (introdu adresa salut@...).
    // Cât timp e goală, formularul de contact deschide aplicația de email a vizitatorului.
    web3formsKey: '',

    // Cifrele de impact de pe prima pagină. Lasă null ca să ascunzi o cifră.
    // Exemplu: tineri: 120
    impact: {
        tineri: null,
        evenimente: null,
        ore: null
    },

    // EVENIMENTE — adaugă câte un bloc { ... } pentru fiecare eveniment.
    //   date:    'AAAA-LL-ZZ'   (ex. '2026-10-15')
    //   endDate: 'AAAA-LL-ZZ'   opțional, pentru evenimente de mai multe zile
    //   start:   'HH:MM'        ora de început (ora României); fără oră = toată ziua
    //   end:     'HH:MM'        opțional; dacă lipsește, se presupun 2 ore
    //   post:    'noutati/....html'  opțional, articolul de pe pagina Noutăți
    //   *_en:    opțional, textul în engleză (altfel se afișează româna)
    // Evenimentele trecute se mută automat la „Evenimente trecute”.
    events: [
        {
            date: '2026-09-19',
            start: '10:30',
            title: 'Cafeneaua Culturală',
            title_en: 'The Cultural Café',
            description: 'Un spațiu relaxat de întâlnire între tineri, comunitate și partenerii sociali. Vino să discutăm despre viitorul orașului tău!',
            description_en: 'A relaxed meeting space for young people, the community and social partners. Come and talk with us about the future of your town!',
            location: 'Centrul Multifuncțional Focșani'
        },
        {
            date: '2026-10-13',
            title: 'Caravana „Povestea ta / Vocea ta” la Vidra',
            title_en: '“Your Story / Your Voice” Caravan in Vidra',
            description: 'Am povestit și am dezbătut idei alături de elevii Liceului „Simion Mehedinți”, în Săptămâna Erasmus.',
            description_en: 'We shared stories and debated ideas with the students of the “Simion Mehedinți” High School, during Erasmus Week.',
            location: 'Liceul „Simion Mehedinți”, Vidra',
            post: 'noutati/caravana-povestea-ta-vocea-ta.html'
        },
        {
            date: '2026-10-14',
            endDate: '2026-10-15',
            title: 'Caravana „Povestea ta / Vocea ta” la Focșani',
            title_en: '“Your Story / Your Voice” Caravan in Focșani',
            description: 'Două zile în mijlocul elevilor de la Colegiul „Gheorghe Asachi”, în Săptămâna Erasmus.',
            description_en: 'Two days with the students of the “Gheorghe Asachi” College, during Erasmus Week.',
            location: 'Colegiul „Gheorghe Asachi”, Focșani',
            post: 'noutati/caravana-povestea-ta-vocea-ta.html'
        },
        {
            date: '2026-10-16',
            start: '11:30',
            title: 'Caravana „Povestea ta / Vocea ta” la Odobești',
            title_en: '“Your Story / Your Voice” Caravan in Odobești',
            description: 'Îi așteptăm pe elevi să se alăture echipei noastre și să „voteze” pentru voluntariat și comunitate.',
            description_en: 'We invite students to join our team and “vote” for volunteering and their community.',
            location: 'Liceul „Duiliu Zamfirescu”, Odobești',
            post: 'noutati/caravana-povestea-ta-vocea-ta.html'
        },
        {
            date: '2026-11-25',
            title: 'Întâlnirea de cunoaștere de la Dumitrești',
            title_en: 'Getting-to-know-you meeting in Dumitrești',
            description: 'Despre ce urmează în proiect anul viitor și un joc de cunoaștere, alături de elevii Liceului Teoretic „Grigore Gheba”.',
            description_en: 'What is coming up in the project next year, plus an icebreaker game, with the students of the “Grigore Gheba” High School.',
            location: 'Liceul Teoretic „Grigore Gheba”, Dumitrești',
            post: 'noutati/intalnire-cunoastere-dumitresti.html'
        },
        {
            date: '2026-12-02',
            title: 'Atelierul de cunoaștere de la Vidra',
            title_en: 'Getting-to-know-you workshop in Vidra',
            description: 'Jocuri de cunoaștere și multă energie alături de echipa de liceeni de la Liceul Teoretic „Simion Mehedinți”.',
            description_en: 'Icebreaker games and lots of energy with the student team from the “Simion Mehedinți” High School.',
            location: 'Vidra',
            post: 'noutati/atelier-cunoastere-vidra.html'
        },
        {
            date: '2026-12-02',
            title: 'Seara de cunoaștere de la internatul „Gheorghe Asachi”',
            title_en: 'Getting-to-know-you evening at the “Gheorghe Asachi” dorm',
            description: 'Povești, jocuri de cunoaștere și multe râsete alături de elevii de la internat.',
            description_en: 'Stories, icebreaker games and lots of laughs with the students living at the dorm.',
            location: 'Internatul Colegiului „Gheorghe Asachi”, Focșani',
            post: 'noutati/seara-cunoastere-internat-asachi.html'
        },
        {
            date: '2026-12-03',
            title: 'Atelierul de cunoaștere de la Odobești',
            title_en: 'Getting-to-know-you workshop in Odobești',
            description: 'Jocuri, exerciții de comunicare și multă voie bună alături de liceenii de la Liceul Teoretic „Duiliu Zamfirescu”.',
            description_en: 'Games, communication exercises and lots of fun with the students from the “Duiliu Zamfirescu” High School.',
            location: 'Liceul Teoretic „Duiliu Zamfirescu”, Odobești',
            post: 'noutati/atelier-cunoastere-odobesti.html'
        }
    ],

    // PROGRAMUL PROIECTULUI (18 luni) — apare pe pagina Calendar.
    //   start / end: 'AAAA-LL-ZZ' (inclusiv); luna curentă e evidențiată automat
    //   period:   textul afișat pentru perioadă
    //   activity: activitatea principală
    //   theme:    tematica atelierului (opțional)
    // Evenimentele de mai sus care cad într-o lună apar automat ca linkuri la luna respectivă.
    program: [
        { month: 1, start: '2026-06-15', end: '2026-07-14', period: '15 iunie – 14 iulie 2026',
          activity: 'Organizarea proiectului, cunoașterea și integrarea participanților, implicare civică',
          theme: 'Cafeneaua Culturală și consolidarea grupului' },
        { month: 2, start: '2026-07-15', end: '2026-08-14', period: '15 iulie – 14 august 2026',
          activity: 'Promovarea proiectului și recrutarea tinerilor',
          theme: 'Cafeneaua Culturală · „Vocea ta” – exprimarea opiniilor tinerilor · Participare activă și implicare în comunitate' },
        { month: 3, start: '2026-08-15', end: '2026-09-13', period: '15 august – 13 septembrie 2026',
          activity: 'Selecția participanților, organizare comunitară și pregătirea atelierelor',
          theme: 'Caravana „Povestea ta / Vocea ta” în licee' },
        { month: 4, start: '2026-09-14', end: '2026-10-14', period: '14 septembrie – 14 octombrie 2026',
          activity: 'Siguranță, reguli și pregătirea primei activități',
          theme: 'Curs de prim ajutor · Siguranța și protecția participanților' },
        { month: 5, start: '2026-10-15', end: '2026-11-14', period: '15 octombrie – 14 noiembrie 2026',
          activity: 'Pregătirea Competiției de idei și a mobilității' },
        { month: 6, start: '2026-11-15', end: '2026-12-14', period: '15 noiembrie – 14 decembrie 2026',
          activity: 'Hackathonul – Competiția de idei „De la problemă la soluție”, Focșani',
          theme: 'Comunicare interpersonală, lucru în echipă, gestionarea emoțiilor și organizare comunitară' },
        { month: 7, start: '2026-12-15', end: '2027-01-14', period: '15 decembrie 2026 – 14 ianuarie 2027',
          activity: 'Reflecție, mentorat și organizare comunitară',
          theme: '„Cu ce am rămas în urma competiției de idei”' },
        { month: 8, start: '2027-01-15', end: '2027-02-14', period: '15 ianuarie – 14 februarie 2027',
          activity: 'Dezvoltarea competențelor civice și de comunicare',
          theme: 'Identificarea nevoilor comunității și elaborarea soluțiilor · Educație ecologică · Atelier CV și Youthpass · Redactarea petițiilor · Accesul la informații publice' },
        { month: 9, start: '2027-02-15', end: '2027-03-14', period: '15 februarie – 14 martie 2027',
          activity: 'Mobilitate la București (în vacanța școlară): „Primar/Președinte pentru o zi” și contactul cu autoritățile',
          theme: 'Simularea „Primar/Președinte pentru o zi” · Ateliere media și pregătirea mobilității' },
        { month: 10, start: '2027-03-15', end: '2027-04-14', period: '15 martie – 14 aprilie 2027',
          activity: 'Mobilitatea de la Marginea · Media literacy și combaterea știrilor false',
          theme: 'După mobilitate: atelier digital de gândire critică și combaterea știrilor false' },
        { month: 11, start: '2027-04-15', end: '2027-05-14', period: '15 aprilie – 14 mai 2027',
          activity: 'Implicare civică și pregătirea mobilității la București',
          theme: 'Vizite la instituții publice, proiecte locale și prezentarea inițiativelor tinerilor' },
        { month: 12, start: '2027-05-01', end: '2027-05-31', period: 'mai 2027',
          activity: '„EU contez! Contribuția ta contează!”',
          theme: 'Vizite în echipe la Consiliul Județean și la alte structuri locale, precum Consiliul Județean al Elevilor · Sprijin pentru proiectele locale ale grupurilor civice · Eveniment online „Obiectivele Europene pentru Tineret”' },
        { month: 13, start: '2027-05-15', end: '2027-06-14', period: '15 mai – 14 iunie 2027',
          activity: 'Mobilitatea la București (3 zile)',
          theme: 'Ziua Europei (9 mai), marcată educativ și atractiv' },
        { month: 14, start: '2027-06-15', end: '2027-07-14', period: '15 iunie – 14 iulie 2027',
          activity: 'Drepturile omului, egalitate și combaterea discriminării · Obiectivele Europene pentru Tineret și participarea europeană',
          theme: 'Analiza mobilității și reflecție asupra experiențelor de învățare · Atelier despre drepturile omului, egalitatea de șanse și combaterea traficului de ființe umane' },
        { month: 15, start: '2027-07-15', end: '2027-08-14', period: '15 iulie – 14 august 2027',
          activity: 'Evaluarea impactului proiectelor tinerilor',
          theme: 'Drepturile omului, egalitatea de șanse și combaterea traficului de persoane · Pregătirea Youthpass' },
        { month: 16, start: '2027-08-15', end: '2027-09-14', period: '15 august – 14 septembrie 2027',
          activity: 'Evaluare finală și planificarea continuării' },
        { month: 17, start: '2027-09-15', end: '2027-10-14', period: '15 septembrie – 14 octombrie 2027',
          activity: 'Diseminarea și arhivarea rezultatelor' },
        { month: 18, start: '2027-11-15', end: '2027-12-14', period: '15 noiembrie – 14 decembrie 2027',
          activity: 'Evaluarea finală și evenimentul de închidere' }
    ],

    // Sfaturile lui Spark (apar când apeși pe el, pe prima pagină).
    // href: 'signup' trimite la formularul de înscriere.
    sparkTips: [
        { ro: 'Salut! Sunt Spark. Apasă pe mine oricând pentru un sfat!', en: 'Hi! I\'m Spark. Tap me anytime for a tip!' },
        { ro: 'Ai între 13 și 21 de ani? Fă echipă cu noi! Apasă pe „GO!”', en: 'Aged 13 to 21? Team up with us! Hit “GO!”', href: 'signup' },
        { ro: 'Vezi ce urmează în Calendar, ca să nu ratezi următoarea întâlnire!', en: 'Check the Calendar so you don\'t miss the next meetup!', href: 'calendar.html' },
        { ro: 'Citește noutățile: Caravana noastră a trecut prin liceele din Vrancea!', en: 'Read the news: our Caravan toured the high schools of Vrancea!', href: 'noutati.html' },
        { ro: 'Cauți ceva anume? Apasă pe lupă sau tasta „/” ca să cauți pe site.', en: 'Looking for something? Hit the magnifier or the “/” key to search the site.' },
        { ro: 'Ai o idee pentru orașul tău? Scrie-ne pe pagina de Contact!', en: 'Got an idea for your town? Tell us on the Contact page!', href: 'contact.html' },
        { ro: 'Urmărește-ne pe Instagram: @tineretinreactiune', en: 'Follow us on Instagram: @tineretinreactiune', href: 'https://instagram.com/tineretinreactiune' },
        { ro: 'Poți instala site-ul ca aplicație pe telefon!', en: 'You can install this site as an app on your phone!' },
        { ro: 'Vocea ta contează. Implică-te!', en: 'Your voice matters. Get involved!' }
    ]
};

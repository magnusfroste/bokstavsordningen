/* data.js – Bokstavsordningen. Alla repliker som appen säger står ordagrant här,
   så att gen_ljud.py kan spela in exakt de meningarna. */
window.BO = {
  fraser: {
    start: 'Bokstavsordningen. Tryck på orden så att de står i bokstavsordning.',
    n1: 'Nivå ett. Orden börjar på olika bokstäver.',
    n2: 'Nivå två. Nu börjar alla ord på samma bokstav. Titta på andra bokstaven.',
    n3: 'Nivå tre. Fyra ord. Å, ä och ö kommer efter z.',
    ratt: 'Rätt! Ordet står på sin plats.',
    fel1: 'Inte den. Vilket ord kommer först?',
    fel2: 'Titta på första bokstaven. Det här ordet kommer först nu.',
    n1klar: 'Nivå ett är klar!',
    n2klar: 'Nivå två är klar!',
    n3klar: 'Nivå tre är klar!',
    alla: 'Alla nivåer är klara! Du kan bokstavsordningen.',
    klart: 'Hela hyllan är klar!',
    igen: 'Spela igen'
  },
  rundor: [
    { niva: 1, ord: ['sol', 'apa', 'bi'], forklaring: 'Ordningen blir apa, bi, sol. a kommer före b, och b före s.' },
    { niva: 1, ord: ['hund', 'glass', 'bok'], forklaring: 'Ordningen blir bok, glass, hund. b kommer före g, och g före h.' },
    { niva: 1, ord: ['tåg', 'katt', 'mus'], forklaring: 'Ordningen blir katt, mus, tåg. k kommer före m, och m före t.' },
    { niva: 1, ord: ['ros', 'lamm', 'fisk'], forklaring: 'Ordningen blir fisk, lamm, ros. f kommer före l, och l före r.' },
    { niva: 1, ord: ['ljus', 'buss', 'häst'], forklaring: 'Ordningen blir buss, häst, ljus. b kommer före h, och h före l.' },

    { niva: 2, ord: ['burk', 'bil', 'boll'], forklaring: 'Alla börjar på b. Då tittar vi på andra bokstaven: bil, boll, burk.' },
    { niva: 2, ord: ['får', 'fil', 'fot'], forklaring: 'Alla börjar på f. Andra bokstaven avgör: fil, fot, får.' },
    { niva: 2, ord: ['häst', 'hage', 'hatt'], forklaring: 'Alla börjar på h. Då blir ordningen hage, hatt, häst.' },
    { niva: 2, ord: ['ljus', 'lampa', 'lejon'], forklaring: 'Alla börjar på l. Andra bokstaven avgör: lampa, lejon, ljus.' },
    { niva: 2, ord: ['mus', 'moln', 'morot'], forklaring: 'Alla börjar på m. Då blir ordningen moln, morot, mus.' },

    { niva: 3, ord: ['örn', 'zebra', 'ål', 'äpple'], forklaring: 'Ordningen blir zebra, ål, äpple, örn. Å, ä och ö kommer sist i alfabetet.' },
    { niva: 3, ord: ['älg', 'citron', 'åsna', 'zebra'], forklaring: 'Ordningen blir citron, zebra, åsna, älg. Å, ä och ö kommer efter z.' },
    { niva: 3, ord: ['äpple', 'apelsin', 'ödla', 'banan'], forklaring: 'Ordningen blir apelsin, banan, äpple, ödla. Å, ä och ö kommer efter z.' },
    { niva: 3, ord: ['ödla', 'glass', 'älg', 'åska'], forklaring: 'Ordningen blir glass, åska, älg, ödla. Å, ä och ö kommer efter z.' },
    { niva: 3, ord: ['ägg', 'tåg', 'öga', 'zebra'], forklaring: 'Ordningen blir tåg, zebra, ägg, öga. Å, ä och ö kommer efter z.' }
  ]
};

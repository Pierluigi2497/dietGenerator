export const MEALS_DATABASE = {
  pranzo: [
    // PASTA (15 piatti)
    { name: 'Pasta al pomodoro', calories: 850, protein: 28, mainIngredient: 'pasta', ingredients: ['pasta 180g', 'pomodoro 300g', 'basilico', 'olio EVO 30ml'] },
    { name: 'Pasta aglio olio peperoncino', calories: 880, protein: 26, mainIngredient: 'pasta', ingredients: ['pasta 180g', 'aglio', 'peperoncino', 'olio EVO 40ml'] },
    { name: 'Pasta al pesto', calories: 980, protein: 32, mainIngredient: 'pasta', ingredients: ['pasta 180g', 'pesto 70g', 'patate 150g'] },
    { name: 'Pasta carbonara', calories: 980, protein: 38, mainIngredient: 'pasta', ingredients: ['pasta 180g', 'guanciale 100g', 'uova 3', 'pecorino 50g'] },
    { name: 'Pasta amatriciana', calories: 920, protein: 30, mainIngredient: 'pasta', ingredients: ['pasta 180g', 'guanciale 80g', 'pomodoro 250g', 'pecorino 40g'] },
    { name: 'Pasta cacio e pepe', calories: 900, protein: 32, mainIngredient: 'pasta', ingredients: ['pasta 180g', 'pecorino 70g', 'pepe nero'] },
    { name: 'Pasta alla gricia', calories: 920, protein: 32, mainIngredient: 'pasta', ingredients: ['pasta 180g', 'guanciale 90g', 'pecorino 60g'] },
    { name: 'Pasta al ragù', calories: 920, protein: 32, mainIngredient: 'pasta', ingredients: ['pasta 180g', 'ragù 250g', 'parmigiano 30g'] },
    { name: 'Pasta con broccoli', calories: 920, protein: 32, mainIngredient: 'pasta', ingredients: ['pasta 180g', 'broccoli 250g', 'aglio', 'olio EVO 30ml'] },
    { name: 'Pasta e fagioli', calories: 920, protein: 32, mainIngredient: 'pasta', ingredients: ['pasta 120g', 'fagioli 200g', 'pomodoro 150g'] },
    { name: 'Pasta e ceci', calories: 920, protein: 32, mainIngredient: 'pasta', ingredients: ['pasta 120g', 'ceci 250g', 'rosmarino'] },
    { name: 'Pasta e lenticchie', calories: 920, protein: 32, mainIngredient: 'pasta', ingredients: ['pasta 120g', 'lenticchie 250g', 'pomodoro 150g'] },
    { name: 'Pasta con zucchine', calories: 920, protein: 32, mainIngredient: 'pasta', ingredients: ['pasta 180g', 'zucchine 250g', 'parmigiano 40g'] },
    { name: 'Pasta pomodoro e mozzarella', calories: 920, protein: 35, mainIngredient: 'pasta', ingredients: ['pasta 180g', 'pomodoro 250g', 'mozzarella 100g', 'basilico'] },
    { name: 'Pasta al burro e salvia', calories: 850, protein: 28, mainIngredient: 'pasta', ingredients: ['pasta 180g', 'burro 40g', 'salvia', 'parmigiano 30g'] },

    // RISO (8 piatti)
    { name: 'Riso al pomodoro', calories: 920, protein: 30, mainIngredient: 'riso', ingredients: ['riso 160g', 'pomodoro 300g', 'basilico', 'parmigiano 40g'] },
    { name: 'Risotto alla parmigiana', calories: 950, protein: 30, mainIngredient: 'riso', ingredients: ['riso 180g', 'brodo', 'parmigiano 60g', 'burro 20g'] },
    { name: 'Risotto ai carciofi', calories: 950, protein: 30, mainIngredient: 'riso', ingredients: ['riso 180g', 'carciofi 250g', 'parmigiano 40g'] },
    { name: 'Risotto agli asparagi', calories: 930, protein: 30, mainIngredient: 'riso', ingredients: ['riso 180g', 'asparagi 250g', 'parmigiano 40g'] },
    { name: 'Risotto al limone', calories: 930, protein: 30, mainIngredient: 'riso', ingredients: ['riso 180g', 'limone', 'parmigiano 40g'] },
    { name: 'Risotto alla zucca', calories: 930, protein: 30, mainIngredient: 'riso', ingredients: ['riso 180g', 'zucca 300g', 'parmigiano 40g'] },
    { name: 'Riso con zucchine', calories: 920, protein: 32, mainIngredient: 'riso', ingredients: ['riso 160g', 'zucchine 200g', 'parmigiano 50g'] },
    { name: 'Riso in bianco con parmigiano', calories: 900, protein: 30, mainIngredient: 'riso', ingredients: ['riso 180g', 'burro 30g', 'parmigiano 50g'] },

    // POLLO (6 piatti)
    { name: 'Petto di pollo grigliato + riso', calories: 850, protein: 65, mainIngredient: 'pollo', ingredients: ['pollo 250g', 'riso 120g', 'limone'] },
    { name: 'Pollo al limone + patate', calories: 920, protein: 62, mainIngredient: 'pollo', ingredients: ['pollo 250g', 'limone', 'patate 200g'] },
    { name: 'Pollo alle olive', calories: 880, protein: 60, mainIngredient: 'pollo', ingredients: ['pollo 250g', 'olive 80g', 'pomodorini 150g'] },
    { name: 'Pollo arrosto + insalata', calories: 850, protein: 62, mainIngredient: 'pollo', ingredients: ['pollo 280g', 'insalata 150g', 'olio EVO'] },
    { name: 'Pollo in padella + verdure', calories: 900, protein: 60, mainIngredient: 'pollo', ingredients: ['pollo 250g', 'zucchine 150g', 'peperoni 100g'] },
    { name: 'Scaloppine di pollo + insalata', calories: 850, protein: 58, mainIngredient: 'pollo', ingredients: ['pollo 250g', 'farina', 'limone', 'insalata 150g'] },

    // PESCE (5 piatti)
    { name: 'Salmone al forno + patate', calories: 900, protein: 55, mainIngredient: 'salmone', ingredients: ['salmone 220g', 'patate 200g', 'limone'] },
    { name: 'Orata al forno + contorno', calories: 880, protein: 52, mainIngredient: 'pesce', ingredients: ['orata 250g', 'patate 180g', 'pomodorini 100g'] },
    { name: 'Branzino al forno + verdure', calories: 850, protein: 54, mainIngredient: 'pesce', ingredients: ['branzino 250g', 'zucchine 150g', 'limone'] },
    { name: 'Pesce spada alla griglia', calories: 900, protein: 56, mainIngredient: 'pesce', ingredients: ['pesce spada 250g', 'limone', 'insalata 150g'] },
    { name: 'Merluzzo al forno + patate', calories: 850, protein: 50, mainIngredient: 'pesce', ingredients: ['merluzzo 250g', 'patate 200g', 'prezzemolo'] },

    // TACCHINO/MANZO (4 piatti)
    { name: 'Tacchino ai ferri + insalata', calories: 880, protein: 60, mainIngredient: 'tacchino', ingredients: ['tacchino 280g', 'insalata 150g', 'limone'] },
    { name: 'Bistecca di manzo + insalata', calories: 920, protein: 65, mainIngredient: 'manzo', ingredients: ['manzo 250g', 'rucola 80g', 'olio EVO'] },
    { name: 'Hamburger di manzo + patate', calories: 950, protein: 62, mainIngredient: 'manzo', ingredients: ['manzo 250g', 'pane 80g', 'patate 150g'] },
    { name: 'Fettine di vitello + limone', calories: 850, protein: 58, mainIngredient: 'manzo', ingredients: ['vitello 250g', 'limone', 'prezzemolo'] },

    // UOVA (4 piatti)
    { name: 'Frittata semplice + pane', calories: 850, protein: 48, mainIngredient: 'uova', ingredients: ['uova 4', 'parmigiano 40g', 'pane 80g'] },
    { name: 'Frittata con zucchine', calories: 900, protein: 40, mainIngredient: 'uova', ingredients: ['uova 4', 'zucchine 250g', 'parmigiano 40g'] },
    { name: 'Frittata di patate', calories: 900, protein: 40, mainIngredient: 'uova', ingredients: ['uova 4', 'patate 300g', 'cipolla'] },
    { name: 'Uova strapazzate + pane', calories: 800, protein: 38, mainIngredient: 'uova', ingredients: ['uova 3', 'pane 100g', 'burro 20g'] },

    // LEGUMI (3 piatti)
    { name: 'Zuppa di lenticchie + pane', calories: 900, protein: 34, mainIngredient: 'legumi', ingredients: ['lenticchie 300g', 'carote 100g', 'pane 100g'] },
    { name: 'Ceci in umido + pane', calories: 900, protein: 34, mainIngredient: 'legumi', ingredients: ['ceci 300g', 'pomodoro 200g', 'pane 100g'] },
    { name: 'Fagioli all\'uccelletto + pane', calories: 900, protein: 34, mainIngredient: 'legumi', ingredients: ['fagioli 300g', 'pomodoro 200g', 'pane 100g'] },
  ],

  cena: [
    // PESCE (10 piatti)
    { name: 'Orata al cartoccio + patate', calories: 1000, protein: 55, mainIngredient: 'pesce', ingredients: ['orata 300g', 'patate 200g', 'pomodorini 150g'] },
    { name: 'Branzino al forno + verdure', calories: 1000, protein: 55, mainIngredient: 'pesce', ingredients: ['branzino 300g', 'zucchine 150g', 'limone'] },
    { name: 'Salmone al forno + patate', calories: 1000, protein: 55, mainIngredient: 'salmone', ingredients: ['salmone 250g', 'patate 250g', 'aneto'] },
    { name: 'Sgombro al forno + contorno', calories: 1000, protein: 55, mainIngredient: 'pesce', ingredients: ['sgombro 250g', 'patate 200g', 'limone'] },
    { name: 'Pesce spada alla griglia', calories: 1000, protein: 56, mainIngredient: 'pesce', ingredients: ['pesce spada 280g', 'insalata 150g', 'limone'] },
    { name: 'Merluzzo al forno', calories: 950, protein: 52, mainIngredient: 'pesce', ingredients: ['merluzzo 280g', 'patate 200g', 'pomodoro'] },
    { name: 'Polpo con patate', calories: 1000, protein: 55, mainIngredient: 'pesce', ingredients: ['polpo 300g', 'patate 250g', 'prezzemolo'] },
    { name: 'Zuppa di pesce + pane', calories: 1000, protein: 55, mainIngredient: 'pesce', ingredients: ['pesce misto 350g', 'pomodoro 250g', 'pane 80g'] },
    { name: 'Trota al forno + verdure', calories: 950, protein: 50, mainIngredient: 'pesce', ingredients: ['trota 280g', 'verdure 200g', 'limone'] },
    { name: 'Nasello al vapore + patate', calories: 950, protein: 52, mainIngredient: 'pesce', ingredients: ['nasello 280g', 'patate 200g', 'limone'] },

    // POLLO (8 piatti)
    { name: 'Pollo al forno + patate', calories: 1100, protein: 65, mainIngredient: 'pollo', ingredients: ['pollo 280g', 'patate 250g', 'rosmarino'] },
    { name: 'Pollo alla cacciatora', calories: 1100, protein: 65, mainIngredient: 'pollo', ingredients: ['pollo 280g', 'pomodoro 200g', 'olive 60g'] },
    { name: 'Pollo al limone + insalata', calories: 1100, protein: 65, mainIngredient: 'pollo', ingredients: ['pollo 250g', 'limone', 'insalata 200g'] },
    { name: 'Pollo arrosto + verdure', calories: 1050, protein: 65, mainIngredient: 'pollo', ingredients: ['pollo 300g', 'carote 150g', 'patate 150g'] },
    { name: 'Petto di pollo ai ferri', calories: 1000, protein: 62, mainIngredient: 'pollo', ingredients: ['pollo 300g', 'insalata 150g', 'pane 80g'] },
    { name: 'Cosce di pollo al forno', calories: 1100, protein: 60, mainIngredient: 'pollo', ingredients: ['cosce pollo 350g', 'patate 200g'] },
    { name: 'Pollo con peperoni', calories: 1050, protein: 62, mainIngredient: 'pollo', ingredients: ['pollo 280g', 'peperoni 250g', 'pomodoro 150g'] },
    { name: 'Scaloppine di pollo + contorno', calories: 1000, protein: 60, mainIngredient: 'pollo', ingredients: ['pollo 280g', 'limone', 'insalata 150g'] },

    // MANZO (6 piatti)
    { name: 'Tagliata di manzo + rucola', calories: 1200, protein: 70, mainIngredient: 'manzo', ingredients: ['manzo 300g', 'rucola 100g', 'parmigiano 30g'] },
    { name: 'Bistecca alla griglia + patate', calories: 1150, protein: 68, mainIngredient: 'manzo', ingredients: ['manzo 300g', 'patate 200g', 'rosmarino'] },
    { name: 'Spezzatino di manzo', calories: 1100, protein: 65, mainIngredient: 'manzo', ingredients: ['manzo 280g', 'patate 200g', 'carote 150g'] },
    { name: 'Hamburger casalingo + patate', calories: 1150, protein: 62, mainIngredient: 'manzo', ingredients: ['manzo 280g', 'pane 100g', 'patate 180g'] },
    { name: 'Roast beef + insalata', calories: 1100, protein: 68, mainIngredient: 'manzo', ingredients: ['roast beef 300g', 'insalata 150g', 'rucola 80g'] },
    { name: 'Polpette al sugo', calories: 1100, protein: 60, mainIngredient: 'manzo', ingredients: ['polpette 280g', 'sugo 200g', 'pane 80g'] },

    // TACCHINO (4 piatti)
    { name: 'Tacchino arrosto + contorno', calories: 1080, protein: 68, mainIngredient: 'tacchino', ingredients: ['tacchino 320g', 'patate 200g', 'carote 150g'] },
    { name: 'Tacchino ai ferri + insalata', calories: 1000, protein: 64, mainIngredient: 'tacchino', ingredients: ['tacchino 300g', 'insalata 150g'] },
    { name: 'Fesa di tacchino + verdure', calories: 1050, protein: 66, mainIngredient: 'tacchino', ingredients: ['tacchino 300g', 'verdure grigliate 250g'] },
    { name: 'Scaloppine di tacchino', calories: 1000, protein: 62, mainIngredient: 'tacchino', ingredients: ['tacchino 280g', 'limone', 'pane 80g'] },

    // MAIALE (3 piatti)
    { name: 'Arrista di maiale + patate', calories: 1100, protein: 65, mainIngredient: 'maiale', ingredients: ['maiale 320g', 'patate 250g', 'rosmarino'] },
    { name: 'Braciole di maiale + contorno', calories: 1100, protein: 58, mainIngredient: 'maiale', ingredients: ['maiale 280g', 'patate 200g'] },
    { name: 'Lonza di maiale + verdure', calories: 1050, protein: 60, mainIngredient: 'maiale', ingredients: ['maiale 300g', 'verdure 200g'] },

    // PASTA (3 piatti per cena)
    { name: 'Pasta al forno', calories: 1150, protein: 48, mainIngredient: 'pasta', ingredients: ['pasta 200g', 'ragù 250g', 'mozzarella 100g'] },
    { name: 'Lasagne', calories: 1200, protein: 50, mainIngredient: 'pasta', ingredients: ['lasagne 250g', 'ragù 250g', 'besciamella 150g'] },
    { name: 'Pasta al ragù', calories: 1150, protein: 48, mainIngredient: 'pasta', ingredients: ['pasta 200g', 'ragù 250g', 'parmigiano 40g'] },

    // PIZZA (2 piatti)
    { name: 'Pizza margherita + insalata', calories: 1200, protein: 45, mainIngredient: 'pizza', ingredients: ['pizza 350g', 'mozzarella 150g', 'insalata 100g'] },
    { name: 'Pizza marinara + insalata', calories: 1150, protein: 40, mainIngredient: 'pizza', ingredients: ['pizza 350g', 'aglio', 'origano', 'insalata 100g'] },

    // UOVA (2 piatti)
    { name: 'Frittata grande + pane', calories: 950, protein: 45, mainIngredient: 'uova', ingredients: ['uova 5', 'verdure 200g', 'pane 100g'] },
    { name: 'Uova al tegamino + patate', calories: 900, protein: 40, mainIngredient: 'uova', ingredients: ['uova 4', 'patate 250g', 'pane 80g'] },

    // LEGUMI (2 piatti)
    { name: 'Zuppa di fagioli + pane', calories: 950, protein: 38, mainIngredient: 'legumi', ingredients: ['fagioli 350g', 'verdure 200g', 'pane 100g'] },
    { name: 'Lenticchie in umido + pane', calories: 950, protein: 38, mainIngredient: 'legumi', ingredients: ['lenticchie 350g', 'pomodoro 200g', 'pane 100g'] },
  ]
};

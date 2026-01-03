# 🍽️ Diet Planner Pro

Sistema intelligente di pianificazione alimentare per la massa muscolare.

## ✨ Caratteristiche

- 📊 **Calcolo automatico** delle calorie e proteine target
- 🎯 **Bilanciamento intelligente** degli ingredienti (max 3-4 occorrenze/settimana)
- 🚫 **Gestione ingredienti** da evitare con memoria persistente
- 👤 **Profilo personalizzabile** (età, peso, altezza, obiettivo)
- 📋 **Lista della spesa** automatica
- 💾 **Export HTML** stampabile della dieta settimanale
- 🎨 **Design moderno** stile Arch Linux/unixporn

## 🚀 Installazione

### Prerequisiti
```bash
node >= 18.0.0
npm >= 9.0.0
```

### Setup
```bash
# Clona il repository
git clone https://github.com/tuousername/diet-planner-pro.git
cd diet-planner-pro

# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev
```

L'applicazione sarà disponibile su `http://localhost:3000`

## 🛠️ Comandi Disponibili
```bash
npm run dev      # Avvia server di sviluppo
npm run build    # Build per produzione
npm run preview  # Anteprima build di produzione
```

## 📁 Struttura del Progetto
```
diet-planner-pro/
├── src/
│   ├── components/       # Componenti React
│   │   ├── Header.jsx
│   │   ├── ProfileCard.jsx
│   │   ├── SettingsPanel.jsx
│   │   ├── MealCard.jsx
│   │   ├── ShoppingList.jsx
│   │   └── ExportButton.jsx
│   ├── data/            # Database ricette
│   │   └── meals.js
│   ├── utils/           # Utility functions
│   │   ├── calculations.js
│   │   └── storage.js
│   ├── icons/           # Icone SVG
│   │   └── Icons.jsx
│   ├── styles/          # Stili CSS
│   │   └── animations.css
│   ├── App.jsx          # Componente principale
│   └── main.jsx         # Entry point
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎯 Utilizzo

1. **Configura il tuo profilo**: Clicca sull'icona modifica per inserire età, peso, altezza e obiettivo
2. **Aggiungi ingredienti da evitare**: Usa il pannello impostazioni (⚙️) per specificare allergie o preferenze
3. **Genera la dieta**: Clicca su "Genera Dieta Settimanale"
4. **Personalizza**: Usa l'icona 🔄 per rigenerare singoli pasti
5. **Esporta**: Clicca "Conferma ed Esporta HTML" per salvare la dieta

## 💡 Funzionalità Avanzate

- **Bilanciamento Automatico**: Ogni ingrediente principale (pasta, pollo, salmone, ecc.) appare max 3-4 volte/settimana
- **Memoria Persistente**: Le tue preferenze vengono salvate nel browser
- **Calcolo Preciso**: Formula Mifflin-St Jeor per BMR + fattore attività
- **Lista Spesa Intelligente**: Aggregazione automatica degli ingredienti

## 🎨 Personalizzazione

Le ricette sono in `src/data/meals.js` e possono essere facilmente modificate o ampliate.

## 📖 Ricette

Le ricette sono ispirate da:
- GialloZafferano
- Cookaround
- Altre fonti italiane di cucina

## 🤝 Contributi

I contributi sono benvenuti! Sentiti libero di aprire issue o pull request.

## 📝 Licenza

MIT License - vedi file LICENSE per dettagli

## 👨‍💻 Autore

Sviluppato con ❤️ per la community del fitness

## 🙏 Ringraziamenti

- Anthropic per Claude
- Community r/unixporn per l'ispirazione visiva
- Tutti i food blogger italiani per le ricette

---

**Nota**: Questo è uno strumento di supporto. Consulta sempre un nutrizionista professionista per piani alimentari personalizzati.

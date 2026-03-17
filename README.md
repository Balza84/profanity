# 🚫 Profanity Filter - Rilevatore di Parolacce

Applicazione web statica per il rilevamento di parolacce in più lingue (italiano e inglese) con algoritmi configurabili e preset predefiniti.

---

## 📋 Indice

1. [Caratteristiche](#caratteristiche)
2. [Come usare l'app](#come-usare-lapp)
3. [Preset disponibili](#preset-disponibili)
4. [Algoritmi](#algoritmi)
5. [Opzioni di configurazione](#opzioni-di-configurazione)
6. [Come configurare](#come-configurare)
7. [Deployment](#deployment)
8. [Struttura del progetto](#struttura-del-progetto)

---

## ✨ Caratteristiche

- ✅ **Multilingua**: Supporto per italiano e inglese
- ✅ **Algoritmi configurabili**: Trie, Aho-Corasick, Hybrid
- ✅ **Preset predefiniti**: Form Validation, Chat, General, Strict, Permissive, Custom
- ✅ **Opzioni avanzate**: Leet-speak, strict mode, partial words, context analysis
- ✅ **Dizionario italiano**: 150+ termini con varianti dialettali e leet-speak
- ✅ **Caching**: Ottimizzazione delle prestazioni
- ✅ **Interfaccia Bootstrap**: Responsive e moderna
- ✅ **Distribuibile**: Build statica con Vite, nessun server richiesto

---

## 🎯 Come usare l'app

### Interfaccia web

1. **Inserisci il testo** nella textarea centrale
2. **Seleziona un preset** dal menu a tendina (form-validation, chat, general, ecc.)
3. **Personalizza le opzioni** se necessario usando i checkbox
4. **Clicca "Controlla"** per analizzare il testo
5. **Visualizza i risultati**:
   - ✔️ Testo pulito (nessuna parolacca)
   - ⚠️ Testo sporco (con lista di parolacce rilevate, severità e versione pulita)

### Console debug

Durante il test, apri **F12 → Console** per vedere i log di debug:
- `📋 applyPreset("...")` - Quale preset è stato applicato
- `🔧 initializeFilter()` - Quale algoritmo è stato caricato
- `🔍 checkProfanity()` - Configurazione utilizzata durante il check
- `📊 Result` - Risultato del rilevamento

---

## 🎨 Preset disponibili

### 1️⃣ **Form Validation** (Default)
Ideale per validare form e input utente.

```javascript
{
  algorithm: "trie",
  leet: false,           // Non rileva leet-speak
  strict: false,         // Non richiede parola esatta
  partial: true,         // Rileva parolacce come parte di parole
  caseSensitive: false,  // Non sensibile a maiuscole
  contextAnalysis: true, // Analizza il contesto
  caching: true          // Abilita cache
}
```

**Quando usare**: Validazione di campi form, commenti, profili utente

---

### 2️⃣ **Chat**
Rigido per moderazione di chat e messaggi.

```javascript
{
  algorithm: "aho-corasick",
  leet: true,            // Rileva varianti leet (c4zzo, c@zz0)
  strict: false,
  partial: true,
  caseSensitive: false,
  contextAnalysis: true,
  caching: true
}
```

**Quando usare**: Moderazione di chat, forum, commenti pubblici

---

### 3️⃣ **General** (Generico)
Rilassato per uso generale.

```javascript
{
  algorithm: "aho-corasick",
  leet: true,
  strict: false,
  partial: false,        // NON rileva parolacce come parte di parole
  caseSensitive: false,
  contextAnalysis: false,
  caching: true
}
```

**Quando usare**: Filtri generici, priorità su falsi positivi minimali

---

### 4️⃣ **Strict** (Rigoroso)
Massima protezione contro parolacce.

```javascript
{
  algorithm: "aho-corasick",
  leet: true,
  strict: true,          // Richiede corrispondenza esatta
  partial: true,
  caseSensitive: false,
  contextAnalysis: true,
  caching: true
}
```

**Quando usare**: Ambienti per bambini, piattaforme sensibili

---

### 5️⃣ **Permissive** (Permissivo)
Minima protezione, solo parolacce esatte.

```javascript
{
  algorithm: "trie",
  leet: false,
  strict: true,
  partial: false,        // Solo parole complete esatte
  caseSensitive: false,
  contextAnalysis: false,
  caching: true
}
```

**Quando usare**: Quando vuoi minimizzare falsi positivi, spazi legali grigio

---

### 6️⃣ **Custom**
Crea la tua configurazione personalizzata.

- Seleziona manualmente quali opzioni attivare
- Il preset cambia automaticamente a "Custom" quando modifichi un checkbox
- Puoi salvare la tua configurazione preferita

---

## ⚙️ Algoritmi

### 🌳 **Trie**
- **Velocità**: ⚡⚡⚡ Molto veloce (~27K operazioni/sec per testi <500 char)
- **Precisione**: ⭐⭐ Buona per parole esatte
- **Leet-speak**: ⭐ Limitato
- **Partial matching**: ⭐⭐ Funziona ma meno affidabile
- **Uso**: Form validation, filtri semplici

```
Performance: Ottimo per operazioni frequenti
Limite: Meno affidabile con partial words complesse
```

---

### 🔗 **Aho-Corasick**
- **Velocità**: ⚡⚡ Veloce (~10K operazioni/sec)
- **Precisione**: ⭐⭐⭐ Eccellente
- **Leet-speak**: ⭐⭐⭐ Completo
- **Partial matching**: ⭐⭐⭐ Molto affidabile
- **Uso**: Chat, moderazione, contesti critici

```
Performance: Equilibrato tra velocità e precisione
Plus: Migliore per pattern complessi e varianti
```

---

### 🔀 **Hybrid**
- **Velocità**: ⚡⚡⚡ Molto veloce
- **Precisione**: ⭐⭐⭐ Molto buona
- **Leet-speak**: ⭐⭐⭐ Completo
- **Partial matching**: ⭐⭐⭐ Affidabile
- **Uso**: Bilanciamento tra velocità e accuratezza

```
Performance: Migliore equilibrio generale
Caso d'uso: Quando vuoi sia velocità che affidabilità
```

---

## 🎛️ Opzioni di configurazione

| Opzione | Descrizione | Effetto |
|---------|-------------|--------|
| **Leet-Speak** | Rileva varianti con numeri/simboli (c4zzo, c@zz0, m3rd4) | Aumenta falsi positivi ma cattura più tentate evasioni |
| **Strict Mode** | Richiede corrispondenza esatta della intera parola | Minori falsi positivi ma più evasioni |
| **Partial Words** | Rileva parolacce all'interno di altre parole (cazzociao) | Aumenta rilevamenti ma molti falsi positivi |
| **Case Sensitive** | Distingue maiuscole/minuscole | Quasi mai consigliato |
| **Context Analysis** | Analizza il contesto circostante | Migliora accuratezza, leggermente più lento |
| **Caching** | Memorizza risultati precedenti | Favorisce performance con testi ripetuti |

---

## 🔧 Come configurare

### Modalità UI (Interfaccia Web)

1. **Seleziona un preset** dal menu "Seleziona preset"
2. **Personalizza le opzioni** abilitando/disabilitando i checkbox
3. **Cambia algoritmo** dal menu "Seleziona algoritmo" (se necessario)
4. **Il preset automaticamente passa a "Custom"** quando modifichi le opzioni

### Modalità Codice

Modifica `src/main.js` per cambiare i preset predefiniti:

```javascript
const presets = {
  "form-validation": {
    algorithm: "trie",        // ← Cambia algoritmo qui
    leet: false,              // ← Abilita/disabilita leet-speak
    strict: false,
    partial: true,            // ← Abilita/disabilita partial words
    caseSensitive: false,
    contextAnalysis: true,
    caching: true,
  },
  // ... altri preset
};
```

### Aggiungere un nuovo preset

1. Apri `src/main.js`
2. Aggiungi un nuovo oggetto in `const presets = { ... }`:

```javascript
"my-preset": {
  algorithm: "aho-corasick",
  leet: true,
  strict: false,
  partial: true,
  caseSensitive: false,
  contextAnalysis: true,
  caching: true,
},
```

3. Il nuovo preset apparirà automaticamente nel menu

### Aggiungere parolacce italiane

1. Apri `src/dictionaries/it-IT.json`
2. Aggiungi nuovi termini all'array:

```json
{
  "it-IT": [
    "parolaccia1",
    "parolaccia2",
    "variante_leet_c4zz0",
    ...
  ]
}
```

3. Ricompila: `npm run build`

---

## 🚀 Deployment

### Compilare per production

```bash
npm run build
```

Genera cartella `dist/` pronta per il deployment.

### Distribuire su server web

**Opzione 1: Su una sottocartella (es. `miosito.com/allprofanity/`)**

Il progetto è già configurato per questo! La config `vite.config.js` ha:
```javascript
base: "/allprofanity/"
```

Carica semplicemente i file da `dist/` nella cartella `/allprofanity/` del tuo web server.

**Opzione 2: Sulla radice (es. `profanity-checker.com/`)**

Modifica `vite.config.js`:
```javascript
export default defineConfig({
  base: "/",  // ← Cambia qui
  // ...
});
```

Poi ricompila: `npm run build`

### Testare localmente

```bash
npm run dev
```

Apre automaticamente `http://localhost:5173`

---

## 📁 Struttura del progetto

```
profanity/
├── src/
│   ├── main.js                    # Logica principale, preset, event listeners
│   └── dictionaries/
│       └── it-IT.json             # Dizionario italiano professionalità ~150 termini
├── index.html                     # Interfaccia HTML + Bootstrap CSS
├── vite.config.js                 # Configurazione Vite (build, base path)
├── package.json                   # Dipendenze (allprofanity, vite, ecc)
├── dist/                          # Build production (generato da npm run build)
│   ├── index.html
│   ├── assets/
│   │   └── index-*.js
│   └── ...
├── README.md                      # Questo file
└── .gitignore                     # File da escludere da git
```

### File principali

- **`src/main.js`** (~ 250 righe)
  - Inizializzazione AllProfanity
  - Definizione preset
  - Funzioni di configurazione
  - Event listeners per UI

- **`src/dictionaries/it-IT.json`** (~ 150+ termini)
  - Array di parolacce italiane
  - Include varianti leet-speak
  - Include varianti dialettali

- **`index.html`** (~ 120 righe)
  - Form textarea
  - Menu preset
  - Menu algoritmi
  - 6 checkbox opzioni
  - Bottoni check/clear
  - Risultati dinamici

---

## 🔍 Debugging

### Via Console Browser (F12)

I log debug mostrano:

```
📋 applyPreset("form-validation") called
   Preset algorithm: trie, Current algorithm: trie
   ℹ️ Algorithm already matches, skipping re-initialization

🔍 checkProfanity() - Algorithm: trie, Config: {
  enableLeetSpeak: false,
  strictMode: false,
  detectPartialWords: true,
  caseSensitive: false
}

📊 Result: {
  hasProfanity: true,
  detectedWords: ["parolaccia"],
  cleanedText: "testo ******* pulito",
  severity: "medium"
}
```

### Test cases comuni

| Testo | Preset | Risultato atteso |
|-------|--------|------------------|
| "cazzociao" | form-validation | Rilevato (partial: true) |
| "c4zzo" | chat | Rilevato (leet: true) |
| "cazzo di furia" | strict | Rilevato (context analysis) |
| "nonricevonulla" | permissive | NON rilevato (no partial) |

---

## 📦 Dipendenze

- **allprofanity** (^2.2.1) - Motore di rilevamento profanità
- **vite** (^8.0.0) - Bundler e dev server
- **bootstrap** (5.3.0) - CSS framework CDN

---

## 📝 Note tecniche

1. **AllProfanity** supporta 3 algoritmi:
   - `trie` - Veloce ma meno preciso
   - `aho-corasick` - Preciso, migliore per leet-speak
   - `hybrid` - Bilanciamento

2. **Leet-speak detection**: Basato su mapping automatico della libreria, potenziato dal dizionario

3. **Caching**: Migliora performance per testi ripetuti, può aumentare memoria

4. **Context analysis**: Analizza parole circostanti, falsi positivi ridotti ma +overhead

---

## 🎓 Esempi di utilizzo

### Esempio 1: Validazione form

```javascript
// Usa preset "form-validation"
// Cattura parolacce anche come parte di parole
// Es: "cazzociao" → rilevato
```

### Esempio 2: Moderazione chat

```javascript
// Usa preset "chat"
// Rileva anche varianti leet-speak
// Es: "c4zzo", "c@zz0", "str0nzi" → rilevati
```

### Esempio 3: Massima protezione

```javascript
// Usa preset "strict"
// Analizza anche il contesto
// Es: "porco dio" → rilevato per contesto, non solo parolacce
```

### Esempio 4: Minime false positives

```javascript
// Usa preset "permissive"
// Solo parolacce esatte, senza varianti
// Es: "cazzo" rilevato, "cazzociao" NO
```

---

## 🆘 Troubleshooting

| Problema | Soluzione |
|----------|-----------|
| Parolaccia non rilevata | Controlla: algoritmo attivo, opzioni (soprattutto `partial`), è nel dizionario? |
| Troppe false positives | Usa preset "permissive" o disabilita "partial words" |
| App lenta | Abilita "caching", usa algoritmo "trie", riduci lunghezza testo |
| Variante leet-speak non rilevata | Controlla: `leet` abilitato, algoritmo "aho-corasick" migliore, aggiungi a dizionario |

---

## 📄 Licenza & Crediti

- **AllProfanity**: https://www.npmjs.com/package/allprofanity
- **Bootstrap**: https://getbootstrap.com
- **Vite**: https://vitejs.dev

---

**Ultima modifica**: Marzo 2026

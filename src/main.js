import { AllProfanity } from "allprofanity";
import italianDict from "./dictionaries/it-IT.json";

let filter;
let currentAlgorithm = "aho-corasick";

// Preset predefiniti per diversi use case
const presets = {
  "form-validation": {
    algorithm: "trie",
    leet: false,
    strict: false,
    partial: true,
    caseSensitive: false,
    contextAnalysis: true,
    caching: true,
  },
  chat: {
    algorithm: "aho-corasick",
    leet: true,
    strict: false,
    partial: true,
    caseSensitive: false,
    contextAnalysis: true,
    caching: true,
  },
  general: {
    algorithm: "aho-corasick",
    leet: true,
    strict: false,
    partial: false,
    caseSensitive: false,
    contextAnalysis: false,
    caching: true,
  },
  strict: {
    algorithm: "aho-corasick",
    leet: true,
    strict: true,
    partial: true,
    caseSensitive: false,
    contextAnalysis: true,
    caching: true,
  },
  permissive: {
    algorithm: "trie",
    leet: false,
    strict: true,
    partial: false,
    caseSensitive: false,
    contextAnalysis: false,
    caching: true,
  },
};

function initializeFilter(algorithm = "aho-corasick") {
  currentAlgorithm = algorithm;
  console.log(`🔧 initializeFilter() called with algorithm: ${algorithm}`);
  filter = new AllProfanity({
    algorithm: {
      matching: algorithm,
      useBloomFilter: true,
    },
    performance: { enableCaching: true },
    profanityDetection: {
      enableLeetSpeak: true,
      caseSensitive: false,
    },
  });
  console.log(`✅ Filter initialized with algorithm: ${algorithm}`);

  // Carica English
  filter.loadLanguage("english");

  // Carica dizionario italiano dal file JSON
  filter.loadCustomDictionary("italian", italianDict["it-IT"]);
  filter.loadLanguage("italian");
}

function checkProfanity(text, options) {
  if (!filter) {
    console.log(`⚠️ Filter not initialized, calling initializeFilter()`);
    initializeFilter();
  }

  // Prepara tutta la configurazione
  const config = {
    enableLeetSpeak: options.leet,
    strictMode: options.strict,
    detectPartialWords: options.partial,
    caseSensitive: options.caseSensitive,
  };

  console.log(
    `🔍 checkProfanity() - Algorithm: ${currentAlgorithm}, Config:`,
    config,
  );

  // Usa una sola chiamata updateConfig()
  filter.updateConfig(config);

  const result = filter.detect(text);

  console.log(`📊 Result:`, result);

  return {
    hasProfanity: result.hasProfanity,
    cleanedText: result.cleanedText,
    detectedWords: result.detectedWords,
    severity: result.severity,
  };
}

function applyPreset(presetName) {
  const preset = presets[presetName] || presets["form-validation"];
  console.log(`📋 applyPreset("${presetName}") called`);
  console.log(
    `   Preset algorithm: ${preset.algorithm}, Current algorithm: ${currentAlgorithm}`,
  );

  // Cambia algoritmo se diverso
  if (preset.algorithm !== currentAlgorithm) {
    console.log(
      `   ⚡ Algorithm changed detected! Calling initializeFilter("${preset.algorithm}")`,
    );
    initializeFilter(preset.algorithm);
    document.getElementById("algorithm").value = preset.algorithm;
  } else {
    console.log(`   ℹ️ Algorithm already matches, skipping re-initialization`);
  }

  // Aggiorna i checkbox
  leetCheckbox.checked = preset.leet;
  strictCheckbox.checked = preset.strict;
  partialCheckbox.checked = preset.partial;
  caseSensitiveCheckbox.checked = preset.caseSensitive;
  contextAnalysisCheckbox.checked = preset.contextAnalysis;
  cachingCheckbox.checked = preset.caching;

  // Pulisci risultati
  resultBox.style.display = "none";
}

// DOM
const textBox = document.getElementById("text");
const resultBox = document.getElementById("result");
const checkBtn = document.getElementById("check-btn");
const clearBtn = document.getElementById("clear-btn");
const presetSelect = document.getElementById("preset");
const algorithmSelect = document.getElementById("algorithm");
const leetCheckbox = document.getElementById("leet");
const strictCheckbox = document.getElementById("strict");
const partialCheckbox = document.getElementById("partial");
const caseSensitiveCheckbox = document.getElementById("caseSensitive");
const contextAnalysisCheckbox = document.getElementById("contextAnalysis");
const cachingCheckbox = document.getElementById("caching");

// Inizializza con preset form-validation
applyPreset("form-validation");
presetSelect.value = "form-validation";

// Evento cambio preset
presetSelect.addEventListener("change", (e) => {
  if (e.target.value !== "custom") {
    applyPreset(e.target.value);
  }
});

// Evento cambio algoritmo - cambia il preset a "custom"
algorithmSelect.addEventListener("change", (e) => {
  initializeFilter(e.target.value);
  presetSelect.value = "custom";
});

// Evento cambio checkbox - cambia il preset a "custom"
[
  leetCheckbox,
  strictCheckbox,
  partialCheckbox,
  caseSensitiveCheckbox,
  contextAnalysisCheckbox,
  cachingCheckbox,
].forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    presetSelect.value = "custom";
  });
});

// Evento click su "Controlla"
checkBtn.addEventListener("click", () => {
  const text = textBox.value.trim();

  if (!text) {
    resultBox.style.display = "none";
    return;
  }

  // Usa SEMPRE i checkbox attuali
  const options = {
    leet: leetCheckbox.checked,
    strict: strictCheckbox.checked,
    partial: partialCheckbox.checked,
    caseSensitive: caseSensitiveCheckbox.checked,
    contextAnalysis: contextAnalysisCheckbox.checked,
    caching: cachingCheckbox.checked,
  };

  const { hasProfanity, cleanedText, detectedWords, severity } = checkProfanity(
    text,
    options,
  );

  resultBox.style.display = "block";

  if (!hasProfanity) {
    resultBox.className = "result clean";
    resultBox.innerHTML = "<strong>✔️ Testo pulito!</strong>";
  } else {
    resultBox.className = "result dirty";
    resultBox.innerHTML = `
      <strong>⚠️ Testo sporco!</strong><br>
      Parole rilevate: <b>${
        detectedWords.length > 0 ? detectedWords.join(", ") : "..."
      }</b><br>
      Severità: <b>${severity || "N/A"}</b><br>
      Versione pulita: <pre style="background: #fff3cd; padding: 10px; border-radius: 4px;">${cleanedText}</pre>
    `;
  }
});

// Evento click su "Svuota"
clearBtn.addEventListener("click", () => {
  textBox.value = "";
  resultBox.style.display = "none";
  textBox.focus();
});

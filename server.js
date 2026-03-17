import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import profanity, { AllProfanity } from "allprofanity";

// Se vuoi usare un config file generato da "npx allprofanity"
// import config from "./allprofanity.config.json" assert { type: "json" };
// const filter = AllProfanity.fromConfig(config);

const filter = new AllProfanity({
  algorithm: { matching: "hybrid" },
  performance: { enableCaching: true },
});

filter.loadLanguage("english");

const app = express();
app.use(express.json());

// Serve la pagina HTML
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, "public")));

// Endpoint API per controllare il testo
app.post("/api/check", (req, res) => {
  const { text, options } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Missing text" });
  }

  // Aggiorna configurazione runtime
  filter.updateConfig({
    enableLeetSpeak: options.enableLeet,
    strictMode: options.strictMode,
    detectPartialWords: options.detectPartial,
  });

  const result = filter.detect(text);

  res.json({
    clean: !result.hasProfanity,
    detected: result.detectedWords,
    severity: result.severity,
    cleanedText: result.cleanedText,
  });
});

app.listen(3000, () => {
  console.log("Server avviato su http://localhost:3000");
});

// Importer les bibliothèques nécessaires
require('dotenv').config(); // Pour charger la clé API depuis le fichier .env
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Accéder à votre clé API via process.env
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

async function run() {
  // Choisir le modèle
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash"});

  // Le prompt : donnez une personnalité à votre agent !
  const prompt = "Tu es un avocat.";

  console.log("Envoi du prompt à l'IA...");
  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  console.log("--- Réponse de l'Agent Avocat ---");
  console.log(text);
  console.log("-----------------------------------------");
}

run();


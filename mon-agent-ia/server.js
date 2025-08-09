require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const port = 3000;

// Middleware
app.use(cors()); // Autorise les requêtes cross-origin
app.use(express.json()); // Permet au serveur de comprendre le JSON

// Initialisation de Gemini
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// ... (début du fichier identique)
app.post('/chat', async (req, res) => {
  try {
    // Maintenant, le frontend envoie tout l'historique
    const history = req.body.history; 
    if (!history || history.length === 0) {
      return res.status(400).json({ error: 'History is required' });
    }

    // Démarrer une session de chat avec l'historique
    const chat = model.startChat({ history: history });
    const lastMessage = history[history.length-1].parts[0].text; // Le dernier message de l'utilisateur

    const result = await chat.sendMessage(lastMessage);
    const response = result.response;
    const text = response.text();
    
    res.json({ reply: text });

  } catch (error) {
  }
});
// La route principale de notre API
app.post('/chat', async (req, res) => {
  try {
    const userMessage = req.body.message;
    if (!userMessage) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const prompt = `Tu es un assistant utile. Réponds à la question suivante : ${userMessage}`;
    

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    res.json({ reply: text });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
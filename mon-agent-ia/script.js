const chatbox = document.getElementById('chatbox');
const userInput = document.getElementById('userInput');
let conversationHistory = []; // On stocke l'historique ici


async function sendMessage() {
    const message = userInput.value;
    if (!message) return;

    // Afficher le message de l'utilisateur
    chatbox.innerHTML += `<p><strong>Vous :</strong> ${message}</p>`;
    userInput.value = '';

    // Appeler notre backend
    conversationHistory.push({ role: "user", parts: [{ text: message }] });
    const response = await fetch('http://localhost:3000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // On envoie tout l'historique
        body: JSON.stringify({ history: conversationHistory }), 
    });

    const data = await response.json();
    const reply = data.reply;

    // Afficher la réponse de l'IA
    chatbox.innerHTML += `<p><strong>Martini IA :</strong> ${reply}</p>`;
    chatbox.scrollTop = chatbox.scrollHeight; // Scroller vers le bas

    // ... (début du fichier identique)


}
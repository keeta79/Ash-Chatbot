const chatWindow = document.getElementById('chatWindow');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');

function appendMessage(text, type) {
  const msgDiv = document.createElement('div');
  msgDiv.classList.add('message', type);
  msgDiv.textContent = text;
  chatWindow.appendChild(msgDiv);
  chatWindow.scrollTop = chatWindow.scrollHeight; 
}

function botReply(userText) {
  userText = userText.toLowerCase(); 
  let reply = "";

  
  if (userText.includes("hello") || userText.includes("hi")) {
    reply = "Hey there! 👋 I'm Ash, your chatbot!";
  } else if (userText.includes("how are you")) {
    reply = "I’m doing great 🤖✨ Thanks for asking!";
  } else if (userText.includes("time")) {
    const now = new Date();
    reply = `The current time is ${now.toLocaleTimeString()}`;
  } else if (userText.includes("date")) {
    const today = new Date();
    reply = `Today's date is ${today.toLocaleDateString()}`;
  } else if (userText.includes("joke")) {
    const jokes = [
      "Why don’t scientists trust atoms? Because they make up everything!",
      "I'm reading a book about anti-gravity. It's impossible to put down!",
      "Why did the computer go to the doctor? Because it caught a virus!"
    ];
    reply = jokes[Math.floor(Math.random() * jokes.length)];
  } else if (userText.includes("who made you")) {
    reply = "I was created by Keeta 🫶🔥";
  } else {
    
    reply = "Hmm 🤔 I don't know that yet, but I'm learning every day!";
  }

  
  setTimeout(() => appendMessage(reply, 'incoming'), 1000);
}

sendBtn.addEventListener('click', () => {
  const text = messageInput.value.trim();
  if (text === "") return;
  appendMessage(text, 'outgoing');
  messageInput.value = "";
  botReply(text);
});

messageInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') {
    sendBtn.click();
    e.preventDefault();
  }
});

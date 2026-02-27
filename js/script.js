const responses = {
    'hello': 'Hi! How are you today?',
    'bye': 'Goodbye now!',
    'how are you': 'I am quite fine thanks for asking, what else do you need?',
    'what': 'I can respond basic questions',
    'what can you do': 'I can respond basic questions',
    'what time is it': 'Hammer Time',
    'who are you': 'The Chatbot',
    'are you smarter than a 5th grader': 'Perhaps not but I can do a lenny face ( ͡° ͜ʖ ͡°)',
    'help': 'Here are the available questions: hello, bye, how are you, what can you do, what time is it, who are you. Hope this helps :)',
};

const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const messagesDiv = document.getElementById('messages');

chatForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const userMessage = userInput.value.trim();
    if (userMessage === '') return;

    // Add user message
    const userDiv = document.createElement('div');
    userDiv.className = 'message user';
    userDiv.textContent = userMessage;
    messagesDiv.appendChild(userDiv);

    // Get bot response
    const lowerMessage = userMessage.toLowerCase();
    const botResponse = responses[lowerMessage] || 'Sorry, I dont understand that. Try "help".';

    // Add bot message
    const botDiv = document.createElement('div');
    botDiv.className = 'message bot';
    botDiv.textContent = botResponse;
    messagesDiv.appendChild(botDiv);

    
    // clear the input 
    userInput.value = '';
});
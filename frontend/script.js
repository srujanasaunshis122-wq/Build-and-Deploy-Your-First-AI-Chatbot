// Conversation history (full context)
const messages = [];

const chatDisplay = document.getElementById('chatDisplay');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');

/**
 * Render a message bubble in the chat display
 */
function renderMessage(role, content) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', role);
    messageDiv.textContent = content;
    chatDisplay.appendChild(messageDiv);
    
    // Auto-scroll to bottom
    chatDisplay.scrollTop = chatDisplay.scrollHeight;
}

// Backend API URL - will use localhost in development, or relative/custom URL in deployment
const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:'
    ? 'http://localhost:3000'
    : '';

/**
 * Handle sending the message
 */
async function sendMessage() {
    const text = messageInput.value.trim();
    if (!text) return;

    // 1. Add user message to state
    messages.push({ role: "user", content: text });

    // 2. Render user bubble
    renderMessage("user", text);

    // 3. Clear input & disable controls during request
    messageInput.value = "";
    messageInput.disabled = true;
    sendBtn.disabled = true;

    // 4. Temporary thinking indicator
    const loadingMessage = document.createElement('div');
    loadingMessage.classList.add('message', 'assistant');
    loadingMessage.textContent = "Thinking...";
    chatDisplay.appendChild(loadingMessage);
    chatDisplay.scrollTop = chatDisplay.scrollHeight;

    try {
        // Send full messages array for conversation context
        const response = await fetch(`${API_BASE_URL}/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ messages })
        });

        const data = await response.json();
        chatDisplay.removeChild(loadingMessage);

        if (response.ok && data.reply) {
            // Add assistant reply to conversation history
            messages.push({ role: "assistant", content: data.reply });
            // Render assistant message bubble
            renderMessage("assistant", data.reply);
        } else {
            const errorText = data.error || "Something went wrong while processing your request.";
            renderMessage("assistant", `⚠️ ${errorText}`);
        }
    } catch (err) {
        if (loadingMessage.parentNode) {
            chatDisplay.removeChild(loadingMessage);
        }
        console.error("Fetch error:", err);
        renderMessage("assistant", "⚠️ Unable to connect to the backend server. Please make sure the backend is running.");
    } finally {
        messageInput.disabled = false;
        sendBtn.disabled = false;
        messageInput.focus();
    }
}

// Event Listeners
sendBtn.addEventListener('click', sendMessage);

messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

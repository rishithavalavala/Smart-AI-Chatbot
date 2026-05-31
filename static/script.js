async function sendchat() {

    let userInput = document.getElementById("user-input");
    let chatBox = document.getElementById("chat-box");

    let message = userInput.value.trim();

    if (message === "") {
        return;
    }

    // Show user message
    chatBox.innerHTML += `
        <div class="message user-message"><b>You:</b> ${message}</div>
    `;

    userInput.value = "";

    // Show loading indicator
    chatBox.innerHTML += `<div class="message bot-message" id="loading">Bot: Thinking...</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        let response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: message })
        });

        // Remove loading indicator
        document.getElementById("loading").remove();

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        let data = await response.json();

        
        chatBox.innerHTML += `
            <div class="message bot-message"><b>Bot:</b> ${data.reply}</div>
        `;

    } catch (error) {
        document.getElementById("loading")?.remove();
        chatBox.innerHTML += `
            <div class="message bot-message error"><b>Bot:</b> Error getting response. Please try again.</div>
        `;
        console.error("Chat error:", error);
    }

    // Auto-scroll to latest message
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Allow pressing Enter to send
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("user-input").addEventListener("keydown", (e) => {
        if (e.key === "Enter") sendchat();
    });
});
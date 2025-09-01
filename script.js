const prompt = document.querySelector("#prompt");
const submitBtn = document.querySelector("#submit");
const chatContainer = document.querySelector(".chat-container");
const imageBtn = document.querySelector("#image");
const imageIcon = document.querySelector("#image img");
const imageInput = document.querySelector("#image input");

const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyBZNkUtk3eQWIp0nRCVWw6CvgZnxsWxFxU";

let user = {
    message: null,
    file: {
        mime_type: null,
        data: null
    }
};

function logout() {
    window.location.href = "chat.html";
  }

async function generateResponse(aiChatBox) {
    const text = aiChatBox.querySelector(".ai-chat-area");

    const parts = [{ text: user.message }];
    if (user.file.data) {
        parts.push({ inline_data: user.file });
    }

    const requestOptions = {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts }]
        })
    };

    try {
        const response = await fetch(API_URL, requestOptions);
        const data = await response.json();
        const apiResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response from AI.";
        const formatted = apiResponse.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
        text.innerHTML = formatted;
    } catch (error) {
        console.error(error);
        text.innerHTML = "❌ Failed to get response. Try again later.";
    } finally {
        chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });
        imageIcon.src = `img.svg`;
        imageIcon.classList.remove("choose");
        user.file = {};
    }
}

function createChatBox(html, classes) {
    const div = document.createElement("div");
    div.innerHTML = html;
    div.classList.add(classes);
    return div;
}

function handleChatResponse(userMessage) {
    user.message = userMessage.trim();
    if (!user.message && !user.file.data) return;

    // User Message Box
    const userHtml = `
        <img src="user.png" alt="User" width="8%">
        <div class="user-chat-area">
            ${user.message}
            ${user.file.data ? `<img src="data:${user.file.mime_type};base64,${user.file.data}" class="chooseimg" />` : ""}
        </div>`;
    
    const userChatBox = createChatBox(userHtml, "user-chat-box");
    chatContainer.appendChild(userChatBox);
    prompt.value = "";
    chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });

    // AI Typing Box
    setTimeout(() => {
        const aiHtml = `
            <img src="ai.png" alt="AI" width="10%">
            <div class="ai-chat-area">
                <img src="loading.webp" alt="Loading..." class="load" width="50px">
            </div>`;
        const aiChatBox = createChatBox(aiHtml, "ai-chat-box");
        chatContainer.appendChild(aiChatBox);
        generateResponse(aiChatBox);
    }, 600);
}

// Enter key handler
prompt.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        handleChatResponse(prompt.value);
    }
});

// Send button
submitBtn.addEventListener("click", () => {
    handleChatResponse(prompt.value);
});

// Upload Image
imageInput.addEventListener("change", () => {
    const file = imageInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        const base64String = e.target.result.split(",")[1];
        user.file = {
            mime_type: file.type,
            data: base64String
        };
        imageIcon.src = `data:${user.file.mime_type};base64,${user.file.data}`;
        imageIcon.classList.add("choose");
    };
    reader.readAsDataURL(file);
});

// Click upload icon
imageBtn.addEventListener("click", () => {
    imageInput.click();
});

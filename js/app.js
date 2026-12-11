import { API_CONFIG, BUSINESS_RULES } from "./config.js";
import { verifyApiKey, postInteraction } from "./geminiClient.js";
import { initializeNevadaKnowledge, evaluateTopicAndGetContext } from "./embeddings.js";

const chatWindow = document.getElementById("chat-window");
const chatToggleBtn = document.getElementById("chat-toggle-btn");
const chatCloseBtn = document.getElementById("chat-close-btn");
const openChatSlideBtn = document.getElementById("open-chat-slide");

const apiKeyInput = document.getElementById("api-key-input");
const saveKeyBtn = document.getElementById("save-key-btn");
const connectionStatus = document.getElementById("connection-status");
const chatHistoryEl = document.getElementById("chat-history");
const chatForm = document.getElementById("chat-form");
const promptInput = document.getElementById("prompt-input");
const sendBtn = document.getElementById("send-btn");

let apiKey = "";
let previousInteractionId = null;

function openChatWindow() {
  chatWindow.classList.remove("hidden");
  if (apiKey) {
    promptInput.focus();
  } else {
    apiKeyInput.focus();
  }
}

chatToggleBtn?.addEventListener("click", () => chatWindow.classList.toggle("hidden"));
chatCloseBtn?.addEventListener("click", () => chatWindow.classList.add("hidden"));
openChatSlideBtn?.addEventListener("click", openChatWindow);

saveKeyBtn.addEventListener("click", async () => {
  const key = apiKeyInput.value.trim();
  if (!key) return;

  saveKeyBtn.disabled = true;
  saveKeyBtn.textContent = "Verificando...";

  try {
    await verifyApiKey(key);

    saveKeyBtn.textContent = "Indexando...";
    const totalDocs = await initializeNevadaKnowledge(key);

    apiKey = key;
    previousInteractionId = null;
    connectionStatus.textContent = `Conectado (${API_CONFIG.MODEL_NAME})`;
    connectionStatus.className = "status connected";
    promptInput.disabled = false;
    sendBtn.disabled = false;
    promptInput.focus();

    appendMessage(
      "system",
      `¡Listo! Carta 2026 de Heladería Nevada indexada (${totalDocs} bloques temáticos). ¿Qué se te antoja hoy?`
    );
  } catch (error) {
    apiKey = "";
    connectionStatus.textContent = "Error de conexión";
    connectionStatus.className = "status disconnected";
    promptInput.disabled = true;
    sendBtn.disabled = true;
    appendMessage("error", `No se pudo conectar: ${error.message}`);
  } finally {
    saveKeyBtn.disabled = false;
    saveKeyBtn.textContent = "Conectar";
  }
});

promptInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    chatForm.dispatchEvent(new Event("submit"));
  }
});

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const userText = promptInput.value.trim();
  if (!userText) return;

  if (!apiKey) {
    appendMessage("error", "Primero pega tu API Key de AI Studio arriba y presiona Conectar.");
    return;
  }

  appendMessage("user", userText);
  promptInput.value = "";
  setLoadingState(true);

  const loadingBubble = appendMessage("system", "Consultando carta...");

  try {
    const { isAllowed, hasContext, context } = await evaluateTopicAndGetContext(apiKey, userText);

    if (!isAllowed) {
      loadingBubble.remove();
      appendMessage("model", BUSINESS_RULES.OUT_OF_SCOPE_MESSAGE);
      return;
    }

    const promptToSend = hasContext
      ? BUSINESS_RULES.buildStrictPrompt(context, userText)
      : userText;

    const result = await postInteraction(apiKey, promptToSend, previousInteractionId);
    previousInteractionId = result.id;

    loadingBubble.remove();
    appendMessage("model", result.text);
  } catch (error) {
    loadingBubble.remove();
    appendMessage("error", `Error: ${error.message}`);
  } finally {
    setLoadingState(false);
    promptInput.focus();
  }
});

// Chips de consulta rápida
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    promptInput.value = chip.textContent;
    if (apiKey) {
      chatForm.dispatchEvent(new Event("submit"));
    } else {
      appendMessage("error", "Conecta tu API Key arriba para enviar esta consulta.");
    }
  });
});

// Escuchar clics desde tarjetas de productos o sabores en la landing
window.addEventListener("nevada:consultarProducto", (event) => {
  openChatWindow();
  promptInput.value = event.detail;
  if (apiKey) {
    chatForm.dispatchEvent(new Event("submit"));
  } else {
    appendMessage("system", `Consulta lista: "${event.detail}". Conecta tu API Key arriba para enviarla.`);
  }
});

function appendMessage(role, text) {
  const div = document.createElement("div");
  div.className = `message ${role}`;
  div.textContent = text;
  chatHistoryEl.appendChild(div);
  chatHistoryEl.scrollTop = chatHistoryEl.scrollHeight;
  return div;
}

function setLoadingState(isLoading) {
  promptInput.disabled = isLoading;
  sendBtn.disabled = isLoading;
}
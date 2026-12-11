import { API_CONFIG } from "./config.js";

export async function verifyApiKey(apiKey) {
  const response = await fetch(`${API_CONFIG.MODELS_URL}/${API_CONFIG.MODEL_NAME}`, {
    headers: { "x-goog-api-key": apiKey }
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error?.message || "API Key inválida");
  }
  return true;
}

export async function fetchEmbedding(apiKey, text) {
  const url = `${API_CONFIG.MODELS_URL}/${API_CONFIG.EMBEDDING_MODEL}:embedContent`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey
    },
    body: JSON.stringify({
      content: { parts: [{ text }] }
    })
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error?.message || "Error al generar embedding");
  }
  return data.embedding.values;
}

export async function postInteraction(apiKey, promptText, previousInteractionId = null) {
  const payload = {
    model: API_CONFIG.MODEL_NAME,
    input: promptText
  };

  if (previousInteractionId) {
    payload.previous_interaction_id = previousInteractionId;
  }

  const response = await fetch(API_CONFIG.INTERACTIONS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey
    },
    body: JSON.stringify(payload)
  });

  const data = await response.json();
  console.log("Respuesta de Gemini API:", data);

  if (!response.ok) {
    throw new Error(data.error?.message || `Error HTTP ${response.status}`);
  }

  const replyText = extractTextFromResponse(data);
  if (!replyText) {
    throw new Error(
      `Respuesta vacía o formato no reconocido (status: ${data.status || "desconocido"}).`
    );
  }

  return {
    id: data.id || previousInteractionId,
    text: replyText
  };
}

function extractTextFromResponse(data) {
  if (typeof data.output_text === "string" && data.output_text.trim()) {
    return data.output_text.trim();
  }

  if (Array.isArray(data.outputs)) {
    const texts = data.outputs
      .filter((o) => o.type !== "thought")
      .map((o) => o.text || o.content?.text || "")
      .filter(Boolean);
    if (texts.length > 0) return texts.join("\n").trim();
  }

  if (Array.isArray(data.steps)) {
    const modelSteps = data.steps.filter(
      (s) => s.type === "model_output" || s.role === "model" || s.type === "text"
    );
    const texts = [];
    for (const step of modelSteps) {
      if (typeof step.text === "string") texts.push(step.text);
      if (Array.isArray(step.content)) {
        for (const part of step.content) {
          if (part.type !== "thought" && typeof part.text === "string") {
            texts.push(part.text);
          }
        }
      } else if (typeof step.content?.text === "string") {
        texts.push(step.content.text);
      }
    }
    if (texts.length > 0) return texts.join("\n").trim();
  }

  return null;
}
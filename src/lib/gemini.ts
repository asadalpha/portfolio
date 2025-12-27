const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";

export async function callGeminiAPI(userPrompt: string, systemContext: string) {
  if (!API_KEY) {
    console.warn("Gemini API Key missing");
    return "Error: API Key is missing. Please configure .env.local.";
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${API_KEY}`;

  const payload = {
    contents: [
      {
        role: "user",
        parts: [{ text: userPrompt }]
      }
    ],
    system_instruction: {
      parts: [{ text: systemContext }]
    }
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    return (
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response generated."
    );
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI service. Please try again later.";
  }
}

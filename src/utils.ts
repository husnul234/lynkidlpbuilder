import { apiKey } from './constants';

export const getYtId = (url: string) => {
  if (!url) return "";
  const m = url.match(/(?:v=|youtu\.be\/|embed\/|v\/)([^&?#]{11})/);
  return m ? m[1] : "";
};

export const isValidUrl = (str: string) => {
  return str.startsWith("https://") || str.startsWith("http://");
};

export async function callGemini(userPrompt: string, systemPrompt: string, isJson: boolean = false) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
  const payload: any = {
    contents: [{ role: "user", parts: [{ text: userPrompt }] }],
    systemInstruction: { parts: [{ text: systemPrompt }] },
  };
  
  if (isJson) {
    payload.generationConfig = { responseMimeType: "application/json" };
  }

  const MAX_RETRIES = 5;
  let delay = 1000;
  
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      const res = await fetch(url, { 
        method: "POST", 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify(payload) 
      });
      
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      
      const data = await res.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error("Empty response");
      
      return text;
    } catch (error: any) {
      if (attempt === MAX_RETRIES - 1) throw error;
      await new Promise(r => setTimeout(r, delay));
      delay *= 2;
    }
  }
}

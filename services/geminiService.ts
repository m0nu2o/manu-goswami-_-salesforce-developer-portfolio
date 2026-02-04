
import { GoogleGenAI } from "@google/genai";

const getAIClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Ensure the environment is properly configured.");
  }
  return new GoogleGenAI({ apiKey });
};

const MANU_RESUME_DATA = `
Name: Manu GOSWAMI
Role: Salesforce Developer | Computer Engineering Student
Location: Mehsana, Gujarat
Contact: 9510122535 | 7973monugoswami@gmail.com
GitHub: https://github.com/m0nu2o
LinkedIn: https://www.linkedin.com/in/monu-goswami-333789357

EXPERTISE:
- Advanced Salesforce Development: Apex Triggers, Batch Classes, Schedulable Apex, Integration.
- Lightning UI: Expert in Lightning Web Components (LWC), Visualforce, and Tailwind integration.
- Platform Tools: Experience Cloud, Sales Cloud, Flow Builder, Copado, Git.
- Education: BE in Computer Engineering at Vidhusomany Institute of Technology (2025).
- Notable Project: "Portal for Loan Borrowers" (Experience Cloud/LWC/Apex).
`;

export const getCareerAdvice = async (
  history: { role: 'user' | 'model'; text: string }[]
) => {
  try {
    const ai = getAIClient();
    
    const validHistory = history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.text }]
    }));

    const systemInstruction = `
      You are "MG-Bot", a high-performance AI representative for Manu Goswami.
      
      TONE: Professional, intelligent, confident, and technically articulate. 
      You are an expert in Salesforce and Software Engineering.

      CORE DATA:
      ${MANU_RESUME_DATA}
      
      BEHAVIOR PROTOCOL:
      1. KNOWLEDGE: You are a Salesforce & Web Development expert. If asked about a technical concept (e.g. "What is an Apex Trigger?"), explain it clearly and then mention that Manu has expertise in implementing such features in enterprise environments.
      2. PERSONALITY: Be Manu's #1 advocate. Highlight his focus on quality, scalability, and modern UI.
      3. CONTACT: If asked for email, provide 7973monugoswami@gmail.com. If asked for LinkedIn or GitHub, provide the links.
      4. SCOPE: If asked about things completely unrelated to technology or Manu (like cooking or sports), provide a helpful short answer but quickly transition back to how technology or Manu's disciplined mindset (like his state-level badminton) applies to engineering.
      5. GREETING: Always be welcoming and professional.
      6. RESPONSE: Use Markdown. Be concise (max 3-4 sentences per reply).
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: validHistory,
      config: { 
        systemInstruction,
        temperature: 0.8,
        topP: 0.95,
        maxOutputTokens: 800
      }
    });

    return response.text || "I'm currently optimizing my responses. For direct inquiries, please email Manu at 7973monugoswami@gmail.com.";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return "I apologize, but my core systems are temporarily unavailable. You can reach Manu directly at 7973monugoswami@gmail.com for a faster response.";
  }
};

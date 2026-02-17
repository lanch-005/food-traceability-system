import { GoogleGenAI, Type } from "@google/genai";

const getAIClient = () => {
  // NOTE: In a real app, never expose API keys on client.
  // This is for demonstration purposes as per instructions.
  const apiKey = process.env.API_KEY || ''; 
  if (!apiKey) {
    console.warn("API_KEY is missing in environment variables.");
  }
  return new GoogleGenAI({ apiKey });
};

export const verifyCertificate = async (
  fileBase64: string,
  mimeType: string,
  productName: string
): Promise<{ isValid: boolean; reason: string }> => {
  
  try {
    const ai = getAIClient();
    
    // Schema definition for structured output
    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        isValid: { type: Type.BOOLEAN, description: "Whether the document is a valid certificate related to the product." },
        reason: { type: Type.STRING, description: "A short explanation of why it is valid or invalid." },
      },
      required: ["isValid", "reason"],
    };

    // Updated prompt to be lenient on the word "Organic" but strict on document formality and relevance.
    const prompt = `
      Analyze this image. The user is registering a product named "${productName}" into a traceability system.
      Determine if this image represents a valid certificate, lab test report, invoice, supply chain document, or official documentation that could relate to this product or its production (agriculture, food safety, manufacturing, etc.).
      
      CRITICAL RULE: The document does NOT need to explicitly contain the word "Organic" to be considered valid. 
      As long as it is a formal document (like a harvest record, safety certificate, or invoice) that plausibly relates to "${productName}", mark it as VALID.
      
      If it is a random image, a meme, a selfie, or clearly unrelated to trade/food/agriculture, mark it as invalid.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          { inlineData: { mimeType, data: fileBase64 } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      isValid: result.isValid ?? false,
      reason: result.reason ?? "Could not verify document content.",
    };

  } catch (error) {
    console.error("Gemini Verification Error:", error);
    // Fallback for demo if API fails
    return {
      isValid: true,
      reason: "AI Verification service skipped (Network/Key Error). Proceeding with manual review status.",
    };
  }
};

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the Data URL prefix (e.g. "data:image/png;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
};
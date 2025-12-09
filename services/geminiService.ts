import { GoogleGenAI, Type } from "@google/genai";
import { LearningPath, Quiz } from "../types";

// Initialize Gemini
// NOTE: API Key is injected via process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const MODEL_NAME = 'gemini-2.5-flash';
const CHAT_MODEL_NAME = 'gemini-3-pro-preview';

export const createChatSession = () => {
  return ai.chats.create({
    model: CHAT_MODEL_NAME,
    config: {
      systemInstruction: "You are a helpful, encouraging, and knowledgeable learning assistant named Gemini. Your goal is to help students understand concepts, find resources, and stay motivated. Keep answers concise but informative.",
    }
  });
};

export const generateLearningPath = async (topic: string, learningStyle: string): Promise<LearningPath> => {
  try {
    const prompt = `Create a detailed learning path for the topic: "${topic}". 
    The user's learning style is "${learningStyle}".
    Generate 5-7 distinct modules.
    - Mark 1 or 2 modules as "isOptional: true" if they are advanced enrichment topics or prerequisites.
    - For "difficulty", use "Beginner", "Intermediate", or "Advanced".
    - For each module, include 2-3 resources.
    
    PRIORITIZE free educational resources.
    - For 'video', suggest a realistic title (e.g., from YouTube, Khan Academy).
    - For 'lab', suggest a specific coding challenge or interactive task (e.g., Replit, CodeSandbox).
    - For 'article', suggest OpenStax, MDN, or similar.
    
    Each resource needs:
    - title
    - type ('video', 'article', 'lab')
    - duration (e.g. "15 min")
    - content (1 sentence summary)
    
    Do not include markdown code blocks. Return raw JSON.`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            topic: { type: Type.STRING },
            modules: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  difficulty: { type: Type.STRING, enum: ["Beginner", "Intermediate", "Advanced"] },
                  isOptional: { type: Type.BOOLEAN },
                  resources: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        title: { type: Type.STRING },
                        type: { type: Type.STRING, enum: ["video", "article", "lab"] },
                        duration: { type: Type.STRING },
                        content: { type: Type.STRING, description: "Short summary of the resource" }
                      },
                      required: ["id", "title", "type", "duration", "content"]
                    }
                  }
                },
                required: ["id", "title", "description", "difficulty", "resources", "isOptional"]
              }
            }
          },
          required: ["id", "topic", "modules"]
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    
    // Post-process to ensure status is set correctly for the UI
    if (data.modules && data.modules.length > 0) {
      data.modules = data.modules.map((m: any, index: number) => ({
        ...m,
        status: index === 0 ? 'active' : 'locked',
        quizTaken: false,
        resources: m.resources.map((r: any) => ({...r, completed: false}))
      }));
    }

    return data as LearningPath;
  } catch (error) {
    console.error("Failed to generate learning path", error);
    throw error;
  }
};

export const generateQuiz = async (moduleTitle: string, difficulty: string): Promise<Quiz> => {
  try {
    const prompt = `Create a quiz for the module "${moduleTitle}" at difficulty "${difficulty}".
    Generate 5 multiple choice questions.
    Include the correct answer index (0-3) and a brief explanation.`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.INTEGER },
                  text: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  correctAnswerIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING }
                },
                required: ["id", "text", "options", "correctAnswerIndex", "explanation"]
              }
            }
          },
          required: ["questions"]
        }
      }
    });

    const data = JSON.parse(response.text || '{}');
    return {
      moduleId: 'temp-id', // Replaced in caller
      questions: data.questions
    } as Quiz;
  } catch (error) {
    console.error("Failed to generate quiz", error);
    throw error;
  }
};

import { GoogleGenAI, Type } from "@google/genai";
import { QuizResult, Quiz } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getMotivationalQuote(): Promise<string> {
  const today = new Date().toISOString().split('T')[0];
  const cached = localStorage.getItem(`quote_${today}`);
  
  if (cached) return cached;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate one unique, short, and powerful motivational quote for a student for the date ${today}. Just the quote, no attribution.`,
    });
    const quote = response.text || "Success is not final, failure is not fatal: it is the courage to continue that counts.";
    localStorage.setItem(`quote_${today}`, quote);
    return quote;
  } catch (error) {
    console.error("Error fetching quote:", error);
    return "The future depends on what you do today.";
  }
}

export async function generateAIResultFeedback(result: QuizResult, quiz: Quiz) {
  const performanceSummary = result.answers.map((ans, idx) => {
    const q = quiz.questions.find(quest => quest.id === ans.questionId);
    return `Question: ${q?.text} | Result: ${ans.isCorrect ? 'Correct' : 'Incorrect'}`;
  }).join('\n');

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As an educational expert, analyze this student's quiz performance and provide constructive feedback in JSON format.
      Quiz: ${quiz.title}
      Score: ${result.score}/${result.totalPoints}
      Performance Summary:
      ${performanceSummary}
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            strengths: { type: Type.STRING, description: "Detailed strength analysis" },
            weaknesses: { type: Type.STRING, description: "Detailed weakness analysis" },
            suggestions: { type: Type.STRING, description: "Actionable improvement suggestions" },
            topics: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "Recommended practice topics"
            }
          },
          required: ["strengths", "weaknesses", "suggestions", "topics"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("AI Feedback error:", error);
    return {
      strengths: "Consistent participation and effort.",
      weaknesses: "Technical accuracy in specific areas could be improved.",
      suggestions: "Focus on reviewing the fundamental concepts related to incorrect answers.",
      topics: ["Fundamental Concepts", "Revision Sessions"]
    };
  }
}


import { GoogleGenAI, Type } from "@google/genai";
import { CheckIn, MotherProfile, AIAdvice, Patient, AIInsight, DailyTask } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzePostpartumHealth = async (
  profile: MotherProfile, 
  recentCheckIns: CheckIn[]
): Promise<AIAdvice> => {
  const checkInSummary = recentCheckIns.slice(-3).map(c => 
    `Date: ${c.date}, Mood: ${c.mood}/5, Pain: ${c.pain}/5, Swelling: ${c.swelling}, Fatigue: ${c.fatigue}/5, Milk: ${c.milkSupply}`
  ).join(' | ');

  /*
  const prompt = `You are an expert postpartum wellness assistant. 
  Profile: ${profile.name}, Birth: ${profile.birthType}, Medical History: ${profile.medicalNotes}.
  Recent Symptoms: ${checkInSummary}.
  
  Please provide:
  1. A warm recovery summary.
  2. Any clinical concerns based on symptoms.
  3. 3 basic self-care tips.
  4. If medical notes mention something like 'low iron' or 'anemia', provide a clear 'Health Insight' block and 1-2 'Ultra-Easy' 3-ingredient recipes (e.g. Iron-boosting smoothies).
  5. A beautiful spring affirmation.
  
  The recipes MUST be "VERY EASY" (3-5 ingredients max, minimal prep) for a tired mother.`;
*/

  const prompt = `
You are an expert postpartum wellness assistant.

IMPORTANT RULES:
- Use evidence from authoritative medical sources only (NIH, CDC, WHO, Mayo Clinic, peer-reviewed research).
- Do NOT provide diagnosis or treatment plans.
- Provide educational, supportive guidance only.
- If evidence is uncertain or limited, state that clearly.

Profile:
Name: ${profile.name}
Birth Type: ${profile.birthType}
Medical Notes: ${profile.medicalNotes}

Recent Symptoms:
${checkInSummary}

Please provide:
1. A warm, supportive recovery summary.
2. Any clinical concerns based on symptoms (educational only).
3. 3 basic self-care tips.
4. If medical notes mention something like "low iron" or "anemia":
   - Include a clear "Health Insight" section.
   - Include 1–2 VERY EASY recipes (3–5 ingredients, minimal prep).
5. A gentle spring-themed affirmation.
`;

 /* const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          concerns: { type: Type.ARRAY, items: { type: Type.STRING } },
          selfCareTips: { type: Type.ARRAY, items: { type: Type.STRING } },
          healthInsight: { type: Type.STRING },
          recipes: { 
            type: Type.ARRAY, 
            items: { 
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
                instructions: { type: Type.STRING }
              },
              required: ["name", "ingredients", "instructions"]
            }
          },
          affirmation: { type: Type.STRING }
        },
        required: ["summary", "concerns", "selfCareTips", "healthInsight", "recipes", "affirmation"]
      }
    }
  });
  */

  //implement AI with RAG using Google Search tool
  const response = await ai.models.generateContent({
  model: "gemini-3-flash-preview",
  contents: prompt,
  config: {
    tools: [{ googleSearch: {} }], // THIS IS THE RAG PIPELINE
    responseMimeType: "application/json",
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        summary: { type: Type.STRING },
        concerns: { type: Type.ARRAY, items: { type: Type.STRING } },
        selfCareTips: { type: Type.ARRAY, items: { type: Type.STRING } },
        healthInsight: { type: Type.STRING },
        recipes: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
              instructions: { type: Type.STRING }
            },
            required: ["name", "ingredients", "instructions"]
          }
        },
        affirmation: { type: Type.STRING }
      },
      required: ["summary", "concerns", "selfCareTips", "healthInsight", "recipes", "affirmation"]
    }
  }
});

const sources =
  response.candidates?.[0]?.groundingMetadata?.groundingChunks
    ?.map((chunk: any) => chunk.web?.uri)
    ?.filter(Boolean) || [];

  try {
    const parsed = JSON.parse(response.text.trim());

    return { ...parsed, sources };
    //return JSON.parse(response.text.trim());
  } catch (e) {
    console.error("AI Parsing Error", e);
    return {
      summary: "You're navigating this journey one step at a time.",
      concerns: [],
      selfCareTips: ["Rest whenever possible", "Stay hydrated", "Gentle stretching"],
      healthInsight: "Remember to follow any specific supplement guides from your doctor.",
      recipes: [{ name: "Simple Morning Oats", ingredients: ["Oats", "Spinach", "Egg"], instructions: "Stir together for a savory iron-rich bowl." }],
      affirmation: "You are blooming exactly as you should.",
      sources: [] 
    };
  }
};

// Added missing clinical analysis service
export const analyzeHealthProgress = async (patient: Patient): Promise<AIInsight> => {
  const labSummary = patient.labHistory.map(l => 
    `Date: ${l.date}, Markers: ${l.markers.map(m => `${m.name}: ${m.value}${m.unit}`).join(', ')}`
  ).join(' | ');

  const prompt = `Review clinical data for ${patient.name} (${patient.age}yo, ${patient.gender}) diagnosed with ${patient.primaryCondition}. 
  Recent Labs: ${labSummary}.
  
  Provide:
  1. A concise clinical summary.
  2. A detailed trend analysis of their lab markers.
  3. A list of clinical concerns (if any).
  4. Specific medical recommendations.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          trendAnalysis: { type: Type.STRING },
          concerns: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["summary", "trendAnalysis", "concerns", "recommendations"]
      }
    }
  });

  try {
    return JSON.parse(response.text.trim());
  } catch (e) {
    console.error("AI Insight Parsing Error", e);
    return {
      summary: "Data review in progress.",
      trendAnalysis: "Insufficient history for complex trend analysis.",
      concerns: ["Monitor markers regularly"],
      recommendations: ["Review lifestyle factors with patient"]
    };
  }
};

// Added missing daily task generation service
export const generateDailyTasks = async (goal: string, condition: string): Promise<DailyTask[]> => {
  const prompt = `Create 4 small, specific daily tasks for a patient with ${condition} to reach the goal: "${goal}".
  Each task must have a title and a brief description.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING }
          },
          required: ["title", "description"]
        }
      }
    }
  });

  try {
    const rawTasks: { title: string; description: string }[] = JSON.parse(response.text.trim());
    return rawTasks.map(t => ({
      id: Math.random().toString(36).substr(2, 9),
      title: t.title,
      description: t.description,
      completed: false
    }));
  } catch (e) {
    console.error("AI Task Generation Error", e);
    return [
      { id: '1', title: 'Daily check-in', description: 'Log your symptoms and mood.', completed: false },
      { id: '2', title: 'Hydration goal', description: 'Drink at least 8 glasses of water.', completed: false }
    ];
  }
};

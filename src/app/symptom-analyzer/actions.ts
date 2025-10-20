'use server';

import { aiSymptomAnalysis, type AISymptomAnalysisInput, type AISymptomAnalysisOutput } from '@/ai/flows/ai-symptom-analysis';

export async function getAnalysis(
  data: AISymptomAnalysisInput
): Promise<{ success: true; data: AISymptomAnalysisOutput } | { success: false; error: string }> {
  try {
    const result = await aiSymptomAnalysis(data);
    if (!result || !result.conditions) {
        return { success: false, error: "AI analysis returned an invalid format. Please try again." };
    }
    return { success: true, data: result };
  } catch (error) {
    console.error("Symptom analysis failed:", error);
    return { success: false, error: "An unexpected error occurred while analyzing symptoms. Please try again later." };
  }
}

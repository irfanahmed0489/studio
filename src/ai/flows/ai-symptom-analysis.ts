'use server';

/**
 * @fileOverview An AI agent for symptom analysis that suggests potential conditions ranked by relevance.
 *
 * - aiSymptomAnalysis - A function that handles the symptom analysis process.
 * - AISymptomAnalysisInput - The input type for the aiSymptomAnalysis function.
 * - AISymptomAnalysisOutput - The return type for the aiSymptomAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISymptomAnalysisInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A list of symptoms experienced by the user.'),
  riskProfile: z
    .string()
    .describe(
      'A description of the user’s risk profile, including age, sex, pre-existing conditions, and family history.'
    ),
  paranoiaLevel: z
    .enum(['low', 'medium', 'high'])
    .describe(
      'The level of paranoia to use when suggesting potential conditions. Higher paranoia levels will result in more cautious and comprehensive suggestions.'
    )
    .default('medium'),
});
export type AISymptomAnalysisInput = z.infer<typeof AISymptomAnalysisInputSchema>;

const AISymptomAnalysisOutputSchema = z.object({
  conditions: z
    .array(
      z.object({
        condition: z.string().describe('The name of the potential condition.'),
        relevance: z
          .number()
          .describe(
            'A score indicating the relevance of the condition to the user’s symptoms and risk profile.'
          ),
      })
    )
    .describe(
      'A list of potential conditions ranked by relevance, based on the user’s symptoms, risk profile, and the selected paranoia level.'
    ),
});
export type AISymptomAnalysisOutput = z.infer<typeof AISymptomAnalysisOutputSchema>;

export async function aiSymptomAnalysis(input: AISymptomAnalysisInput): Promise<AISymptomAnalysisOutput> {
  return aiSymptomAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSymptomAnalysisPrompt',
  input: {schema: AISymptomAnalysisInputSchema},
  output: {schema: AISymptomAnalysisOutputSchema},
  prompt: `You are an AI assistant specializing in symptom analysis. Given a user's symptoms and risk profile, you will suggest potential conditions ranked by relevance.

Symptoms: {{{symptoms}}}
Risk Profile: {{{riskProfile}}}
Paranoia Level: {{{paranoiaLevel}}}

Based on the above information, provide a list of potential conditions ranked by relevance. Consider the paranoia level when determining the comprehensiveness and cautiousness of your suggestions.

Format your response as a JSON object with a "conditions" array. Each object in the array should have a "condition" (string) and a "relevance" (number) field.

{
  "conditions": [
    {
      "condition": "Condition 1",
      "relevance": 0.8
    },
    {
      "condition": "Condition 2",
      "relevance": 0.7
    }
  ]
}`,
});

const aiSymptomAnalysisFlow = ai.defineFlow(
  {
    name: 'aiSymptomAnalysisFlow',
    inputSchema: AISymptomAnalysisInputSchema,
    outputSchema: AISymptomAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

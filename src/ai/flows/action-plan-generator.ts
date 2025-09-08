'use server';

/**
 * @fileOverview Generates an action plan based on ROI results.
 *
 * - generateActionPlan - A function that generates an action plan.
 * - ActionPlanInput - The input type for the generateActionPlan function.
 * - ActionPlanOutput - The return type for the generateActionPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ActionPlanInputSchema = z.object({
  roiResults: z.string().describe('The ROI results to base the action plan on.'),
  problemAreas: z.array(z.string()).describe('The problem areas the user selected.'),
});
export type ActionPlanInput = z.infer<typeof ActionPlanInputSchema>;

const ActionPlanOutputSchema = z.object({
  executiveSummary: z.string().describe('A 1-2 sentence executive summary of the results.'),
  topRecommendations: z.array(z.object({
    title: z.string().describe('The title of the recommendation.'),
    description: z.string().describe('The detailed description of the recommendation.'),
    impact: z.string().describe('The potential impact (e.g., High, Medium, Low).'),
    effort: z.string().describe('The estimated effort to implement (e.g., High, Medium, Low).'),
  })).describe('The top 3 actionable recommendations.'),
  riskAndOpportunityAnalysis: z.object({
      risks: z.array(z.string()).describe("A list of potential risks or considerations."),
      opportunities: z.array(z.string()).describe("A list of potential opportunities to maximize ROI."),
  }).describe('An analysis of potential risks and opportunities.'),
});
export type ActionPlanOutput = z.infer<typeof ActionPlanOutputSchema>;

export async function generateActionPlan(input: ActionPlanInput): Promise<ActionPlanOutput> {
  return generateActionPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateActionPlanPrompt',
  input: {schema: ActionPlanInputSchema},
  output: {schema: ActionPlanOutputSchema},
  prompt: `You are an expert AI strategy consultant for a company named Abstrabit. Your task is to generate a concise, actionable, and insightful report based on a user's ROI calculator results.

The user has provided the following information:
- Selected Problem Areas of Focus: {{{json problemAreas}}}
- Key ROI Metrics: {{{roiResults}}}

Based on this data, generate the following:

1.  **Executive Summary**: A brief, powerful 1-2 sentence summary of the key takeaway from the ROI analysis. Start with a phrase like "Based on your inputs,".

2.  **Top Recommendations**: Identify the top 3 most impactful and actionable next steps. For each recommendation, provide:
    *   A clear, compelling title.
    *   A 1-2 sentence description explaining *why* this is a priority and what it involves.
    *   An estimated impact level (High, Medium, or Low).
    *   An estimated effort level (High, Medium, or Low).
    These recommendations should directly relate to the user's selected problem areas.

3.  **Risk & Opportunity Analysis**:
    *   **Risks**: List 2-3 potential risks or considerations the user should be aware of when implementing these AI solutions (e.g., change management, data quality, integration complexity).
    *   **Opportunities**: List 2-3 untapped opportunities or ways to maximize their ROI that they might not have considered (e.g., leveraging insights for new revenue streams, phased rollouts to build momentum).

Present the output in a structured, professional, and easy-to-understand format. The tone should be expert, confident, and helpful.
  `,
});

const generateActionPlanFlow = ai.defineFlow(
  {
    name: 'generateActionPlanFlow',
    inputSchema: ActionPlanInputSchema,
    outputSchema: ActionPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

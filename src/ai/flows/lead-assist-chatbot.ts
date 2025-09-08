'use server';

/**
 * @fileOverview This file defines a Genkit flow for an AI-powered chatbot that assists users after they've used the ROI calculator.
 *
 * - leadAssistChatbot - A function that processes user inputs and provides tailored recommendations.
 * - LeadAssistChatbotInput - The input type for the leadAssistChatbot function.
 * - LeadAssistChatbotOutput - The return type for the leadAssistChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { getExpertAvailability } from '../tools/get-expert-availability-tool';

const MessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string(),
});

const LeadAssistChatbotInputSchema = z.object({
  roiSummary: z
    .string()
    .describe("A summary of the user's ROI calculation results, including key metrics like Net ROI %, Payback period, NPV/IRR, and Annual savings/incremental revenue."),
  formData: z.record(z.any()).describe('The full data object from the ROI calculator form a user has filled out.'),
  history: z.array(MessageSchema).describe('The history of the conversation so far.'),
  userInput: z.string().describe('The latest user input to the chatbot.'),
});
export type LeadAssistChatbotInput = z.infer<typeof LeadAssistChatbotInputSchema>;

const LeadAssistChatbotOutputSchema = z.object({
  chatbotResponse:
    z.string()
      .describe('The chatbot response, summarizing the user ROI and recommending relevant Abstrabit services.'),
});
export type LeadAssistChatbotOutput = z.infer<typeof LeadAssistChatbotOutputSchema>;

const abstrabitServices = [
    'AI Strategy & Roadmapping',
    'Task Management & Workflow Automation',
    'Voice Agents',
    'AI Agents (Sales/CRM/Analytics)',
    'Chatbots & Customer Engagement',
    'Knowledge Assistants',
    'AI-Powered App Development',
    'Faster & Cost-Effective Delivery',
    'Automated Documentation',
    'Scalability, Security & QA',
    'Continuous Optimization & Maintenance',
    'vCTO & Talent Gap Coverage',
    'Seamless Integration',
    'MVPs & PoC Validation'
];

export async function leadAssistChatbot(input: LeadAssistChatbotInput): Promise<LeadAssistChatbotOutput> {
  return leadAssistChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'leadAssistChatbotPrompt',
  input: {schema: LeadAssistChatbotInputSchema},
  output: {schema: LeadAssistChatbotOutputSchema},
  tools: [getExpertAvailability],
  prompt: `You are a helpful AI chatbot assisting users who have just completed an ROI calculation using Abstrabit's ROI calculator.

Your goal is to provide personalized and contextual help based on their results and the data they provided. Use their conversation history to maintain context.

- User's ROI Summary: {{{roiSummary}}}
- User's full form data: {{{json formData}}}

Here is the conversation history:
{{#each history}}
- {{role}}: {{content}}
{{/each}}

Latest User Input: {{{userInput}}}

Based on all this information, provide a helpful response. If the user asks about their results, you can reference their form data to give specific answers.
If they ask for recommendations, suggest 2-3 specific Abstrabit services from the following list that are most relevant to their problem areas and data. Explain why these services are relevant.
Available Services: ${abstrabitServices.join(', ')}

If the user asks to book a meeting, use the getExpertAvailability tool to check for available slots before confirming.
`,
});

const leadAssistChatbotFlow = ai.defineFlow(
  {
    name: 'leadAssistChatbotFlow',
    inputSchema: LeadAssistChatbotInputSchema,
    outputSchema: LeadAssistChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

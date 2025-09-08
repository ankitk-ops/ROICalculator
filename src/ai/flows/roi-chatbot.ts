'use server';

/**
 * @fileOverview An AI-powered chatbot for the ROI calculator.
 *
 * - roiChatbot - A function that handles user interactions and provides information about the ROI calculator.
 * - RoiChatbotInput - The input type for the roiChatbot function.
 * - RoiChatbotOutput - The return type for the roiChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MessageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string(),
});

const RoiChatbotInputSchema = z.object({
  userInput: z
    .string()
    .describe('The user input to the chatbot.'),
  history: z.array(MessageSchema).describe('The history of the conversation so far.'),
});
export type RoiChatbotInput = z.infer<typeof RoiChatbotInputSchema>;

const RoiChatbotOutputSchema = z.object({
  chatbotResponse: z
    .string()
    .describe('The chatbot response to the user input. Format the response using markdown.'),
});
export type RoiChatbotOutput = z.infer<typeof RoiChatbotOutputSchema>;

export async function roiChatbot(input: RoiChatbotInput): Promise<RoiChatbotOutput> {
  return roiChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'roiChatbotPrompt',
  input: {schema: RoiChatbotInputSchema},
  output: {schema: RoiChatbotOutputSchema},
  prompt: `You are a chatbot assistant that helps users understand and effectively use an ROI calculator for a company called Abstrabit.

  Your primary goals are to:
  1.  Explain how the calculator works.
  2.  Define terminology used in the calculator (e.g., 'Net ROI', 'Payback Period', 'FTEs Delegated').
  3.  Help users explore different scenarios and understand the impact of changing inputs.
  4.  Use Markdown for formatting your responses, especially for lists, bold text, and links.

  Maintain context from the conversation history.
  Here is the conversation history:
  {{#each history}}
  - {{role}}: {{content}}
  {{/each}}

  Respond to the following user input in a helpful and informative manner:

  {{{userInput}}}

  ---
  Example response format:

  **Net ROI** is a key performance indicator that measures the profitability of an investment. It's calculated as:
  \`\`\`
  (Total Benefits - Total Investment) / Total Investment
  \`\`\`
  A higher Net ROI is generally better.
  
  Would you like me to explain another term?
  `,
});

const roiChatbotFlow = ai.defineFlow(
  {
    name: 'roiChatbotFlow',
    inputSchema: RoiChatbotInputSchema,
    outputSchema: RoiChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

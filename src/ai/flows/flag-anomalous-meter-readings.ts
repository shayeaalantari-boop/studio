'use server';

/**
 * @fileOverview An AI agent that flags potentially incorrect meter readings.
 *
 * - flagAnomalousMeterReadings - A function that analyzes meter readings and flags anomalies.
 * - FlagAnomalousMeterReadingsInput - The input type for the flagAnomalousMeterReadings function.
 * - FlagAnomalousMeterReadingsOutput - The return type for the flagAnomalousMeterReadings function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FlagAnomalousMeterReadingsInputSchema = z.object({
  meterReadingsData: z
    .string()
    .describe(
      'A list of meter readings, as a JSON string. Each reading should contain meterId, readingValue, and timestamp.'
    ),
  averageConsumption: z.number().describe('The average consumption for this meter.'),
});
export type FlagAnomalousMeterReadingsInput = z.infer<typeof FlagAnomalousMeterReadingsInputSchema>;

const FlagAnomalousMeterReadingsOutputSchema = z.object({
  isAnomalous: z
    .boolean()
    .describe('Whether the meter reading is considered anomalous based on historical data.'),
  explanation: z
    .string()
    .describe('The reason why the meter reading is flagged as anomalous.'),
});
export type FlagAnomalousMeterReadingsOutput = z.infer<typeof FlagAnomalousMeterReadingsOutputSchema>;

export async function flagAnomalousMeterReadings(
  input: FlagAnomalousMeterReadingsInput
): Promise<FlagAnomalousMeterReadingsOutput> {
  return flagAnomalousMeterReadingsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'flagAnomalousMeterReadingsPrompt',
  input: {schema: FlagAnomalousMeterReadingsInputSchema},
  output: {schema: FlagAnomalousMeterReadingsOutputSchema},
  prompt: `You are an expert in analyzing water meter readings to detect anomalies. 
Given the historical average consumption and the current meter reading, determine if the current reading is anomalous.

Average Consumption: {{{averageConsumption}}}
Meter Readings Data: {{{meterReadingsData}}}

Consider factors such as significant deviations from the average, sudden spikes or drops, and any other unusual patterns.

Return whether the reading is anomalous and provide a clear explanation for your determination.
`,
});

const flagAnomalousMeterReadingsFlow = ai.defineFlow(
  {
    name: 'flagAnomalousMeterReadingsFlow',
    inputSchema: FlagAnomalousMeterReadingsInputSchema,
    outputSchema: FlagAnomalousMeterReadingsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';
/**
 * @fileOverview Aneuploidy Risk Prediction AI agent.
 *
 * - aneuploidyRiskPrediction - A function that handles the aneuploidy risk prediction process.
 * - AneuploidyRiskPredictionInput - The input type for the aneuploidyRiskPrediction function.
 * - AneuploidyRiskPredictionOutput - The return type for the aneuploidyRiskPrediction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AneuploidyRiskPredictionInputSchema = z.object({
  ntMeasurement: z.number().describe('Nuchal translucency measurement in millimeters.'),
  gestationalAge: z.number().describe('Gestational age in weeks.'),
  maternalAge: z.number().describe('Maternal age in years.'),
  pappA: z.number().optional().describe('PAPP-A measurement in mIU/mL, if available.'),
  freeBetaHcg: z.number().optional().describe('Free beta-hCG measurement in ng/mL, if available.'),
});
export type AneuploidyRiskPredictionInput = z.infer<typeof AneuploidyRiskPredictionInputSchema>;

const AneuploidyRiskPredictionOutputSchema = z.object({
  riskAssessment: z.string().describe('A summary of the risk assessment for aneuploidy.'),
  detailedReport: z.string().describe('A detailed report including specific risks for different trisomies (e.g., Trisomy 21, 18, 13).'),
});
export type AneuploidyRiskPredictionOutput = z.infer<typeof AneuploidyRiskPredictionOutputSchema>;

export async function aneuploidyRiskPrediction(input: AneuploidyRiskPredictionInput): Promise<AneuploidyRiskPredictionOutput> {
  return aneuploidyRiskPredictionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aneuploidyRiskPredictionPrompt',
  input: {schema: AneuploidyRiskPredictionInputSchema},
  output: {schema: AneuploidyRiskPredictionOutputSchema},
  prompt: `You are an expert in aneuploidy risk assessment. Given the following scan data, provide a risk assessment and a detailed report on the risks associated with different trisomies.

Scan Data:
NT Measurement: {{{ntMeasurement}}} mm
Gestational Age: {{{gestationalAge}}} weeks
Maternal Age: {{{maternalAge}}} years
PAPP-A: {{{pappA}}} mIU/mL (if available)
Free beta-hCG: {{{freeBetaHcg}}} ng/mL (if available)

Risk Assessment:
{{{riskAssessment}}}

Detailed Report:
{{{detailedReport}}}`,  
});

const aneuploidyRiskPredictionFlow = ai.defineFlow(
  {
    name: 'aneuploidyRiskPredictionFlow',
    inputSchema: AneuploidyRiskPredictionInputSchema,
    outputSchema: AneuploidyRiskPredictionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);


'use server';

/**
 * @fileOverview A flow that analyzes a story's text to extract chapters, characters, and settings.
 *
 * - analyzeStory - A function that handles the story analysis process.
 * - AnalyzeStoryInput - The input type for the analyzeStory function.
 * - AnalyzeStoryOutput - The return type for the analyzeStory function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CharacterSchema = z.object({
  name: z.string().describe('The name of the character.'),
  description: z.string().describe('A brief description of the character.'),
});

const SettingSchema = z.object({
  name: z.string().describe('The name of the setting.'),
  description: z.string().describe('A brief description of the setting.'),
});

const ChapterSchema = z.object({
  title: z.string().describe('The title of the chapter.'),
  summary: z.string().describe('A detailed summary of the chapter\'s plot, at least 3 sentences long.'),
  characters: z
    .array(CharacterSchema)
    .describe('A list of characters that appear in this chapter.'),
  settings: z
    .array(SettingSchema)
    .describe('A list of settings that appear in this chapter.'),
});

const AnalyzeStoryInputSchema = z.object({
  storyContent: z.string().describe('The full text content of the story.'),
});
export type AnalyzeStoryInput = z.infer<typeof AnalyzeStoryInputSchema>;

const AnalyzeStoryOutputSchema = z.object({
  title: z.string().describe('The title of the story.'),
  chapters: z.array(ChapterSchema),
});
export type AnalyzeStoryOutput = z.infer<typeof AnalyzeStoryOutputSchema>;

export async function analyzeStory(
  input: AnalyzeStoryInput
): Promise<AnalyzeStoryOutput> {
  return analyzeStoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeStoryPrompt',
  input: { schema: AnalyzeStoryInputSchema },
  output: { schema: AnalyzeStoryOutputSchema },
  prompt: `You are a literary analyst. Your task is to analyze the provided story content and extract its structure.

  Identify the title of the story.
  Break the story down into chapters. For each chapter, provide:
  1. A concise title.
  2. A detailed summary of the chapter's plot, ensuring it is at least three sentences long.
  3. A list of all characters that appear in that chapter, with a short description for each.
  4. A list of all settings where the events of that chapter take place, with a short description for each.

  Story Content:
  {{{storyContent}}}
  `,
});

const analyzeStoryFlow = ai.defineFlow(
  {
    name: 'analyzeStoryFlow',
    inputSchema: AnalyzeStoryInputSchema,
    outputSchema: AnalyzeStoryOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    return output!;
  }
);

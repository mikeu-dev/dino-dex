'use server';

/**
 * @fileOverview Provides related article suggestions based on the content of the current article.
 *
 * - getRelatedArticleSuggestions - A function that suggests related articles.
 * - RelatedArticleSuggestionsInput - The input type for the getRelatedArticleSuggestions function.
 * - RelatedArticleSuggestionsOutput - The return type for the getRelatedArticleSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RelatedArticleSuggestionsInputSchema = z.object({
  articleContent: z.string().describe('The content of the current article.'),
  articleTitle: z.string().describe('The title of the current article.'),
  allArticleTitles: z
    .array(z.string())
    .describe('A list of all article titles in the knowledge base.'),
});
export type RelatedArticleSuggestionsInput = z.infer<
  typeof RelatedArticleSuggestionsInputSchema
>;

const RelatedArticleSuggestionsOutputSchema = z.object({
  relatedArticles: z
    .array(z.string())
    .describe('A list of titles of related articles.'),
});
export type RelatedArticleSuggestionsOutput = z.infer<
  typeof RelatedArticleSuggestionsOutputSchema
>;

export async function getRelatedArticleSuggestions(
  input: RelatedArticleSuggestionsInput
): Promise<RelatedArticleSuggestionsOutput> {
  return relatedArticleSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'relatedArticleSuggestionsPrompt',
  input: {schema: RelatedArticleSuggestionsInputSchema},
  output: {schema: RelatedArticleSuggestionsOutputSchema},
  prompt: `You are a helpful assistant that suggests related articles based on the content of a given article.

  Given the content of the current article, and a list of all available article titles, suggest 3-5 articles that are most related to the current article.
  Do not suggest the current article itself.
  Focus on semantic similarity and topical relevance when determining related articles.

  Current Article Title: {{{articleTitle}}}
  Current Article Content: {{{articleContent}}}
  Available Article Titles: {{allArticleTitles}}

  Related Articles:`,
});

const relatedArticleSuggestionsFlow = ai.defineFlow(
  {
    name: 'relatedArticleSuggestionsFlow',
    inputSchema: RelatedArticleSuggestionsInputSchema,
    outputSchema: RelatedArticleSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';

import { getRelatedArticleSuggestions, RelatedArticleSuggestionsInput, RelatedArticleSuggestionsOutput } from '@/ai/flows/related-article-suggestions';

export async function getRelatedArticles(input: RelatedArticleSuggestionsInput): Promise<RelatedArticleSuggestionsOutput> {
  // In a real app, you might add validation, authentication, or error handling here.
  try {
    const result = await getRelatedArticleSuggestions(input);
    return result;
  } catch (error) {
    console.error("Error in getRelatedArticles server action:", error);
    // Return a default or empty state to prevent client-side crashes.
    return { relatedArticles: [] };
  }
}

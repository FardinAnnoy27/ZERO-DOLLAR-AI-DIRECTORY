import type { CatalogManifest } from './types';

/**
 * The legacy prototype remains the canonical catalog source during migration.
 * The Vite preservePrototype plugin ships it unchanged, so no quota, URL,
 * prompt, or bilingual string is retyped or silently dropped.
 */
export const catalogManifest: CatalogManifest = {
  tools: 28,
  paidSubscriptions: 6,
  comboRecipes: 4,
  quotaHacks: 4,
  realityRows: 6,
  quizSteps: 3,
  source: '0_ai_stack_zero_dollar_ai_tool_directory_stack_builder.html',
};

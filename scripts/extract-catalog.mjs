import { readFile, writeFile, mkdir } from 'node:fs/promises';

const sourceFile = '0_ai_stack_zero_dollar_ai_tool_directory_stack_builder.html';
const source = await readFile(sourceFile, 'utf8');
const blocks = {
  paidSubscriptions: 'PAID_SUBSCRIPTIONS',
  tools: 'AI_TOOLS',
  comboRecipes: 'COMBO_RECIPES',
  quotaHacks: 'QUOTA_HACKS',
  realityMatrix: 'REALITY_MATRIX',
  quizQuestions: 'QUIZ_QUESTIONS',
};

function extract(name) {
  const match = source.match(new RegExp(`const\\s+${name}\\s*=\\s*(\\[[\\s\\S]*?\\n    \\]);`));
  if (!match) throw new Error(`Could not find ${name} in ${sourceFile}`);
  return match[1];
}

await mkdir('src/data/generated', { recursive: true });
await writeFile('src/data/generated/catalog-source.ts', `/* Generated from ${sourceFile}; do not edit by hand. */\n\nexport const PAID_SUBSCRIPTIONS = ${extract(blocks.paidSubscriptions)} as const;\nexport const AI_TOOLS = ${extract(blocks.tools)} as const;\nexport const COMBO_RECIPES = ${extract(blocks.comboRecipes)} as const;\nexport const QUOTA_HACKS = ${extract(blocks.quotaHacks)} as const;\nexport const REALITY_MATRIX = ${extract(blocks.realityMatrix)} as const;\nexport const QUIZ_QUESTIONS = ${extract(blocks.quizQuestions)} as const;\n`);
console.log('Catalog source extracted from prototype.');

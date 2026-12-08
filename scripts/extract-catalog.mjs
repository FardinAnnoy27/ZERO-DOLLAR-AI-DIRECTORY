import { readFile, writeFile, mkdir } from 'node:fs/promises';

const tsFile = 'src/data/prototypeMarkup.ts';
const tsContent = await readFile(tsFile, 'utf8');
const prefix = 'export const PROTOTYPE_HTML: string = ';
const start = tsContent.indexOf(prefix);
if (start === -1) throw new Error('PROTOTYPE_HTML not found in ' + tsFile);
const lineEnd = tsContent.indexOf('\n', start);
const statement = (lineEnd === -1 ? tsContent.slice(start) : tsContent.slice(start, lineEnd)).trim();
const source = JSON.parse(statement.slice(prefix.length).replace(/;$/, ''));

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
  if (!match) throw new Error(`Could not find ${name} in ${tsFile}`);
  return match[1];
}

await mkdir('src/data/generated', { recursive: true });
await writeFile('src/data/generated/catalog-source.ts', `/* Generated from ${tsFile}; do not edit by hand. */\n\nexport const PAID_SUBSCRIPTIONS = ${extract(blocks.paidSubscriptions)} as const;\nexport const AI_TOOLS = ${extract(blocks.tools)} as const;\nexport const COMBO_RECIPES = ${extract(blocks.comboRecipes)} as const;\nexport const QUOTA_HACKS = ${extract(blocks.quotaHacks)} as const;\nexport const REALITY_MATRIX = ${extract(blocks.realityMatrix)} as const;\nexport const QUIZ_QUESTIONS = ${extract(blocks.quizQuestions)} as const;\n`);
console.log('Catalog source extracted from TypeScript markup.');

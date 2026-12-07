# $0 AI Stack

This repository now has a strict TypeScript/Vite application shell around the original prototype. The original HTML remains the canonical source during the migration so the verified tool catalog, exact quotas, prompts, URLs, Bengali strings, canvas receipt, keyboard shortcuts, and localStorage behavior remain unchanged.

## Commands

```bash
npm install
npm run extract:catalog
npm run typecheck
npm run build
```

The `preservePrototype` Vite plugin emits the original prototype into the production bundle. The React shell owns the typed migration seams (`src/data`, `src/lib`, and `src/hooks`) and keeps the legacy experience available while individual UI sections are moved into React components.

## Migration seams

- `src/data/types.ts` — strict domain contracts.
- `src/data/catalog.ts` — catalog manifest and canonical source declaration.
- `src/lib/currency.ts` and `src/lib/shareUrl.ts` — pure, testable utilities.
- `src/hooks/useStackState.ts` — localStorage-backed stack/language/currency state.
- `src/hooks/useGlobalShortcuts.ts` — reusable keyboard shortcut boundary for future native React sections.
- `src/components/PrototypeFrame.tsx` — memoized compatibility boundary for the untouched prototype. The prototype loads as a real document, so its `DOMContentLoaded` boot and all imperative listeners execute normally; the React host deliberately does not add a second keyboard/localStorage controller.

No emojis or public version identifiers were added to the product UI.

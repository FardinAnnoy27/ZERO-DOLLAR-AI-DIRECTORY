import { defineConfig, type Plugin } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';

const legacyPrototype = '0_ai_stack_zero_dollar_ai_tool_directory_stack_builder.html';

function preservePrototype(): Plugin {
  return {
    name: 'preserve-prototype-catalog',
    configureServer(server) {
      server.middlewares.use(`/${legacyPrototype}`, (_request, response) => {
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.end(readFileSync(resolve(process.cwd(), legacyPrototype)));
      });
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: legacyPrototype,
        source: readFileSync(resolve(process.cwd(), legacyPrototype)),
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), preservePrototype()],
  publicDir: false,
  server: { port: 5173 },
});

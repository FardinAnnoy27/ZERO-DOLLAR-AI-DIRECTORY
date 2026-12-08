import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { PROTOTYPE_HTML } from './src/data/prototypeMarkup';

const legacyPrototype = '0_ai_stack_zero_dollar_ai_tool_directory_stack_builder.html';

function preservePrototype(): Plugin {
  return {
    name: 'preserve-prototype-catalog',
    configureServer(server) {
      server.middlewares.use(`/${legacyPrototype}`, (_request, response) => {
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.end(PROTOTYPE_HTML);
      });
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: legacyPrototype,
        source: PROTOTYPE_HTML,
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), preservePrototype()],
  publicDir: false,
  server: { port: 5173 },
});

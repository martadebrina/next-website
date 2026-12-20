import path from 'path';
import type { Plugin } from 'vite';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

// Vite's dev server only resolves "wintercamp/index.html" for the
// trailing-slash URL (/wintercamp/). Without this, visiting /wintercamp
// falls through to the SPA fallback and serves the main site instead.
function cleanUrlFallback(): Plugin {
  return {
    name: 'clean-url-fallback',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/wintercamp') {
          req.url = '/wintercamp/';
        }
        next();
      });
    },
  };
}

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react(), cleanUrlFallback()],
      css: {
        postcss: {
          plugins: [tailwindcss('./tailwind.wintercamp.config.js'), autoprefixer()],
        },
      },
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        rollupOptions: {
          input: {
            main: path.resolve(__dirname, 'index.html'),
            wintercamp: path.resolve(__dirname, 'wintercamp/index.html'),
          },
        },
      },
    };
});

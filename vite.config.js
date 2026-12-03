import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * Resolves `/demo/clinic` cleanly without trailing-slash 404s in local dev & preview,
 * matching static host behavior on Cloudflare Pages and Vercel.
 */
function mpaCleanUrlsPlugin() {
  const rewriteClinicUrl = (req, _res, next) => {
    if (req.url === '/demo/clinic' || req.url?.startsWith('/demo/clinic?')) {
      req.url = req.url.replace('/demo/clinic', '/demo/clinic/index.html');
    }
    next();
  };

  return {
    name: 'mpa-clean-urls',
    configureServer(server) {
      server.middlewares.use(rewriteClinicUrl);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewriteClinicUrl);
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), mpaCleanUrlsPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        clinic: resolve(__dirname, 'demo/clinic/index.html'),
      },
    },
  },
});

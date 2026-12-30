import { defineConfig } from 'vite';
import { resolve } from 'node:path';

const external = /^(react|react-dom|react-hot-toast|recharts|sweetalert2)(\/|$)/;

export default defineConfig(({ mode }) => ({
  esbuild: { jsx: 'automatic' },
  build: mode === 'library' ? {
    lib: {
      entry: resolve(import.meta.dirname, 'src/index.js'),
      formats: ['es'],
      fileName: 'ims-ui-kit',
      cssFileName: 'ims-ui-kit',
    },
    rollupOptions: { external: (id) => external.test(id) },
  } : {},
}));

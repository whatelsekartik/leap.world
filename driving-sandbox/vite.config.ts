import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    // The sandbox preview is served under a generated host name; allow it.
    allowedHosts: true,
  },
  worker: { format: 'es' },
  build: { target: 'es2022' },
});

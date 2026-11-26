import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    watch: {
      // json-server escribe en data/db.json: evita recargar la página por eso
      ignored: ['**/data/**'],
    },
  },
});

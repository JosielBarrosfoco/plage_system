import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    // Sem source maps em produção: o código-fonte não fica exposto no navegador.
    sourcemap: false,
  },
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
});

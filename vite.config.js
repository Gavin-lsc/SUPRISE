import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react()],
  base: process.env.NODE_ENV === 'production' ? '/SUPRISE/' : '/',
  resolve: {
    alias: {
      '@r3pp/EffectComposer': fileURLToPath(
        new URL('./node_modules/@react-three/postprocessing/dist/EffectComposer.js', import.meta.url)
      ),
      '@r3pp/Bloom': fileURLToPath(
        new URL('./node_modules/@react-three/postprocessing/dist/effects/Bloom.js', import.meta.url)
      )
    }
  }
});

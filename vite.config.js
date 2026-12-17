import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import istanbul from 'vite-plugin-istanbul';

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    // Solo con VITE_COVERAGE=true (npm run dev:cobertura) se instrumenta el código para medir la cobertura E2E
    istanbul({
      include: 'src/**',
      exclude: ['node_modules', 'src/__tests__/**', 'src/test/**'],
      extension: ['.js', '.jsx'],
      requireEnv: true,
    }),
  ],
  base: command === 'build' ? '/biblioteca-valeria-sifontes-pfy2202/' : '/',
  server: {
    port: 3000,
    open: true,
  },
}));

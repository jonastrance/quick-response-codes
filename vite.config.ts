import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from "vite-tsconfig-paths";
import { resolve } from 'path'
import { visualizer } from 'rollup-plugin-visualizer'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const base = env.VITE_BASE && env.VITE_BASE.trim() !== '' ? env.VITE_BASE : './'; // './' for cPanel
  const isAnalyze = mode === 'analyze' || mode === 'analyze-default';
  const useManualChunks = (mode !== 'analyze-default') && (env.MANUAL_CHUNKS ? env.MANUAL_CHUNKS !== '0' : true);

  return {
    base,
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: false, // Disable for production
      rollupOptions: {
        plugins: [
          ...(isAnalyze ? [visualizer({ filename: 'dist/stats.html', template: 'treemap', gzipSize: true, brotliSize: true })] : [])
        ],
        output: {
          manualChunks: useManualChunks ? {
            vendor: ['react', 'react-dom'],
            qr: ['qrcode'],
            ui: ['framer-motion', 'lucide-react']
          } : undefined
        }
      }
    },
    resolve: {
      alias: {
        '@': resolve(__dirname, './src') // Keep in sync with tsconfig paths
      }
    },
    server: {
      port: 3000,
      open: true
    },
    plugins: [
      react({
        babel: {
          plugins: [
            'react-dev-locator',
          ],
        },
      }),
      tsconfigPaths()
    ],
  }
})

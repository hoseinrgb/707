import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const allowedHosts = [];
if (process.env.BASE44_PREVIEW_MODE === '1') {
  allowedHosts.push(`.${process.env.BASE44_SANDBOX_HOST_DOMAIN}`);
}

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    allowedHosts,
    watch: { usePolling: true, interval: 300 },
  },
});

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    // Keep the CRA-style env var names so .env and the Docker build are unchanged.
    envPrefix: 'REACT_APP_',
    build: {
        // CRA emitted to build/; the Dockerfile copies from there.
        outDir: 'build',
    },
    server: {
        port: 3000,
        open: true,
    },
    preview: {
        port: 3000,
    },
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './src/test/setup.js',
        css: true,
        include: ['src/**/*.test.{js,jsx}'],
    },
});

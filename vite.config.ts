import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
// Test config lives in vitest.config.ts
export default defineConfig({
  plugins: [react()],
  server: {
    // the HTML coverage report would otherwise reload the page on every test run
    watch: { ignored: ["**/coverage/**"] },
  },
});

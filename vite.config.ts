// =======================================================
// TEMP FIX: neutralise requireRole si une référence backend s'exécute côté front
// =======================================================
(globalThis as any).requireRole = (globalThis as any).requireRole || (() => true);

import { defineConfig, Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { createServer } from "./server";

// =======================================================
// Configuration principale Vite
// =======================================================
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    fs: {
      allow: [".", "./client", "./shared"],
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "server/**"],
    },
  },
  build: {
    outDir: "dist/spa",
  },
  plugins: [react(), expressPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "./shared"),
    },
  },
}));

// =======================================================
// Plugin Express intégré au Dev Server
// =======================================================
function expressPlugin(): Plugin {
  return {
    name: "express-plugin",
    apply: "serve", // actif uniquement en mode dev
    configureServer(server) {
      const app = createServer();
      // Ajoute l'app Express comme middleware au dev server Vite
      server.middlewares.use(app);
    },
  };
}

import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ command, mode, isPreview }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  if (command === "build") {
    const url = env.VITE_API_URL?.trim() ?? "";
    let api;
    try {
      api = new URL(url);
    } catch {
      throw new Error("Defina VITE_API_URL com a URL absoluta do backend de Atendimento.");
    }
    if (!/^https?:\/\//i.test(url) || api.username || api.password || /[?#]/.test(url)) {
      throw new Error("VITE_API_URL deve ser uma URL HTTP(S) sem credenciais, parâmetros ou fragmento.");
    }
  }

  return {
    define: {
      __ATENDIMENTO_DEMO__: command === "serve" && !isPreview && mode === "demo" && env.VITE_DEMO_AUTH === "true",
    },
    server: {
      port: 5173,
      strictPort: true,
      proxy: {
        "/api": { target: process.env.API_TARGET || "http://127.0.0.1:8081", changeOrigin: true },
      },
    },
  };
});

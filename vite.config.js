import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" lets the built site work from any path,
// including https://julianrobinson.github.io/JulianRobinson/
export default defineConfig({
  plugins: [react()],
  base: "./",
});

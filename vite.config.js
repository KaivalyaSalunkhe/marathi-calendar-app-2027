import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({ base: "./", define: { __BUILD__: JSON.stringify(process.env.VITE_BUILD || "dev") }, build: { target: "es2017" }, plugins: [react()] });

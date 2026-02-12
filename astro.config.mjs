import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";


// Detectar automáticamente si es Vercel
const isVercel = process.env.VERCEL === '1';
const baseUrl = isVercel ? '/' : '/cbl_diseno_web_demo';

export default defineConfig({
  site: isVercel ? 'https://cbl_diseno_web_demo.vercel.app' :  'https://Adrinc.github.io',
  base: baseUrl,
  integrations: [react(), tailwind()],
  output: 'static',
});
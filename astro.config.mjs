import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";

export default defineConfig({
  site: 'https://Adrinc.github.io',
  base: '/cbl_diseno_web_demo',
  integrations: [react(), tailwind()],
  output: 'static',
});
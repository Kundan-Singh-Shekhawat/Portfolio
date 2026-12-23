import { renderToStaticMarkup } from 'react-dom/server';
import { StaticPortfolio } from './src/StaticPortfolio';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: 'static-portfolio',
    transformIndexHtml(html) {
      return html.replace('<div id="root"></div>', () => '<div id="root">' + renderToStaticMarkup(StaticPortfolio()) + '</div>');
    },
  }],
});

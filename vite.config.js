import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { buildCompanyVCard, VCARD_FILENAME } from './src/utils/generateVCard.js';

// Injects canonical / og:url tags when VITE_CARD_URL is set (the deployed NFC page URL).
function canonicalUrl(cardUrl) {
  return {
    name: 'canonical-url',
    transformIndexHtml(html) {
      if (!cardUrl) return html;
      const tags = `<link rel="canonical" href="${cardUrl}" />\n    <meta property="og:url" content="${cardUrl}" />`;
      return html.replace('<!--canonical-->', tags);
    },
  };
}

// Generates a real /Qrious-Tech.vcf file (served in dev, emitted into dist/ on build).
// A static file served as text/vcard is what lets iOS Safari open the "Create New Contact"
// sheet directly, and Android open it straight into the Contacts app.
function companyVCard(cardUrl) {
  const build = () => {
    const photo = fs.readFileSync(path.resolve('src/assets/logo/vcard-photo.jpg')).toString('base64');
    return buildCompanyVCard({ photoBase64: photo, cardUrl });
  };
  return {
    name: 'company-vcard',
    configureServer(server) {
      server.middlewares.use(`/${VCARD_FILENAME}`, (_req, res) => {
        res.setHeader('Content-Type', 'text/vcard; charset=utf-8');
        res.end(build());
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.split('?')[0].endsWith('.vcf')) res.setHeader('Content-Type', 'text/vcard; charset=utf-8');
        next();
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: VCARD_FILENAME, source: build() });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    plugins: [react(), tailwindcss(), canonicalUrl(env.VITE_CARD_URL), companyVCard(env.VITE_CARD_URL)],
    preview: {
      headers: { 'Cache-Control': 'no-cache' },
    },
  };
});

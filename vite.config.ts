import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function resolveProductionSiteUrl(): string {
  const raw =
    process.env.VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : process.env.APP_URL || '');
  return raw.replace(/\/+$/, '');
}

export default defineConfig(() => {
  const siteUrl = resolveProductionSiteUrl();

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Resolves canonical, OG, sitemap.xml, and robots.txt to the real Vercel/production domain at build time.
      {
        name: 'seo-production-urls',
        apply: 'build',
        transformIndexHtml: {
          order: 'post',
          handler(html: string) {
            if (!siteUrl) return html;
            const headTags = [
              `<link rel="canonical" href="${siteUrl}/" />`,
              `<meta property="og:url" content="${siteUrl}/" />`,
            ].join('\n    ');
            return html
              .replace('</head>', `    ${headTags}\n  </head>`)
              .replace('<meta property="og:image" content="/mist-scroll-poster.jpg" />', `<meta property="og:image" content="${siteUrl}/mist-scroll-poster.jpg" />`)
              .replace('<meta name="twitter:image" content="/mist-scroll-poster.jpg" />', `<meta name="twitter:image" content="${siteUrl}/mist-scroll-poster.jpg" />`);
          },
        },
        closeBundle(error?: Error): void {
          if (error || !siteUrl) return;
          const distDir = path.resolve(__dirname, 'dist');
          const sitemapPath = path.join(distDir, 'sitemap.xml');
          const robotsPath = path.join(distDir, 'robots.txt');
          if (fs.existsSync(sitemapPath)) {
            const xml = fs.readFileSync(sitemapPath, 'utf8').replace(/<loc>(\/[^<]*)<\/loc>/g, `<loc>${siteUrl}$1</loc>`);
            fs.writeFileSync(sitemapPath, xml, 'utf8');
          }
          if (fs.existsSync(robotsPath)) {
            const txt = fs.readFileSync(robotsPath, 'utf8').replace('Sitemap: /sitemap.xml', `Sitemap: ${siteUrl}/sitemap.xml`);
            fs.writeFileSync(robotsPath, txt, 'utf8');
          }
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});

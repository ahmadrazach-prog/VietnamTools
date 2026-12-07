import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App.tsx';
import { BRAND_NAME, SITE_URL } from '../src/config/siteConfig.ts';
import { ALL_ROUTES, buildRouteSeoData } from '../src/data/calculatorsRegistry.ts';
import { getRouteSeoConfig } from '../src/seo/seoConfig.ts';

const DEFAULT_SITE_URL = SITE_URL;
const SITE_NAME = BRAND_NAME;

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function resolveSiteBaseUrl(): string {
  const explicitSiteUrl = (process.env.SITE_URL || '').trim();
  if (explicitSiteUrl && /^https?:\/\//i.test(explicitSiteUrl)) {
    return explicitSiteUrl.replace(/\/+$/, '');
  }
  return DEFAULT_SITE_URL;
}

function injectHeadAndContent(template: string, pathname: string, baseUrl: string): string {
  const seo = buildRouteSeoData(pathname, baseUrl);
  const appHtml = renderToString(<App initialPath={pathname} />);

  const safeTitle = escapeHtmlText(seo.title);
  const safeAttrTitle = escapeHtmlAttr(seo.title);
  const safeAttrDesc = escapeHtmlAttr(seo.description);
  const safeAttrKeywords = escapeHtmlAttr(seo.keywordsContent);
  const safeCanonical = escapeHtmlAttr(seo.canonicalUrl);
  const safeOgType = escapeHtmlAttr(seo.ogType);

  const jsonLdBlocks = seo.jsonLdSchemas
    .map(
      (schema) =>
        `    <script type="application/ld+json" data-tinhnhanh-ld="true">${JSON.stringify(schema)}</script>`
    )
    .join('\n');

  let html = template;

  // Ensure <html lang="vi">
  html = html.replace(/<html\b[^>]*>/i, '<html lang="vi">');

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);

  // Replace meta description
  html = html.replace(
    /<meta\s+name="description"[^>]*>/i,
    `<meta name="description" content="${safeAttrDesc}" />`
  );

  const safeSiteName = escapeHtmlAttr(SITE_NAME);

  // Replace OG site_name, type, title & description
  html = html.replace(
    /<meta\s+property="og:site_name"[^>]*>/i,
    `<meta property="og:site_name" content="${safeSiteName}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"[^>]*>/i,
    `<meta property="og:type" content="${safeOgType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[^>]*>/i,
    `<meta property="og:title" content="${safeAttrTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[^>]*>/i,
    `<meta property="og:description" content="${safeAttrDesc}" />`
  );

  // Replace Twitter title & description
  html = html.replace(
    /<meta\s+name="twitter:title"[^>]*>/i,
    `<meta name="twitter:title" content="${safeAttrTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[^>]*>/i,
    `<meta name="twitter:description" content="${safeAttrDesc}" />`
  );

  // Remove any previously injected keywords / canonical / og:url / JSON-LD before injecting fresh per-route head tags
  html = html.replace(/\s*<meta\s+name="keywords"[^>]*>\s*/gi, '\n');
  html = html.replace(/\s*<link\s+rel="canonical"[^>]*>\s*/gi, '\n');
  html = html.replace(/\s*<meta\s+property="og:url"[^>]*>\s*/gi, '\n');
  html = html.replace(
    /\s*<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi,
    '\n'
  );

  const extraHeadTags = [
    `    <meta name="keywords" content="${safeAttrKeywords}" />`,
    `    <link rel="canonical" href="${safeCanonical}" />`,
    `    <meta property="og:url" content="${safeCanonical}" />`,
    jsonLdBlocks,
  ].join('\n');

  html = html.replace(/<\/head>/i, `${extraHeadTags}\n  </head>`);

  // Inject pre-rendered markup into #root
  html = html.replace(/<div id="root">[\s\S]*?<\/div>/i, `<div id="root">${appHtml}</div>`);

  return html;
}

/**
 * Builds dist/404.html. The web server must send it with HTTP status 404 for unknown URLs
 * (see deploy/nginx-swiftcalcvn.conf). No canonical, no JSON-LD, robots noindex.
 */
function render404Html(template: string): string {
  const appHtml = renderToString(<App initialPath="/404-khong-tim-thay/" />);
  const title = 'Không tìm thấy trang (404) | Tính Nhanh VN';
  const description = 'Trang bạn tìm không tồn tại. Quay về trang chủ Tính Nhanh VN để dùng các công cụ tính online miễn phí.';

  let html = template;
  html = html.replace(/<html\b[^>]*>/i, '<html lang="vi">');
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtmlText(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[^>]*>/i,
    `<meta name="description" content="${escapeHtmlAttr(description)}" />`
  );
  html = html.replace(/\s*<meta\s+name="keywords"[^>]*>\s*/gi, '\n');
  html = html.replace(/\s*<link\s+rel="canonical"[^>]*>\s*/gi, '\n');
  html = html.replace(/\s*<meta\s+(property|name)="(og|twitter):[^"]*"[^>]*>\s*/gi, '\n');
  html = html.replace(/\s*<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi, '\n');
  html = html.replace(/<\/head>/i, '    <meta name="robots" content="noindex, follow" />\n  </head>');
  html = html.replace(/<div id="root">[\s\S]*?<\/div>/i, `<div id="root">${appHtml}</div>`);
  return html;
}

function generateSitemapXml(baseUrl: string): string {
  const today = new Date().toISOString().slice(0, 10);
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const urls = ALL_ROUTES.map((route) => {
    const loc = route === '/' ? `${cleanBase}/` : `${cleanBase}${route}`;
    const routeSeo = getRouteSeoConfig(route);
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>${routeSeo.changefreq}</changefreq>`,
      `    <priority>${routeSeo.priority}</priority>`,
      '  </url>',
    ].join('\n');
  }).join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');
}

function generateRobotsTxt(baseUrl: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${cleanBase}/sitemap.xml`, ''].join('\n');
}

function main() {
  const distDir = path.resolve(process.cwd(), 'dist');
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing built template at ${templatePath}. Run "vite build" first.`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const baseUrl = resolveSiteBaseUrl();

  // Must be built from the clean template before index.html is overwritten below.
  fs.writeFileSync(path.join(distDir, '404.html'), render404Html(template), 'utf-8');

  for (const route of ALL_ROUTES) {
    const renderedHtml = injectHeadAndContent(template, route, baseUrl);
    if (route === '/') {
      fs.writeFileSync(templatePath, renderedHtml, 'utf-8');
    } else {
      const slugDir = path.join(distDir, route.replace(/^\/|\/$/g, ''));
      fs.mkdirSync(slugDir, { recursive: true });
      fs.writeFileSync(path.join(slugDir, 'index.html'), renderedHtml, 'utf-8');
    }
  }

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), generateSitemapXml(baseUrl), 'utf-8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), generateRobotsTxt(baseUrl), 'utf-8');

  console.log(
    `[prerender] Pre-rendered ${ALL_ROUTES.length} static routes + sitemap.xml + robots.txt into dist/`
  );
}

main();

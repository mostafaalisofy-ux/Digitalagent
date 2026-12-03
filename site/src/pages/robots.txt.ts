// Staging (default): block all crawling. Production (PUBLIC_STAGE=production): allow everyone, name the search and AI crawlers
// explicitly (GEO, 2026-12-03: being read by AI assistants is wanted), and point to the sitemap and the llms.txt summary.
import { SITE } from '../config/site';
const AI = ['Googlebot', 'Bingbot', 'Google-Extended', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User', 'Applebot', 'Applebot-Extended', 'Amazonbot', 'meta-externalagent', 'DuckAssistBot', 'CCBot'];
export function GET() {
  const body = SITE.preview
    ? '# Staging build: not for search engines.\nUser-agent: *\nDisallow: /\n'
    : [`# SayTamm (قول تم): search engines and AI assistants are welcome. Summary for language models: ${new URL('/llms.txt', SITE.url).href}`,
       ...AI.map((ua) => `User-agent: ${ua}\nAllow: /\n`), 'User-agent: *\nAllow: /\n', `Sitemap: ${new URL('/sitemap.xml', SITE.url).href}`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

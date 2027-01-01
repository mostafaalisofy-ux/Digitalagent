// IndexNow (D-058): tells Bing (which powers ChatGPT search and Copilot), Yandex, Seznam and Naver that pages changed,
// so they recrawl within hours instead of weeks. The key file is public/323909eab99b56ee1d7b3701de8a4a9c.txt (it must stay live at the site root).
// Usage after a deploy: node scripts/indexnow.mjs            -> submits every URL in the live sitemap
//                       node scripts/indexnow.mjs /ar/ /en/  -> submits only these paths
const HOST = 'www.saytamm.com', KEY = '323909eab99b56ee1d7b3701de8a4a9c';
const args = process.argv.slice(2);
let urls;
if (args.length) urls = args.map((p) => new URL(p, `https://${HOST}`).href);
else {
  const sm = await (await fetch(`https://${HOST}/sitemap.xml`, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; SayTamm-IndexNow)' } })).text();
  urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }) });
console.log('IndexNow', r.status, r.statusText, '-', urls.length, 'URLs');

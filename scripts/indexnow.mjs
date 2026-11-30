// Submits every URL in the live sitemap to IndexNow (Bing, Yandex, etc.).
// Run manually after a deploy:  npm run indexnow
const HOST = 'www.avenixstudios.com';
const KEY = 'a53b75f715a1280a9a65af2dbe9e8abe';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;

const res = await fetch(SITEMAP_URL);
if (!res.ok) throw new Error(`Sitemap fetch failed: ${res.status}`);
const xml = await res.text();
const urlList = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) throw new Error('No URLs found in sitemap');

const submit = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs -> ${submit.status} ${submit.statusText}`);
if (!submit.ok) {
  console.error(await submit.text());
  process.exit(1);
}

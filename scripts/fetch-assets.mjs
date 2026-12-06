// Downloads free-licence images from Wikimedia Commons for a video.
// Usage: node scripts/fetch-assets.mjs scripts/assets-tech.json public/tech-assets/raw
// Keeps only Public Domain, CC0, CC BY and CC BY-SA files (no NC / ND) and writes credits.json.
import fs from 'node:fs';
import path from 'node:path';

const [listFile, outDir] = process.argv.slice(2);
const {perQuery = 4, width = 1280, queries} = JSON.parse(fs.readFileSync(listFile, 'utf8'));
fs.mkdirSync(outDir, {recursive: true});
const UA = 'HiddenMechanicsAssetFetcher/1.0 (GitHub Actions; educational video production)';
const ok = (lic) => /public domain|^pd|cc0|cc[- ]by(-sa)?[- ]?\d|^cc by/i.test(lic) && !/nc|nd/i.test(lic.replace(/cc0/i, ''));
const strip = (h = '') => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const credits = fs.existsSync(path.join(outDir, 'credits.json')) ? JSON.parse(fs.readFileSync(path.join(outDir, 'credits.json'), 'utf8')) : {};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (const [key, q] of Object.entries(queries)) {
  if (Object.keys(credits).some((k) => k.startsWith(`${key}-`))) continue;
  await sleep(3000);
  const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=25&gsrsearch=${encodeURIComponent(q + ' filetype:bitmap')}&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=${width}`;
  let pages = [];
  try {
    const r = await fetch(url, {headers: {'User-Agent': UA}});
    const j = await r.json();
    pages = Object.values(j.query?.pages ?? {}).sort((a, b) => a.index - b.index);
  } catch (e) {
    console.log(`! ${key}: ${e.message}`);
    continue;
  }
  let n = 0;
  for (const p of pages) {
    if (n >= perQuery) break;
    const ii = p.imageinfo?.[0];
    if (!ii || !/jpeg|png/.test(ii.mime)) continue;
    const m = ii.extmetadata ?? {};
    const lic = strip(m.LicenseShortName?.value);
    if (!ok(lic)) continue;
    const ext = ii.mime.includes('png') ? 'png' : 'jpg';
    const name = `${key}-${n + 1}.${ext}`;
    await sleep(1500);
    try {
      const img = await fetch(ii.thumburl ?? ii.url, {headers: {'User-Agent': UA}});
      if (!img.ok) {
        console.log(`! ${name}: HTTP ${img.status}`);
        continue;
      }
      fs.writeFileSync(path.join(outDir, name), Buffer.from(await img.arrayBuffer()));
    } catch {
      continue;
    }
    credits[name] = {title: p.title, page: ii.descriptionurl, license: lic, author: strip(m.Artist?.value).slice(0, 200), desc: strip(m.ImageDescription?.value).slice(0, 200)};
    console.log(`${name}  ${lic}  ${p.title}`);
    n++;
  }
  if (n === 0) console.log(`- ${key}: nothing usable for "${q}"`);
}
fs.writeFileSync(path.join(outDir, 'credits.json'), JSON.stringify(credits, null, 2));

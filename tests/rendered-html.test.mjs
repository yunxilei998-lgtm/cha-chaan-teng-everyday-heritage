import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const outputRoot = new URL("../out/", import.meta.url);

test("exports a complete GitHub Pages document", async () => {
  const html = await readFile(new URL("index.html", outputRoot), "utf8");

  assert.match(html, /<title>Cha Chaan Teng: Everyday Heritage<\/title>/i);
  assert.match(html, /id="references"/);
  assert.match(html, /Work in progress/i);
  assert.match(html, /García-Santiago/);
  assert.match(html, /10\.1075\/ll\.25031\.sew/);
  assert.match(html, /10\.1108\/DLP-11-2017-0043/);
  assert.match(html, /web-sustainability-guidelines-20260702/);
  assert.match(
    html,
    /\/cha-chaan-teng-everyday-heritage\/_next\/static\//,
  );
});

test("keeps the static site independent of external fonts and trackers", async () => {
  const html = await readFile(new URL("index.html", outputRoot), "utf8");

  assert.doesNotMatch(html, /fonts\.googleapis\.com|use\.typekit\.net/i);
  assert.doesNotMatch(html, /google-analytics|googletagmanager|facebook\.net/i);
  await access(new URL(".nojekyll", outputRoot));
});

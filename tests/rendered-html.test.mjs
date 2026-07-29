import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const outputRoot = new URL("../out/", import.meta.url);

test("exports a complete GitHub Pages document", async () => {
  const html = await readFile(new URL("index.html", outputRoot), "utf8");

  assert.match(html, /<title>Cha Chaan Teng: Everyday Heritage<\/title>/i);
  assert.match(html, /id="references"/);
  assert.doesNotMatch(html, /Work in progress/i);
  assert.match(html, /Everyday belonging, memory and social relationships/i);
  assert.match(html, /Local adaptation as cultural translation/i);
  assert.match(html, /Case \/ Why cha chaan teng/i);
  assert.match(html, /Place \/ Why Sheffield/i);
  assert.match(html, /The wider project combines literature, interviews, observation and website-making/i);
  assert.match(html, /long-term archiving/i);
  assert.match(html, /Daily interaction creates a bond between customers and staff/i);
  assert.match(html, /A heritage project can provide more context/i);
  assert.match(html, /Two anonymised semi-structured interviews/i);
  assert.match(html, /Yunxi Lei/);
  assert.match(html, /University College Cork/);
  assert.match(html, /Orla Murphy/);
  assert.doesNotMatch(html, /tea restaurant/i);
  assert.doesNotMatch(html, /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/u);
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

import assert from "node:assert/strict";
const base = process.env.PORTFOLIO_TEST_URL ?? "http://127.0.0.1:3003";
const imageUrl = "https://sufyaankhateeb.site/share-image";
for (const path of ["/", "/projects/placement-app"]) {
  const response = await fetch(new URL(path, base), { headers: { "User-Agent": "WhatsApp/2.24" } });
  assert.equal(response.status, 200);
  const html = await response.text();
  for (const tag of [
    `property="og:image" content="${imageUrl}"`,
    'property="og:image:width" content="1200"',
    'property="og:image:height" content="630"',
    'name="twitter:card" content="summary_large_image"',
  ]) assert.ok(html.includes(tag), `${path}: missing ${tag}`);
  assert.ok(html.includes('property="og:title"'));
  assert.ok(html.includes('property="og:description"'));
  if (path === "/") assert.ok(html.includes("Thoughtful software."));
  else assert.ok(html.includes('property="og:url" content="https://sufyaankhateeb.site/projects/placement-app"'));
  console.log(`Sharing metadata: ${path}`);
}
const response = await fetch(new URL("/share-image", base));
assert.equal(response.status, 200);
assert.ok(response.headers.get("content-type")?.includes("image/png"));
const png = Buffer.from(await response.arrayBuffer());
assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
assert.equal(png.readUInt32BE(16), 1200);
assert.equal(png.readUInt32BE(20), 630);
console.log(`Sharing image: 1200×630 PNG, ${Math.round(png.length / 1024)} KB`);

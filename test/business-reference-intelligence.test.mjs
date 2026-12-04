import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("business reference evidence index preserves 20 sites and render boundaries", async () => {
  const index = JSON.parse(await fs.readFile(path.join(root, "docs/reference-intelligence/business-site-evidence-index.json"), "utf8"));
  const resources = JSON.parse(await fs.readFile(path.join(root, "docs/reference-intelligence/resource-catalogue.json"), "utf8"));
  const manifest = JSON.parse(await fs.readFile(path.join(root, "docs/reference-intelligence/business-site-render-manifest-2026-12-04.json"), "utf8"));
  const review = await fs.readFile(path.join(root, "docs/reference-intelligence/business-site-render-review-2026-12-04.md"), "utf8");

  assert.equal(index.references.length, 20);
  assert.equal(new Set(index.references.map(site => site.id)).size, 20);
  assert.equal(index.references[0].id, "SITE-01");
  assert.equal(index.references[19].id, "SITE-20");
  assert.equal(index.capture.usable_viewport_pages, 37);
  assert.equal(index.capture.expected_viewport_pages, 40);
  assert.deepEqual(index.capture.partial_sites, ["SITE-06"]);
  assert.deepEqual(index.capture.blocked_sites, ["SITE-13"]);
  assert.equal(resources.resources.length, 80);
  assert.equal(manifest.sites.length, 20);
  assert.ok(index.references.every(site => site.promotion !== "PROMOTED"));
  assert.match(review, /Dellarocco.*MOBILE OVERFLOW OBSERVED/s);
  assert.match(review, /Oasi.*SIGNAL ONLY/s);
});

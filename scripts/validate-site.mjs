import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const root = process.cwd();
const pages = ["index.html", "comparateur.html", "catalogue.html", "privacy.html", "terms.html"];
const pageIds = new Map();

function idsIn(source) {
  return [...source.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
}

for (const page of pages) {
  const fullPath = resolve(root, page);
  assert.ok(existsSync(fullPath), "Missing page: " + page);
  const html = readFileSync(fullPath, "utf8");
  const ids = idsIn(html);
  assert.equal(new Set(ids).size, ids.length, "Duplicate id in " + page);
  pageIds.set(page, new Set(ids));

  assert.match(html, /http-equiv=["']Content-Security-Policy["']/i, "Missing CSP in " + page);
  assert.match(html, /script-src 'self'/, "CSP must restrict scripts to same-origin files in " + page);
  assert.doesNotMatch(html, /<style[\s>]/i, "Inline style block found in " + page);
  assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)[^>]*>/i, "Inline script found in " + page);
  assert.doesNotMatch(html, /\sstyle=["']/i, "Inline style attribute found in " + page);
  assert.doesNotMatch(html, /\son[a-z]+\s*=/i, "Inline event handler found in " + page);

  const attributes = [...html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)].map(match => match[1]);
  for (const value of attributes) {
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(value)) continue;
    const [targetPath, fragment] = value.split("#");
    const destination = targetPath
      ? resolve(root, dirname(page), decodeURIComponent(targetPath.split("?")[0]))
      : fullPath;
    assert.ok(existsSync(destination), "Broken local link/resource in " + page + ": " + value);

    if (fragment && destination.toLowerCase().endsWith(".html")) {
      const destinationPage = pages.find(candidate => resolve(root, candidate) === destination);
      if (destinationPage) {
        const targetIds = pageIds.get(destinationPage) ?? new Set(idsIn(readFileSync(destination, "utf8")));
        assert.ok(targetIds.has(decodeURIComponent(fragment)), "Broken anchor in " + page + ": " + value);
      }
    }
  }

  for (const match of html.matchAll(/<a\b[^>]*target=["']_blank["'][^>]*>/gi)) {
    assert.match(match[0], /rel=["'][^"']*noopener/i, "External new-tab link needs rel=noopener in " + page);
  }
}

const index = readFileSync(resolve(root, "index.html"), "utf8");
const app = readFileSync(resolve(root, "assets/js/app.js"), "utf8");
const css = readFileSync(resolve(root, "assets/css/site.css"), "utf8");
const comparatorCss = readFileSync(resolve(root, "assets/css/comparator.css"), "utf8");
const comparatorJs = readFileSync(resolve(root, "assets/js/comparator.js"), "utf8");
const comparatorPage = readFileSync(resolve(root, "comparateur.html"), "utf8");
const catalogueCss = readFileSync(resolve(root, "assets/css/catalogue.css"), "utf8");
const catalogueJs = readFileSync(resolve(root, "assets/js/catalogue.js"), "utf8");
const cataloguePage = readFileSync(resolve(root, "catalogue.html"), "utf8");
const catalogueData = JSON.parse(readFileSync(resolve(root, "assets/data/provider-catalogue.json"), "utf8"));
const robots = readFileSync(resolve(root, "robots.txt"), "utf8");
const sitemap = readFileSync(resolve(root, "sitemap.xml"), "utf8");

assert.match(index, /id=["']privacyConsent["'][^>]*required/i, "Consent checkbox must be required");
assert.doesNotMatch(index, /<input[^>]*type=["']email["'][^>]*required/i, "Email should remain optional");
assert.match(app, /https:\/\/wa\.me\/243839111911\?text=/, "Official WhatsApp endpoint is missing");
assert.doesNotMatch(index + app, /243827060899/, "An obsolete WhatsApp number is present");
assert.doesNotMatch(app, /innerHTML|document\.write\s*\(|eval\s*\(/, "Unsafe DOM/code execution API detected");
assert.match(index, /href=["']comparateur\.html["']/, "Main navigation must link to the comparison tool");
assert.match(index, /href=["']catalogue\.html["']/, "Main navigation must link to the provider catalogue");

assert.match(comparatorPage, /id=["']compareForm["']/, "Comparator form is missing");
assert.match(comparatorPage, /href=["']catalogue\.html["']/, "Comparator must link to the provider catalogue");
assert.match(comparatorJs, /https:\/\/wa\.me\/243839111911\?text=/, "Comparator must use the official WhatsApp destination");
assert.doesNotMatch(comparatorJs, /innerHTML|document\.write\s*\(|eval\s*\(/, "Unsafe comparator DOM/code execution API detected");
assert.match(comparatorJs, /lowestPrice \/ provider\.price/, "Transparent relative-cost calculation is missing");

assert.match(cataloguePage, /id=["']catalogueGrid["']/, "Catalogue grid is missing");
assert.match(catalogueJs, /assets\/data\/provider-catalogue\.json/, "Catalogue data path is missing from its loader");
assert.match(catalogueJs, /fetch\("assets\/data\/provider-catalogue\.json"\)/, "Catalogue must load its structured data");
assert.doesNotMatch(catalogueJs, /innerHTML|document\.write\s*\(|eval\s*\(/, "Unsafe catalogue DOM/code execution API detected");
assert.match(catalogueJs, /link\.rel = "noopener noreferrer"/, "Catalogue source links must protect new tabs");
assert.equal((catalogueCss.match(/\{/g) ?? []).length, (catalogueCss.match(/\}/g) ?? []).length, "Catalogue CSS braces are unbalanced");
assert.equal((comparatorCss.match(/\{/g) ?? []).length, (comparatorCss.match(/\}/g) ?? []).length, "Comparator CSS braces are unbalanced");

assert.equal(catalogueData.verifiedAt, "2026-12-07", "Catalogue verification date must be explicit");
assert.ok(catalogueData.entries.length >= 4, "Catalogue should contain at least four documented listings");
const ids = new Set();
for (const entry of catalogueData.entries) {
  assert.ok(entry.id && !ids.has(entry.id), "Catalogue entry IDs must be present and unique");
  ids.add(entry.id);
  assert.ok(["hosting", "domain"].includes(entry.category), "Unknown catalogue category in " + entry.id);
  assert.ok(entry.provider && entry.plan, "Provider and plan are required in " + entry.id);
  assert.ok(entry.sources.length >= 1, "At least one source is required in " + entry.id);
  assert.equal(entry.lastUpdated, catalogueData.verifiedAt, "Each entry needs an explicit verification date: " + entry.id);
  for (const source of entry.sources) {
    assert.match(source.url, /^https:\/\//, "Official HTTPS source is required in " + entry.id);
    assert.ok(source.label.fr && source.label.en, "Source labels must be bilingual in " + entry.id);
  }
  for (const key of ["price", "upfront", "renewal", "billing", "features", "payment", "regional", "note"]) {
    assert.ok(entry[key].fr && entry[key].en, "Bilingual " + key + " field is required in " + entry.id);
  }
}

assert.match(robots, /Sitemap:\s*https:\/\/henrinico-king\.github\.io\/hking-pronet\/sitemap\.xml/);
assert.match(sitemap, /catalogue\.html/);
assert.match(sitemap, /privacy\.html/);
assert.match(sitemap, /terms\.html/);
assert.equal((css.match(/\{/g) ?? []).length, (css.match(/\}/g) ?? []).length, "Main CSS braces are unbalanced");

console.log("Static validation passed: " + pages.length + " HTML pages, local links/assets, CSP baseline, forms, comparator and " + catalogueData.entries.length + " documented catalogue listings.");

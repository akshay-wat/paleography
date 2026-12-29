const test = require("node:test");
const assert = require("node:assert/strict");

// Node 22 TypeScript dosyalarını dönüştürerek doğrudan sınayabilir.
const { normalizeLatin, compareLatin } = require("../src/app/practice.ts");
const { passages, scripts, allExcerpts } = require("../src/app/corpus.ts");

test("Türkçe büyük/küçük harf ve noktalama", () => {
  assert.equal(normalizeLatin("  İRAN, ŞAHI!   "), "iran şahı");
  assert.equal(normalizeLatin("Londra’da"), "londrada");
  assert.equal(compareLatin("İŞİ", "işi.").complete, true);
  assert.equal(compareLatin("isi", "işi").complete, false);
});
test("Tek eksik karakter sonraki doğru karakterleri bozmamalı", () => {
  const result = compareLatin("guneş", "güneş");
  assert.equal(result.edits, 1);
  const missing = compareLatin("dman", "duman");
  assert.equal(missing.edits, 1);
  assert.equal(missing.typed.filter(mark => mark.kind === "correct").length, 4);
  assert.equal(missing.expected.filter(mark => mark.kind === "missing").length, 1);
});
test("Boş deneme tamamlandı sayılmamalı", () => {
  assert.equal(compareLatin("", "bir").complete, false);
});
test("Her bölümün kimliği, kaynağı ve yazı sistemi doğru tanımlanmış", () => {
  assert.equal(allExcerpts.length, 15);
  assert.equal(new Set(allExcerpts.map(item => item.id)).size, allExcerpts.length);
  for (const passage of passages) {
    assert.ok(scripts[passage.scriptId]);
    assert.ok(passage.page > 0);
    for (const excerpt of passage.excerpts) {
      assert.match(excerpt.original, /[\u0590-\u05FF]/);
      assert.ok(excerpt.latin.length > 0);
      for (const w of excerpt.examples) {
        assert.ok(excerpt.original.includes(w.original), `${excerpt.id}: ${w.original}`);
        assert.ok(normalizeLatin(excerpt.latin).includes(normalizeLatin(w.latin)), `${excerpt.id}: ${w.latin}`);
      }
    }
  }
});

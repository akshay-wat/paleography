const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const { JSDOM } = require("jsdom");

// Gerçek React bileşenini bir DOM içinde sınamak için TSX sözdizimini dönüştür.
require.extensions[".tsx"] = function(module, filename) {
  const result = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions:{module:ts.ModuleKind.CommonJS, jsx:ts.JsxEmit.ReactJSX, esModuleInterop:true}
  });
  module._compile(result.outputText, filename);
};
require.extensions[".ts"] = function(module, filename) {
  const result = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions:{module:ts.ModuleKind.CommonJS, jsx:ts.JsxEmit.ReactJSX}
  });
  module._compile(result.outputText, filename);
};

test("Aktarım açma, bölüm geçişi, harf örnekleri ve tema", async () => {
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {url:"https://example.invalid", pretendToBeVisual:true});
  global.window = dom.window;
  global.document = dom.window.document;
  global.localStorage = dom.window.localStorage;
  global.IS_REACT_ACT_ENVIRONMENT = true;
  dom.window.matchMedia = () => ({matches:false});
  const React = require("react");
  const { createRoot } = require("react-dom/client");
  const Home = require("../src/app/page.tsx").default;
  const root = createRoot(document.getElementById("root"));
  const findButton = label => [...document.querySelectorAll("button")].find(button => button.textContent.trim() === label);
  try {
    await React.act(async () => {root.render(React.createElement(Home));});
    assert.ok(document.querySelector(".hidden-answer"));
    const modules = [...document.querySelectorAll(".module-button")];
    assert.equal(modules.length, 3);
    assert.ok(document.querySelector(".project-intro .theme-button"));
    assert.equal(document.querySelector(".module-header .theme-button"),null);
    assert.ok(document.querySelector(".project-intro p").textContent.includes("azınlıklarının"));
    await React.act(async () => {modules[0].click();});
    assert.equal(document.querySelector('[data-code="KeyU"] .key-hebrew').textContent, "θ");
    assert.ok(document.querySelector(".construction"));
    assert.equal(document.querySelector("textarea"), null);
    await React.act(async () => {modules[2].click();});
    assert.equal(document.querySelector('[data-code="KeyQ"] .key-hebrew').textContent, "խ");
    assert.ok(document.querySelector(".construction"));
    await React.act(async () => {modules[1].click();});
    assert.ok(document.querySelector(".hidden-answer"));
    assert.equal(document.querySelectorAll("button.key-cap").length, 27);
    assert.equal(document.querySelector('[data-code="KeyI"] .key-hebrew').textContent,"ן");
    const layout = document.querySelector(".keyboard-select select");
    await React.act(async () => {
      layout.value="hebrew-2018";
      layout.dispatchEvent(new dom.window.Event("change",{bubbles:true}));
    });
    assert.equal(document.querySelector('[data-code="KeyQ"] .key-hebrew').textContent,"ץ");
    assert.equal(document.querySelector('[data-code="KeyW"] .key-hebrew').textContent,"ן");
    assert.equal(document.querySelectorAll("button.key-cap").length,27);
    await React.act(async () => {
      layout.value="hebrew-standard";
      layout.dispatchEvent(new dom.window.Event("change",{bubbles:true}));
    });
    assert.equal(document.querySelector(".module-button.active .module-title").textContent, "İbrani Harfli Türkçesi");
    assert.equal(document.querySelector(".latin-reference"), null);
    assert.equal(findButton("Karşılaştır").disabled, true);
    const textarea = document.querySelector("textarea");
    await React.act(async () => {
      Object.getOwnPropertyDescriptor(dom.window.HTMLTextAreaElement.prototype, "value").set.call(textarea, "Bu istasyonun");
      textarea.dispatchEvent(new dom.window.Event("input", {bubbles:true}));
    });
    assert.equal(findButton("Karşılaştır").disabled, false);
    await React.act(async () => {findButton("Karşılaştır").click();});
    assert.ok(document.querySelector(".latin-reference").textContent.includes("Avrupa"));
    assert.ok(document.querySelector(".feedback"));
    await React.act(async () => {findButton("Sonraki →").click();});
    assert.ok(document.querySelector(".hidden-answer"));
    assert.ok(document.querySelector(".source-text").textContent.includes("שימדי"));
    await React.act(async () => {document.querySelector(".key").click();});
    assert.ok(document.querySelector(".glyph-panel"));
    assert.ok(document.querySelector(".word-example"));
    await React.act(async () => {document.querySelector(".theme-button").click();});
    assert.equal(document.documentElement.dataset.theme, "dark");
    assert.equal(JSON.parse(localStorage.getItem("judeo-turkish-v1")).theme, "dark");
    await React.act(async () => {findButton("← Önceki").click();});
    assert.ok(document.querySelector(".latin-reference"));
    assert.equal(document.querySelector("textarea").value, "Bu istasyonun");
  } finally {
    await React.act(async () => {root.unmount();});
    dom.window.close();
  }
});





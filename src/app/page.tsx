"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { allExcerpts, passages, scripts } from "./corpus";
import { compareLatin, Mark, normalizeLatin } from "./practice";
import { hebrewLetter, keyboardRows, layoutLabels, type KeyboardId } from "./keyboard";

type Attempt = { answer: string; checked: boolean };
type SavedState = { activeId: string; attempts: Record<string, Attempt>; theme: "light" | "dark" };
const KEY = "judeo-turkish-v1";

// Her yazı geleneği ayrı bir modül olarak eklenebilir.
// Başlıklardaki diğer alfabeli karşılıklar geçici sesletim aktarımlarıdır.
const modules = [
  { id:"karamanli", title:"Karamanlıca", native:"Καραμανλίτζα", language:"tr-Grek", direction:"ltr", available:false },
  { id:"hebrew", title:"İbrani Harfli Türkçesi", native:"איבראני חארפ'לי טיוורקג''הסי", language:"tr-Hebr", direction:"rtl", available:true },
  { id:"armenian", title:"Ermeni Harfli Türkçesi", native:"Էրմէնի հարֆլի թիւրքչէսի", language:"tr-Armn", direction:"ltr", available:false },
] as const;
type ModuleId = typeof modules[number]["id"];

function Marks({ marks }: { marks: Mark[] }) {
  return <>{marks.map((mark, i) => <span key={i} className={`letter-${mark.kind}`}>{mark.text}</span>)}</>;
}
function Highlight({ text, glyph }: { text: string; glyph: string | null }) {
  return <>{Array.from(text).map((character, i) =>
    character === glyph ? <mark key={i}>{character}</mark> : character
  )}</>;
}

export default function Home() {
  const [moduleId, setModuleId] = useState<ModuleId>("hebrew");
  const [hebrewLayout, setHebrewLayout] = useState<"hebrew-standard" | "hebrew-2018">("hebrew-standard");
  const keyboardId: KeyboardId = moduleId === "hebrew" ? hebrewLayout : moduleId === "karamanli" ? "greek" : "armenian-eastern";
  const selectedModule = modules.find(item => item.id === moduleId) ?? modules[1];
  const [activeId, setActiveId] = useState(allExcerpts[0].id);
  const [attempts, setAttempts] = useState<Record<string, Attempt>>({});
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [ready, setReady] = useState(false);
  const [showAlphabet, setShowAlphabet] = useState(true);
  const [glyph, setGlyph] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // İlerleme ve görünüm tercihi yalnızca bu tarayıcıda saklanır.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as SavedState | null;
      if (saved) {
        if (allExcerpts.some(x => x.id === saved.activeId)) setActiveId(saved.activeId);
        if (saved.theme === "dark" || saved.theme === "light") setTheme(saved.theme);
        if (saved.attempts && typeof saved.attempts === "object") {
          const safe: Record<string, Attempt> = {};
          for (const item of allExcerpts) {
            const value = saved.attempts[item.id];
            if (value && typeof value.answer === "string") safe[item.id] = {answer:value.answer.slice(0, 1000), checked:value.checked === true && !!normalizeLatin(value.answer)};
          }
          setAttempts(safe);
        }
      } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) setTheme("dark");
    } catch { /* Saklama alanı kullanılamasa da alıştırmalar çalışır. */ }
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify({ activeId, attempts, theme } satisfies SavedState)); }
    catch { /* Gizli gezinmede kalıcı kayıt mümkün olmayabilir. */ }
  }, [activeId, attempts, theme, ready]);

  const index = allExcerpts.findIndex(item => item.id === activeId);
  const active = allExcerpts[index < 0 ? 0 : index];
  const passage = active.passage;
  const script = scripts[passage.scriptId];
  const attempt = attempts[active.id] ?? {answer:"", checked:false};

  const comparison = attempt.checked ? compareLatin(attempt.answer, active.latin) : null;
  const checkedCount = allExcerpts.filter(item => attempts[item.id]?.checked).length;
  const countCorrect = allExcerpts.filter(item => attempts[item.id]?.checked && normalizeLatin(attempts[item.id].answer) === normalizeLatin(item.latin)).length;

  // Yanıt açılmadan önce harf örnekleri diğer parçalardan gelir.
  // Böylece öğrenen tek bir harfe bakabilir, fakat mevcut yanıtı bütünüyle görmez.
  const examples = useMemo(() => {
    if (!glyph) return [];
    const seen = new Set<string>();
    return allExcerpts
      .filter(item => item.passage.scriptId === passage.scriptId && (attempt.checked || item.id !== active.id))
      .flatMap(item => item.examples.map(example => ({...example, sourceTitle:item.passage.title, sourcePage:item.passage.page})))
      .filter(example => {
        const key = example.original + "|" + example.latin;
        if (!example.original.includes(glyph) || seen.has(key)) return false;
        seen.add(key);
        return true;
      }).slice(0, 6);
  }, [glyph, active.id, attempt.checked, passage.scriptId]);

  function go(id: string) {
    if (!allExcerpts.some(item => item.id === id)) return;
    setActiveId(id);
    setGlyph(null);
  }
  function move(delta: number) {
    const target = allExcerpts[index + delta];
    if (target) go(target.id);
  }
  function updateAnswer(answer: string) {
    setAttempts(previous => ({...previous, [active.id]: {answer:answer.slice(0, 1000), checked:attempt.checked && !!normalizeLatin(answer)}}));
  }
  function check() {
    if (!normalizeLatin(attempt.answer)) return;
    setAttempts(previous => ({...previous, [active.id]: {...attempt, checked:true}}));
  }
  function clear() {
    setAttempts(previous => ({...previous, [active.id]: {answer:"", checked:false}}));
    inputRef.current?.focus();
  }

  return (
    <main className="trainer">
      <header className="module-header">
        <nav className="module-selector" aria-label="Yazı sistemleri">
          {modules.map(item => (
            <button key={item.id} type="button" className={`module-button ${moduleId === item.id ? "active" : ""}`} aria-pressed={moduleId === item.id} onClick={() => {setModuleId(item.id); setGlyph(null);}}>
              <span className={`module-native ${item.id}`} lang={item.language} dir={item.direction}>{item.native}</span>
              <span className="module-title">{item.title}</span>
            </button>
          ))}
        </nav>
      </header>

      <section className="project-intro" aria-label="Proje hakkında">
        <p>Bu araç, Osmanlı tarihçilerinin farklı Osmanlı azınlıklarının kullandığı yazı sistemlerini öğrenmelerine yardımcı olmak amacıyla geliştirilmektedir. İlk sürüme ilişkin görüş ve önerilerinizi <a href="mailto:akshay.arora@uwaterloo.ca">akshay.arora@uwaterloo.ca</a> adresine iletebilirsiniz.</p>
        <button className="theme-button" aria-label={theme === "dark" ? "Açık temaya geç" : "Koyu temaya geç"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          <span aria-hidden="true" className="theme-symbol">{theme === "dark" ? "☀" : "☾"}</span>
          <span>{theme === "dark" ? "Açık" : "Koyu"}</span>
        </button>
      </section>

      {!selectedModule.available ? (
        <section className="construction" aria-live="polite">
          <h2>{selectedModule.title}</h2>
          <p>Bu bölüm henüz geliştirme aşamasındadır.</p>
        </section>
      ) : <>
        <div className="selection-row">
          <div className="selection passage-select">
            <label htmlFor="passage-select" className="label">Metin</label>
            <div className="select-shell">
              <select id="passage-select" value={passage.id} onChange={event => { const selected = passages.find(p => p.id === event.target.value); if (selected) go(selected.excerpts[0].id); }}>
                {passages.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
              </select>
            </div>
          </div>
          <div className="selection part-select">
            <label className="label" htmlFor="excerpt-select">Bölüm</label>
            <div className="select-shell">
              <select id="excerpt-select" value={active.id} onChange={event => go(event.target.value)}>
                {passage.excerpts.map((item, i) => <option value={item.id} key={item.id}>{i+1} / {passage.excerpts.length}</option>)}
              </select>
            </div>
          </div>
          <div className="progress-info">
            <span className="progress-label">{countCorrect} / {allExcerpts.length} tamamlandı</span>
            <div className="progress-track" role="progressbar" aria-label="Tamamlanan bölümler" aria-valuenow={countCorrect} aria-valuemax={allExcerpts.length} aria-valuemin={0}>
              <div style={{width:`${countCorrect/allExcerpts.length*100}%`}} />
            </div>
            <span className="source-label">{checkedCount} denendi</span>
          </div>
        </div>

        <section className="practice" aria-label="Metin aktarımı">
          <div className="source-row"><h2>{passage.title}</h2></div>
          <div className="parallel">
            <article className="reading-card latin-card">
              <div className="label-row"><span className="label">Latin harfli aktarım</span></div>
              {attempt.checked ? <p className="latin-reference" lang="tr">{active.latin}</p> :
                <div className="hidden-answer"><div className="hidden-symbol" aria-hidden="true">—</div><p>Karşılaştırınca açılır</p></div>}
            </article>
            <article className="reading-card hebrew-card">
              <div className="label-row"><span className="label">{script.name}</span><span className="source-label" aria-hidden="true">←</span></div>
              <p className="source-text" lang={script.language} dir={script.direction}><Highlight text={active.original} glyph={glyph} /></p>
            </article>
          </div>
          {active.note && <p className="excerpt-note">{active.note}</p>}

          <form onSubmit={event => {event.preventDefault(); check();}}>
            <div className="label-row answer-label"><label className="label" htmlFor="answer">Aktarımınız</label><button type="button" className="text-button" onClick={clear} disabled={!attempt.answer}>Temizle</button></div>
            <textarea id="answer" autoComplete="off" spellCheck={false} autoCorrect="off" autoCapitalize="none" ref={inputRef} value={attempt.answer} maxLength={1000} dir="ltr" lang="tr" placeholder="Latin harfleriyle yazın…" onChange={event => updateAnswer(event.target.value)} />
            {comparison && <div className="feedback" aria-live="polite">
              <p className={comparison.complete ? "success" : "feedback-title"}>{comparison.complete ? "Kaynakla eşleşiyor" : `${comparison.edits} fark`}</p>
              {!comparison.complete && <div className="feedback-grid"><div><span className="label">Aktarımınız</span><p><Marks marks={comparison.typed} /></p></div><div><span className="label">Kaynak</span><p><Marks marks={comparison.expected} /></p></div></div>}
              {!comparison.complete && <p className="legend"><span className="letter-correct">Eşleşen</span> · <span className="letter-incorrect">Farklı</span> · <span className="letter-missing">Eksik</span></p>}
            </div>}
            <div className="practice-controls">
              <button className="nav-button" type="button" disabled={index <= 0} onClick={() => move(-1)}>← Önceki</button>
              <button type="submit" className="primary" disabled={!normalizeLatin(attempt.answer)}>{attempt.checked ? "Yeniden karşılaştır" : "Karşılaştır"}</button>
              <button className="nav-button" type="button" disabled={index >= allExcerpts.length-1} onClick={() => move(1)}>Sonraki →</button>
            </div>
          </form>
        </section>

      </>}

      <section className="alphabet-section" aria-label="Klavye">
        <div className="label-row alphabet-header">
          <h2>Klavye</h2>
          <div className="keyboard-options">
            {moduleId === "hebrew" ? <div className="select-shell keyboard-select"><select aria-label="İbrani klavye düzeni" value={hebrewLayout} onChange={event => {setHebrewLayout(event.target.value as typeof hebrewLayout); setGlyph(null);}}>
              <option value="hebrew-standard">{layoutLabels["hebrew-standard"]}</option>
              <option value="hebrew-2018">{layoutLabels["hebrew-2018"]}</option>
            </select></div> : <span className="source-label">{layoutLabels[keyboardId]}</span>}
            <button className="text-button" aria-expanded={showAlphabet} aria-controls="alphabet" onClick={() => setShowAlphabet(value => !value)}>{showAlphabet ? "Gizle" : "Göster"}</button>
          </div>
        </div>
        {showAlphabet && <div id="alphabet">
          <div className="keyboard-scroll">
            <div className="keyboard-shell" dir="ltr" aria-label={`İngilizce QWERTY ve ${layoutLabels[keyboardId]} eşleştirmesi`}>
              {keyboardRows(keyboardId).map((row,i) => <div className="keyboard-row" key={i}>{row.map((cap,j) => {
                const value = cap.target;
                const style = { flex: cap.width ?? 1 };
                if (moduleId === "hebrew" && hebrewLetter(value)) return (
                  <button type="button" key={j} style={style} data-code={cap.code} className={`key key-cap ${glyph === value ? "pressed" : ""}`} aria-pressed={glyph === value}
                    aria-label={`${cap.latin}: ${value} harfinin örnekleri`} onClick={() => setGlyph(glyph === value ? null : value)}>
                    <span className="key-latin">{cap.latin}</span><span className="key-hebrew" lang="he" dir="rtl">{value}</span>
                  </button>
                );
                return <span key={j} style={style} data-code={cap.code} className={`key-cap key-reference ${cap.label ? "key-control" : ""}`}>
                  {cap.label ? <span>{cap.label}</span> : <><span className="key-latin">{cap.latin}</span><span className={`key-hebrew ${moduleId === "armenian" ? "key-armenian" : moduleId === "karamanli" ? "key-greek" : "key-punctuation"}`} lang={selectedModule.language} dir={selectedModule.direction}>{cap.target}</span></>}
                </span>;
              })}</div>)}
            </div>
          </div>
          {moduleId === "hebrew" && glyph && <div className="glyph-panel" aria-live="polite">
            <div className="glyph-heading"><span className="glyph" lang={script.language}>{glyph}</span><strong>Örnekler</strong><button className="text-button" onClick={() => setGlyph(null)} aria-label="Seçimi kaldır">Kapat</button></div>
            {examples.length ? <div className="example-grid">{examples.map(example => <div className="word-example" key={example.original+example.latin}><span lang={script.language} dir={script.direction}><Highlight text={example.original} glyph={glyph} /></span><strong>{example.latin}</strong></div>)}</div> : <p className="source-label">Henüz örnek eklenmedi.</p>}
          </div>}
        </div>}
      </section>
    </main>
  );
}


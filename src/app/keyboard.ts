// Fiziksel ABD QWERTY tuşlarını farklı işletim sistemi klavye düzenlerinin
// temel (Shift kullanılmadan) karakterleriyle eşler. "code" konumu sonraki
// sürümde KeyboardEvent.code ile hedef yazıda yazma alıştırmasına bağlanabilir.
export type KeyCap = { latin?: string; target?: string; code?: string; label?: string; width?: number };
type LayoutRows = [string[],string[],string[],string[]];
export type KeyboardId = "hebrew-standard" | "hebrew-2018" | "greek" | "armenian-eastern";

const latinRows: LayoutRows = [
  ["`","1","2","3","4","5","6","7","8","9","0","-","="],
  ["Q","W","E","R","T","Y","U","I","O","P","[","]","\\"],
  ["A","S","D","F","G","H","J","K","L",";","'"],
  ["Z","X","C","V","B","N","M",",",".","/"],
];
const codes: LayoutRows = [
  ["Backquote","Digit1","Digit2","Digit3","Digit4","Digit5","Digit6","Digit7","Digit8","Digit9","Digit0","Minus","Equal"],
  ["KeyQ","KeyW","KeyE","KeyR","KeyT","KeyY","KeyU","KeyI","KeyO","KeyP","BracketLeft","BracketRight","Backslash"],
  ["KeyA","KeyS","KeyD","KeyF","KeyG","KeyH","KeyJ","KeyK","KeyL","Semicolon","Quote"],
  ["KeyZ","KeyX","KeyC","KeyV","KeyB","KeyN","KeyM","Comma","Period","Slash"],
];
const control = (label: string, width = 1.5): KeyCap => ({ label,width });
const digits = ["1","2","3","4","5","6","7","8","9","0"];

// Windows Hebrew (Standard), Hebrew (Standard, 2018), Greek ve
// Armenian Eastern düzenlerinde tuşların gerçek, temel katmanı.
const targets: Record<KeyboardId, LayoutRows> = {
  "hebrew-standard": [
    [";",...digits,"-","="],
    ["/","'","ק","ר","א","ט","ו","ן","ם","פ","]","[","\\"],
    ["ש","ד","ג","כ","ע","י","ח","ל","ך","ף",","],
    ["ז","ס","ב","ה","נ","מ","צ","ת","ץ","."],
  ],
  "hebrew-2018": [
    [";",...digits,"-","="],
    ["ץ","ן","ק","ר","א","ט","ו","ת","ם","פ","]","[","\\"],
    ["ש","ד","ג","כ","ע","י","ח","ל","ך","ף","'"],
    ["ז","ס","ב","ה","נ","מ","צ",",",".","/"],
  ],
  "greek": [
    ["`",...digits,"-","="],
    [";","ς","ε","ρ","τ","υ","θ","ι","ο","π","[","]","\\"],
    ["α","σ","δ","φ","γ","η","ξ","κ","λ","΄","'"],
    ["ζ","χ","ψ","ω","β","ν","μ",",",".","/"],
  ],
  "armenian-eastern": [
    ["՝",":","ձ","յ","՛",",","-",".","«","»","օ","ռ","ժ"],
    ["խ","ւ","է","ր","տ","ե","ը","ի","ո","պ","չ","ջ","'"],
    ["ա","ս","դ","ֆ","ք","հ","ճ","կ","լ","թ","փ"],
    ["զ","ց","գ","վ","բ","ն","մ","շ","ղ","ծ"],
  ],
};

export const layoutLabels: Record<KeyboardId,string> = {
  "hebrew-standard": "İbranice · Standart",
  "hebrew-2018": "İbranice · 2018",
  "greek": "Yunanca · Standart",
  "armenian-eastern": "Ermenice · Doğu",
};

export function keyboardRows(id: KeyboardId): KeyCap[][] {
  const row = (i: number) => latinRows[i].map((latin,j) => ({
    latin,target:targets[id][i][j],code:codes[i][j],
  }));
  return [
    [...row(0),control("Backspace",2)],
    [control("Tab",1.5),...row(1)],
    [control("Caps Lock",1.75),...row(2),control("Enter",2.25)],
    [control("Shift",2.25),...row(3),control("Shift",2.75)],
    [control("Ctrl",1.25),control("Win",1.25),control("Alt",1.25),control("Space",6.25),control("AltGr",1.25),control("Win",1.25),control("Menu",1.25),control("Ctrl",1.25)],
  ];
}

export const hebrewLetter = (value: string | undefined): value is string =>
  typeof value === "string" && /^[\u05D0-\u05EA]$/.test(value);

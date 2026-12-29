// Noktalama ve büyük/küçük harf farkları değerlendirmeye katılmaz.
// Türkçedeki i/ı, ş/s gibi anlamlı harf farkları korunur.
export function normalizeLatin(value: string): string {
  return value.normalize("NFC")
    .toLocaleLowerCase("tr")
    .replace(/[\p{P}\p{S}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

export type Mark = { text: string; kind: "correct" | "incorrect" | "missing" };
export type Comparison = {
  complete: boolean;
  typed: Mark[];
  expected: Mark[];
  edits: number;
};

// En düşük düzenleme mesafesiyle iki diziyi hizala.
// Tek bir eksik harf, ardından gelen bütün doğru harfleri yanlış göstermez.
export function compareLatin(response: string, reference: string): Comparison {
  const a = Array.from(normalizeLatin(response));
  const b = Array.from(normalizeLatin(reference));
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(dp[i-1][j] + 1, dp[i][j-1] + 1, dp[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
    }
  }
  const typed: Mark[] = [];
  const expected: Mark[] = [];
  let i = a.length, j = b.length;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && dp[i][j] === dp[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)) {
      const kind = a[i-1] === b[j-1] ? "correct" : "incorrect";
      typed.push({text:a[--i], kind});
      expected.push({text:b[--j], kind});
    } else if (i > 0 && dp[i][j] === dp[i-1][j] + 1) {
      typed.push({text:a[--i], kind:"incorrect"});
    } else {
      expected.push({text:b[--j], kind:"missing"});
    }
  }
  return {complete: a.length > 0 && dp[a.length][b.length] === 0, typed:typed.reverse(), expected:expected.reverse(), edits:dp[a.length][b.length]};
}

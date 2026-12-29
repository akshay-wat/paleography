import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

// Belgenin dili arayüzün ve ekran okuyucunun varsayılan dilini belirler.
export const metadata: Metadata = {
  title: "Osmanlı Türkçesi · Yazı Sistemleri",
  description: "Osmanlı Türkçesinin farklı yazı gelenekleri için okuma ve Latin harflerine aktarım alıştırmaları.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="tr" suppressHydrationWarning><body>{children}</body></html>;
}


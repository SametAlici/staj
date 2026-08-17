import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Türkiye Finans | Kurumsal Finans & Yönetim Platformu",
  description: "Next.js ve Server-Side Rendering (SSR) destekli Türkiye Finans kurumsal analiz ve portföy yönetim platformu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <div className="ambient-glow" />
        <div className="app-container">
          {children}
        </div>
      </body>
    </html>
  );
}

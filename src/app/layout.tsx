import type { Metadata } from 'next';
import './globals.css';
import 'katex/dist/katex.min.css';

export const metadata: Metadata = {
  title: 'PrepDeck JEE • NCERT Class 11 & 12 • 2016–2025 All-Shift PYQ Prep',
  description: 'Interactive JEE Mains Preparation Web App built around a strict 4-level NCERT hierarchy with exhaustive 2016–2025 PYQs across all sessions/shifts and NTA CBT Mock Exam.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-100 min-h-screen antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}

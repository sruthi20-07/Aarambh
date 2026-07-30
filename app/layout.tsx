import type { Metadata } from "next";
import "./globals.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
export const metadata: Metadata = {
  title: "Aarambh | SVECW Campus Platform",
  description: "The digital campus platform for Shri Vishnu Engineering College For Women students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans bg-[#faf6ef] text-stone-900">
        {children}
      </body>
    </html>
  );
}

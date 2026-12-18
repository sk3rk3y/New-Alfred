import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alfred",
  description: "Personal AI Assistant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0a0a0a] text-[#e8e8e8] antialiased">
        {children}
      </body>
    </html>
  );
}

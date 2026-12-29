import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CINCheck — Bulk CIN & LLPIN Validator",
  description:
    "Validate Indian Corporate Identity Numbers (CIN) and LLP Identification Numbers (LLPIN) in bulk.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#F8FAFC] text-[#102A43] antialiased">
        {children}
      </body>
    </html>
  );
}

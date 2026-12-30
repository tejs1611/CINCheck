import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CINCheck — Smart CIN & LLPIN Validator",
  description:
    "Validate company identification numbers in seconds. Check up to 1,000 CIN and LLPIN entries in one batch with instant format analysis, right in your browser.",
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

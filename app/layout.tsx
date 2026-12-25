import type { Metadata } from "next";
import { Figtree, Lora } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Weekly Review",
  description: "A weekly caseload review for admissions counselors",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${figtree.variable} ${lora.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}

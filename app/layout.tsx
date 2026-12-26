import type { Metadata } from "next";
import { Figtree, Lora } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { Chat } from "@/components/chat/chat";
import { RefreshOnReturn } from "@/components/ui/refresh-on-return";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Weekly Review", template: "%s · Weekly Review" },
  description: "A weekly caseload review for admissions counselors",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The scroll padding keeps a focused link clear of the bars that stay in place.
    <html
      lang="en"
      className={`${figtree.variable} ${lora.variable} antialiased scroll-pt-16 scroll-pb-20 lg:scroll-pt-30`}
    >
      <body>
        {children}
        <Suspense>
          <Chat />
        </Suspense>
        <RefreshOnReturn />
      </body>
    </html>
  );
}

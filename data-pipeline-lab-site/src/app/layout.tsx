import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Research Signal Lab",
  description: "Explore daily keyword and theme counts in a bounded arXiv snapshot.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}

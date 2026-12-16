import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Design Workshop", template: "%s | Design Workshop" },
  description: "Slides and exercises for a design workshop.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}

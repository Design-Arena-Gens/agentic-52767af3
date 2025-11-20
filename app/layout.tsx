import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Work Scheduler - Automated Work Distribution",
  description: "Automatically schedule and distribute work to associates",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

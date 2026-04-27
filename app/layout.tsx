import "./globals.css";
import type { Metadata } from "next";
import { SupabaseProvider } from "./providers/supabase-provider";

export const metadata: Metadata = {
  title: "Engineered Futures - Career Guidance for Engineering Students",
  description: "AI-powered career guidance and learning platform for engineering students",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SupabaseProvider>{children}</SupabaseProvider>
      </body>
    </html>
  );
}

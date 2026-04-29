import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Persona Chatbot — Scaler Academy",
  description:
    "Chat with three Scaler Academy personalities — Anshuman Singh, Kshitij Mishra, and Abhimanyu Saxena — powered by Claude.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

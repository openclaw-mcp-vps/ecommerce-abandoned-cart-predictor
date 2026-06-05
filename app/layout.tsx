import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CartSense — Predict Cart Abandonment Before It Happens",
  description:
    "Real-time cart abandonment prediction using behavioral analytics and ML scoring. Trigger personalized interventions automatically and recover lost revenue."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="9e6b789e-91f3-4077-bc2d-5afac0cc1766"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Script from "next/script";
// In the layout body:
<Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VPS Henkilöstöpalvelu | Expert Recruitment and HR Solutions in Finland",
  description:
    "Expert recruitment and HR solutions in Finland. Contact us for staffing and HR consulting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  );
}

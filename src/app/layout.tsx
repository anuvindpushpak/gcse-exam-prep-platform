import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { PlatformProvider } from "@/components/providers/PlatformProvider";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

export const metadata: Metadata = {
  title:
    "Examora — Structured Digital Examination Preparation (UK, India, USA & Global)",
  description:
    "A calm, structured digital examination preparation platform across UK (GCSE, A-Level, 11+), India (UPSC, GMAT, CAT, JEE/NEET), United States (Digital SAT, GMAT, GRE), and Global Admissions (Cambridge IGCSE 0580).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-[#FAF9F5] text-[#141413] antialiased selection:bg-[#0F4C3A]/15 selection:text-[#0F4C3A]">
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
        <PlatformProvider>{children}</PlatformProvider>
      </body>
    </html>
  );
}

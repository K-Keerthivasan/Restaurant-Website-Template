import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "react-datepicker/dist/react-datepicker.css";
import "yet-another-react-lightbox/styles.css";
import "./globals.css";
import { DemoBanner } from "@/components/restaurant/demo-banner";
import { ThemeProvider } from "@/components/restaurant/theme-provider";

const headingFont = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bodyFont = Lato({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "K2 Digital Media | Restaurant Template",
  description:
    "Warm Italian trattoria and modern bistro restaurant website boilerplate with guest-facing and admin experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${headingFont.variable} ${bodyFont.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        <ThemeProvider>
          <DemoBanner />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

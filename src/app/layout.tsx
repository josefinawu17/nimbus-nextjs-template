import { NimbusTheme, Toaster, TooltipProvider } from "@lanzark/nimbus-ui";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { theme } from "./theme";
import "./globals.css";

// The brand's font (next/font needs its name written here). Without one, Inter.
const font = Inter({
  variable: "--font-app",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nimbus app",
  description: "Una app creada y publicada con Nimbus.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${font.variable} h-full antialiased`}>
      <head>
        <NimbusTheme theme={theme} />
      </head>
      <body className="min-h-full">
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster />
      </body>
    </html>
  );
}

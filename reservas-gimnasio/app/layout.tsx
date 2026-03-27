import type { Metadata } from "next";
import { Bebas_Neue, Space_Grotesk } from "next/font/google";

import "./globals.css";

const space = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "ActiveFit Studio | Reservas de Clases",
  description:
    "Landing premium para gimnasio: clases, planes, testimonios y formulario de reservas solo frontend.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${space.variable} ${bebas.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

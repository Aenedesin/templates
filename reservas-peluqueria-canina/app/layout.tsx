import type { Metadata } from "next";
import { Fraunces, Nunito_Sans } from "next/font/google";

import "./globals.css";

const nunito = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Patitas Spa | Reservas de Grooming",
  description:
    "Grooming premium para perros. Reserva el servicio ideal y confirma por WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${nunito.variable} ${fraunces.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

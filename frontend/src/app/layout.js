import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: "Maison Dorée | Salón de belleza",
  description:
    "Reserva tu cita en Maison Dorée: manicure, pedicure, cabello, maquillaje y tratamientos faciales.",
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "Maison Dorée",
    title: "Maison Dorée | Salón de belleza",
    description:
      "Reserva tu cita en línea: manicure, pedicure, cabello, maquillaje y tratamientos faciales.",
    images: [
      { url: "/images/hero.jpg", width: 1920, height: 1080, alt: "Salón Maison Dorée" },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${cormorant.variable} ${inter.variable} antialiased`}>
        <AuthProvider>
          <Navbar />
          {children}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
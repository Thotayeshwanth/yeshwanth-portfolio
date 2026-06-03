import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
  display: "swap"
});

export const metadata = {
  title: "YESHWANTH | Creative Developer & Software Engineer",
  description: "Crafting modern award-winning interactive visual systems, Three.js spatial projections, and flawless full-stack engineering environments.",
  authors: [{ name: "YESHWANTH" }],
  openGraph: {
    title: "YESHWANTH | Creative Developer Portfolio",
    description: "Experience the volume-rich glowing bokeh 3D layer and modern talking-head cinematic landing page.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body style={{ margin: 0, padding: 0 }} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

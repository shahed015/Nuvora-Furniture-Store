import { Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import NewsletterSection from "@/components/home/NewsletterSection";
import Footer from "@/components/layout/Footer";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter-tight",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata = {
  title: "Nuvora-Furniture-Store",
  description:
    "Solid timber, honest joinery, and forms made to outlast trends.",
};

/* Dark brown base + faint scattered "dust" dots.
   Each layer repeats at a different tile size, so the pattern looks random. */
const dustBackground = {
  backgroundColor: "#1E1712",
  backgroundImage: [
    "radial-gradient(1px 1px at 12px 20px, rgba(255,255,255,0.30), transparent)",
    "radial-gradient(1px 1px at 80px 110px, rgba(255,255,255,0.22), transparent)",
    "radial-gradient(1.5px 1.5px at 140px 50px, rgba(255,255,255,0.26), transparent)",
    "radial-gradient(1px 1px at 200px 150px, rgba(255,255,255,0.20), transparent)",
    "radial-gradient(1px 1px at 60px 210px, rgba(255,255,255,0.24), transparent)",
    "radial-gradient(1.5px 1.5px at 260px 90px, rgba(255,255,255,0.18), transparent)",
  ].join(","),
  backgroundSize:
    "170px 140px, 210px 190px, 250px 170px, 290px 230px, 330px 260px, 190px 310px",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        {/* newsletter + footer share the same dark dust background */}
        <div className="text-white-1" style={dustBackground}>
          <NewsletterSection />
          <Footer />
        </div>
      </body>
    </html>
  );
}

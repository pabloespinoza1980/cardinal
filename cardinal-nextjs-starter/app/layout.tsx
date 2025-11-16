import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Cardinal — Trusted Real Estate Insights. No Surprises.",
  description: "Cardinal: Trusted Real Estate Insights. No Surprises.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-ink antialiased min-h-screen flex flex-col">
        <div className="h-1 w-full bg-limey" />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

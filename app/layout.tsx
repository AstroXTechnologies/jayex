import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext"; 
import Footer from "@/components/Footer";
// Import the Client Wrapper we just created
import CartWrapper from "@/components/CartWrapper";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: 'swap' });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: 'swap' });

export const metadata: Metadata = {
  title: "Jayex Fashion | Abuja Luxury",
  description: "Bespoke fashion design in the heart of Abuja.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-dark text-white font-sans antialiased overflow-x-hidden flex flex-col min-h-screen">
        <StoreProvider>
          
          <div className="flex-grow">
            {children}
          </div>
          
          {/* Render the Safe Wrapper */}
          <CartWrapper />
          <Footer />
          
        </StoreProvider>
      </body>
    </html>
  );
}
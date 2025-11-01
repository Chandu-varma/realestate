import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import "./globals.css";

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700']
});

export const metadata: Metadata = {
  title: {
    default: "SkyView Estates - Premium CRDA-Approved Plots in Guntur",
    template: "%s | SkyView Estates"
  },
  description: "Invest Smart, Live Better. Discover premium CRDA-approved residential and commercial plots in Guntur and Amaravati, Andhra Pradesh. Backed by transparency and a commitment to value growth.",
  keywords: "CRDA Approved Plots Guntur, Real Estate in Amaravati, Buy Open Plots in Guntur, Land for sale in Guntur, Investment plots Andhra Pradesh",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={poppins.className}>
        <div className="flex min-h-screen flex-col bg-background">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
        <WhatsAppButton phoneNumber="+919876543210" message="Hello, I’m interested in your plots." />
        <Toaster />
      </body>
    </html>
  );
}

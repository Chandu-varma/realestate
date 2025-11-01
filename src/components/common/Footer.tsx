import Link from "next/link";
import { Landmark } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col gap-4">
                 <Link href="/" className="flex items-center gap-2">
                    <Landmark className="h-8 w-8 text-primary" />
                    <span className="text-xl font-bold">
                    SkyView Estates
                    </span>
                </Link>
                <p className="text-sm text-secondary-foreground/80 max-w-xs">
                    Delivering CRDA-approved, value-driven properties in the heart of Andhra Pradesh.
                </p>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-primary mb-4">Quick Links</h3>
                <nav className="grid grid-cols-2 gap-2">
                    {NAV_LINKS.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className="text-sm transition-colors hover:text-primary"
                    >
                        {link.label}
                    </Link>
                    ))}
                </nav>
            </div>
            <div>
                 <h3 className="text-lg font-semibold text-primary mb-4">Contact Us</h3>
                 <div className="space-y-2 text-sm">
                    <p>123 Realty Lane, Guntur, AP, India</p>
                    <p>
                        <a href="tel:+919876543210" className="hover:text-primary">
                            +91-98765-43210
                        </a>
                    </p>
                    <p>
                        <a href="mailto:info@skyviewestates.in" className="hover:text-primary">
                            info@skyviewestates.in
                        </a>
                    </p>
                 </div>
            </div>
        </div>
        <div className="mt-8 pt-8 border-t border-primary/20 text-center text-sm text-secondary-foreground/60">
          <p>&copy; {new Date().getFullYear()} SkyView Estates. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Baby } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Baby className="h-8 w-8 text-primary" />
            <span className="font-headline text-xl font-bold text-foreground">
              FetalMed Solutions
            </span>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} FetalMed Solutions. All Rights Reserved.</p>
          <p className="mt-1">Disclaimer: This website is for informational purposes only and does not constitute medical advice.</p>
        </div>
      </div>
    </footer>
  );
}

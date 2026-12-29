import { NavigationProps } from "@/types/welcome";
import Brand from "./Brand";
import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from 'react';

const WelcomeHeader = ({ navigation }: NavigationProps) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => setIsScrolled(window.scrollY > 32);

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });

    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  return (
    <header
      className={`navbar navbar-mobile ${
        isScrolled
          ? "scrolled scrolled-mobile"
          : "not-scrolled not-scrolled-mobile"
      }`}
    >
      <div className="mx-auto flex w-[98%] items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Brand />

        <nav className="hidden items-center gap-7 text-md font-medium text-muted-foreground md:flex md:gap-12">
          <a href="#about" className="transition-colors hover:text-primary">
            Tentang
          </a>
          <a href="#benefits" className="transition-colors hover:text-primary">
            Manfaat
          </a>
          <a href="#start" className="transition-colors hover:text-primary">
            Mulai
          </a>
        </nav>

        <div className="flex items-center gap-8">
          {!navigation.isAuthenticated && (
            <Link
              href={navigation.loginHref}
              className="hidden text-sm font-semibold hover:text-primary sm:inline"
            >
              Masuk
            </Link>
          )}

          <Link className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90">
            {navigation.isAuthenticated ? "Dashboard" : "Daftar"}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default WelcomeHeader;

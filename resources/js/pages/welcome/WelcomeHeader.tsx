import { NavigationProps } from "@/types/welcome";
import Brand from "./Brand";
import { Link } from "@inertiajs/react";
import { ArrowRight } from 'lucide-react';

const WelcomeHeader = ({ navigation }: NavigationProps) => {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Brand />

        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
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

        <div className="flex items-center gap-3">
          {!navigation.isAuthenticated && (
            <Link
              href={navigation.loginHref}
              className="hidden text-sm font-semibold hover:text-primary sm:inline"
            >
              Masuk
            </Link>
          )}

          <Link className='inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90'>
            {navigation.isAuthenticated ? "Dashboard" : "Daftar"}
            <ArrowRight className='size-4'/>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default WelcomeHeader;

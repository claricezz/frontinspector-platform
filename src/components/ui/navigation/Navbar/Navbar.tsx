import { navigationItems } from "@/constants/navigation";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="w-full  flex h-16 items-center justify-between px-6">
        <a
          href="/"
          className="text-xl font-bold text-slate-900"
        >
          FrontInspector
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden md:block"
        >
          <ul className="flex items-center gap-8">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-foreground transition-colors hover:text-slate-900"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button
            variant="primary"
          >
            Entrar
          </Button>

          <Button
            variant="secondary"
          >
            Cadastrar
          </Button>
        </div>
      </div>
    </header>
  );
}
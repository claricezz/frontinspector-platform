import { navigationItems } from "@/constants/navigation";
import { Button } from "@/components/ui/button";
import {Link} from "@components/ui/link";
import {Search} from "lucide-react";
import {ThemeToggle} from "@components/ThemeToggle.tsx";

export function Navbar() {
  return (
      <header className="relative z-10  flex  items-center justify-between px-6 py-6">
      <div className="w-full  flex h-16 items-center justify-between px-6">
          <div className="flex">
               <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white shadow-glow mr-2">
            <Search className="h-5 w-5" aria-hidden />
          </span>
              <Link
                  href="/"
                  variant='secondary'        >
                  FrontInspector
              </Link>
              <Link
                  href="/"
                  variant='primary'        >
                  UX
              </Link>

          </div>


        <nav
          aria-label="Navegação principal"
          className="hidden md:block"
        >
          <ul className="flex items-center gap-8">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  variant={"secondary"}
                  size={"sm"}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>



          <div className="hidden md:flex items-center gap-3">
              <ThemeToggle />

              <Link
              to='/Entrar'
              variant="primary"
          >
            Entrar
          </Link>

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
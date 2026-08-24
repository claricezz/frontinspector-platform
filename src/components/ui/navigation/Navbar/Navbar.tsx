import { navigationItems } from "@/constants/navigation";
import { Button } from "@/components/ui/button";
import { Link } from "@components/ui/link";
import { Menu, Search } from "lucide-react";
import { ThemeToggle } from "@components/ThemeToggle.tsx";
import { Drawer, DrawerContent, DrawerTrigger } from "@components/ui/drawer";
export function Navbar() {
  return (
    <header className="relative z-10  flex  items-center justify-between px-4 py-2  ">
      <div className="w-full  flex h-16 items-center justify-between px-6">
        <div className="flex">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white shadow-glow mr-2">
            <Search className="h-5 w-5" aria-hidden />
          </span>
          <Link href="/" variant="secondary" className="font-bold color-brand">
            FrontInspector
          </Link>
          <Link href="/" variant="primary">
            UX
          </Link>
        </div>

        <nav aria-label="Navegação principal" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <Link to={item.href} variant={"secondary"} size={"sm"}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />

          <Drawer>
            <DrawerTrigger asChild>
              <Button variant="ghost" size="sm">
                <Menu className="h-5 w-5" />
              </Button>
            </DrawerTrigger>

            <DrawerContent side="right">
              <div className="flex h-full flex-col p-6">

                <div className="mb-8">
                  <span className="text-xl font-bold">
                    FrontInspector
                  </span>
                </div>

                <nav className="flex flex-col gap-5">
                  {navigationItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      variant="secondary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="mt-auto flex flex-col gap-3">
                  <Link
                    to="/Entrar"
                    variant="secondary"
                  >
                    Entrar
                  </Link>

                  <Button className="w-full">
                    Cadastrar
                  </Button>
                </div>

              </div>
            </DrawerContent>
          </Drawer>
        </div>





        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />


          <Link to="/Entrar" variant="secondary" size={"sm"}>
            Entrar
          </Link>

          <Button variant="primary" className="rounded-full" size="sm">
            Cadastrar
          </Button>
        </div>
      </div>
    </header>
  );
}

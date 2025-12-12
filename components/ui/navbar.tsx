import Link from "next/link";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList, NavigationMenuLink } from "@/components/ui/navigation-menu";
import { ModeToggle } from "@/components/ui/mode-toggle";

export function Navbar() {
  return (
    <div className="border-b backdrop-blur supports-[backdrop-filter]:bg-background/70 sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold hover:opacity-80 transition">
          Bryant Oliver
        </Link>

        <div className="flex items-center gap-4">
          <NavigationMenu>
            <NavigationMenuList>
              {["About", "Projects", "Contact"].map((label) => (
                <NavigationMenuItem key={label}>
                  <NavigationMenuLink
                    href={`/${label.toLowerCase()}`}
                    className="px-4 py-2 transition hover:bg-muted rounded-md"
                  >
                    {label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>


          <ModeToggle />
        </div>
      </div>
    </div>
  );
}

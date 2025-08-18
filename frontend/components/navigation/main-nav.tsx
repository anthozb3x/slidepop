"use client";

import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Sparkles, Plus, Palette, BarChart3, Users, FileText } from "lucide-react";
import Link from "next/link";

const navigationItems = [
  {
    title: "Création",
    href: "/create",
    description: "Créez des carrousels avec l'IA",
    icon: Plus,
  },
  {
    title: "Modèles",
    href: "/templates",
    description: "Explorez nos modèles prédéfinis",
    icon: Palette,
  },
  {
    title: "Analytics",
    href: "/analytics",
    description: "Suivez vos performances",
    icon: BarChart3,
  },
  {
    title: "Équipe",
    href: "/team",
    description: "Gérez votre équipe",
    icon: Users,
  },
  {
    title: "Documentation",
    href: "/docs",
    description: "Apprenez à utiliser SlidePop",
    icon: FileText,
  },
];

export function MainNav() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        {navigationItems.map((item) => (
          <NavigationMenuItem key={item.title}>
            <NavigationMenuTrigger>
              <item.icon className="mr-2 h-4 w-4" />
              {item.title}
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-3 p-6 w-[400px]">
                <div className="flex items-center gap-2">
                  <item.icon className="h-6 w-6 text-primary" />
                  <div>
                    <NavigationMenuLink asChild>
                      <Link
                        href={item.href}
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                      >
                        <div className="text-sm font-medium leading-none">{item.title}</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          {item.description}
                        </p>
                      </Link>
                    </NavigationMenuLink>
                  </div>
                </div>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

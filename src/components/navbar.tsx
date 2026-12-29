"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { cn } from "cn";
import ThemeToggle from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks, site } from "@/data/portfolio";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-20 border-b border-transparent pt-[env(safe-area-inset-top)] transition-colors duration-200",
        scrolled && "border-border bg-background/80 backdrop-blur-lg",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-17 max-w-[1088px] items-center justify-between gap-4 px-6"
      >
        <a href="#home" className="text-lg font-extrabold tracking-tight whitespace-nowrap">
          {site.wordmark}
          <span
            aria-hidden
            className="ml-[3px] inline-block size-2 rounded-full bg-brand"
          />
        </a>

        <div className="hidden gap-6 text-sm font-medium text-muted-foreground lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Button asChild size="lg" className="rounded-full font-semibold max-[359px]:hidden">
            <a href="#contact">Get in touch</a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon-lg"
                className="rounded-full lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="w-72">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Links to each section of the page
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col px-4">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <a
                      href={link.href}
                      className="border-b py-3.5 font-medium transition-colors hover:text-accent-foreground"
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Button asChild size="lg" className="mt-6 rounded-full font-semibold">
                    <a href="#contact">Get in touch</a>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}

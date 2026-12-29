"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { cn } from "cn";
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

// The section in view, to highlight its menu link
function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    // A section is active while it crosses a line 40% down the screen
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    document
      .querySelectorAll("main > section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // The core stack is part of Skills in the menu
  return active === "core-stack" ? "#skills" : `#${active}`;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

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
        scrolled && "border-border bg-background/90 backdrop-blur-lg",
      )}
    >
      <div aria-hidden className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 bg-brand" />
      <nav
        aria-label="Main"
        className="page-container flex h-17 items-center justify-between gap-4"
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
              aria-current={active === link.href ? "location" : undefined}
              className="relative py-1 transition-colors duration-300 after:absolute after:-bottom-1 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:scale-0 after:rounded-full after:bg-brand after:transition-transform after:duration-300 hover:text-foreground aria-[current]:text-foreground aria-[current]:after:scale-100"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <Button asChild size="lg" className="rounded-full font-semibold max-md:hidden">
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
                      aria-current={active === link.href ? "location" : undefined}
                      className="border-b py-3.5 font-medium transition-colors hover:text-accent-foreground aria-[current]:font-bold aria-[current]:text-accent-foreground"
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

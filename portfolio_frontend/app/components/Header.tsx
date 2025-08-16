import { Link, NavLink } from "@remix-run/react";
import { SITE } from "~/utils/site";

// PUBLIC_INTERFACE
/**
 * Header implements a sticky, accessible navigation with anchor links.
 * It includes a skip link for keyboard users.
 */
export function Header() {
  const navItems = [
    { href: "#projects", label: "Projects" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="group inline-flex items-baseline gap-2" aria-label="Go to homepage">
          <span className="text-base font-semibold text-primary group-hover:text-accent">
            {SITE.name}
          </span>
          <span className="text-xs text-gray-500">{SITE.role}</span>
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-4 sm:gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <NavLink
                  prefetch="intent"
                  to={item.href}
                  className="text-sm font-medium text-gray-700 hover:text-primary focus:text-primary"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <a
                href="#projects"
                className="inline-flex items-center rounded-md bg-accent px-3 py-2 text-sm font-semibold text-white shadow-sm ring-1 ring-accent/50 transition hover:bg-accent/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent"
              >
                View Work
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

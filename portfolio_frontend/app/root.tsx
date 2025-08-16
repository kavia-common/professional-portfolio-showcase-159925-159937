import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import type { LinksFunction, MetaFunction } from "@remix-run/node";

import "./tailwind.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { SITE } from "./utils/site";

/**
 * PUBLIC_INTERFACE
 * links: Registers global resources like fonts.
 */
export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

/**
 * PUBLIC_INTERFACE
 * meta: Provides default SEO metadata for the site. Route modules can extend/override.
 */
export const meta: MetaFunction = () => {
  const title = `${SITE.name} — ${SITE.role}`;
  const description = SITE.description;
  const url = SITE.url;

  return [
    { title },
    { name: "description", content: description },
    { name: "keywords", content: SITE.keywords.join(", ") },
    { name: "theme-color", content: "#ffffff" },

    // Open Graph
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },

    // Twitter
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },

    // Canonical
    { rel: "canonical", href: url },
  ];
};

// PUBLIC_INTERFACE
/**
 * Layout: root HTML scaffold applied to all routes.
 */
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="text-gray-900 antialiased">
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

// PUBLIC_INTERFACE
/**
 * App: Renders the current route into the layout.
 */
export default function App() {
  return <Outlet />;
}

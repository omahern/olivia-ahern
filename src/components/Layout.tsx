import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { getAbout } from "@/lib/content";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Home", end: true },
  { to: "/publications", label: "Publications" },
  { to: "/projects", label: "Projects" },
  { to: "/writing", label: "Writing" },
  { to: "/cv", label: "CV" },
  { to: "/contact", label: "Contact" },
];

export const Layout = () => {
  const about = getAbout();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link to="/" className="font-display text-lg font-semibold tracking-tight hover:text-primary transition-colors">
            {about.name}
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive
                      ? "text-primary bg-secondary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <ThemeToggle />
          </nav>
          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
          </div>
        </div>
        <nav className="md:hidden border-t border-border overflow-x-auto">
          <div className="container flex gap-1 py-2">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    "px-3 py-1.5 text-sm font-medium rounded-md whitespace-nowrap transition-colors",
                    isActive
                      ? "text-primary bg-secondary"
                      : "text-muted-foreground hover:text-foreground"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      <main className="flex-1 animate-fade-in">
        <Outlet />
      </main>

      <footer className="border-t border-border mt-16">
        <div className="container py-8 text-sm text-muted-foreground flex flex-col md:flex-row gap-2 justify-between">
          <p>© {new Date().getFullYear()} {about.name}. All rights reserved.</p>
          <p>Built with care · last updated {new Date().toLocaleDateString()}</p>
        </div>
      </footer>
    </div>
  );
};

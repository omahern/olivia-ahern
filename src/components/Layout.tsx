import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { getAbout } from "@/lib/content";
import { cn } from "@/lib/utils";

const sectionAnchors = [
  { id: "about", label: "About" },
  { id: "publications", label: "Publications" },
  { id: "projects", label: "Projects" },
  { id: "writing", label: "Writing" },
  { id: "cv", label: "CV" },
  { id: "contact", label: "Contact" },
];

const pageLinks = [
  { to: "/publications", label: "Publications" },
  { to: "/projects", label: "Projects" },
  { to: "/writing", label: "Writing" },
  { to: "/cv", label: "CV" },
  { to: "/contact", label: "Contact" },
];

export const Layout = () => {
  const about = getAbout();
  const { pathname, hash } = useLocation();
  const onHome = pathname === "/";

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/85 border-b-2 border-foreground/5">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            className="font-display text-xl font-bold tracking-tight flex items-center gap-2 group"
          >
            <span className="inline-block size-3 rounded-full bg-primary group-hover:bg-accent transition-colors" />
            {about.name}
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {onHome
              ? sectionAnchors.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="px-3 py-2 text-sm font-semibold rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary squish"
                  >
                    {item.label}
                  </a>
                ))
              : pageLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        "px-3 py-2 text-sm font-semibold rounded-full squish",
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
            <div className="ml-2">
              <ThemeToggle />
            </div>
          </nav>

          <div className="md:hidden flex items-center gap-1">
            <ThemeToggle />
          </div>
        </div>

        <nav className="md:hidden border-t border-foreground/5 overflow-x-auto">
          <div className="container flex gap-1 py-2">
            {(onHome ? sectionAnchors.map(s => ({ to: `#${s.id}`, label: s.label })) : pageLinks.map(p => ({ to: p.to, label: p.label }))).map((item) => (
              <a
                key={item.to}
                href={item.to}
                className="px-3 py-1.5 text-sm font-semibold rounded-full whitespace-nowrap text-muted-foreground hover:text-foreground hover:bg-secondary"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main className="flex-1 animate-fade-in">
        <Outlet />
      </main>

      <footer className="border-t-2 border-foreground/5 mt-24 bg-secondary/40">
        <div className="container py-10 text-sm text-muted-foreground flex flex-col md:flex-row gap-3 justify-between items-start md:items-center">
          <p className="flex items-center gap-2">
            <span className="inline-block size-2 rounded-full bg-primary" />
            © {new Date().getFullYear()} {about.name}
          </p>
          <p>Made with curiosity ✦ updated {new Date().toLocaleDateString()}</p>
        </div>
      </footer>
    </div>
  );
};

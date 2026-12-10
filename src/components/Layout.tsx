import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";

import { getAbout } from "@/lib/content";
import cvAsset from "@/assets/olivia-ahern-cv.pdf.asset.json";
import { cn } from "@/lib/utils";

const sectionAnchors = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "cv", label: "CV" },
];

const pageLinks = [
  { to: "/projects", label: "Projects" },
  { to: "/cv", label: "CV" },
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
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/85 border-b border-border">
        <div className="container hidden md:flex min-h-14 py-2 items-center justify-start gap-4">
          <nav className="small-text hidden md:flex items-center gap-1">
            {onHome
              ? sectionAnchors.map((item) => (
                  <a
                    key={item.id}
                    href={item.id === "cv" ? cvAsset.url : `#${item.id}`}
                    target={item.id === "cv" ? "_blank" : undefined}
                    rel={item.id === "cv" ? "noopener noreferrer" : undefined}
                    className="pr-6 py-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary squish"
                  >
                    {item.label}
                  </a>
                ))
              : pageLinks.map((item) => item.to === "/cv" ? (
                  <a key={item.to} href={cvAsset.url} target="_blank" rel="noopener noreferrer" className="pr-6 py-2 text-primary">CV</a>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        "pr-6 py-2 rounded-full squish",
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
          </nav>


        </div>

        <nav className="small-text md:hidden border-t border-border overflow-x-auto">
          <div className="container flex gap-1 py-2">
            {(onHome ? sectionAnchors.map(s => ({ to: `#${s.id}`, label: s.label })) : pageLinks.map(p => ({ to: p.to, label: p.label }))).map((item) => (
              <a
                key={item.to}
                href={item.to === "#cv" || item.to === "/cv" ? cvAsset.url : item.to}
                target={item.label === "CV" ? "_blank" : undefined}
                rel={item.label === "CV" ? "noopener noreferrer" : undefined}
                className="pr-6 py-1.5 rounded-full whitespace-nowrap text-muted-foreground hover:text-foreground hover:bg-secondary"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main className="flex-1 animate-fade-in text-center [&_.flex]:justify-center [&_.max-w-5xl]:mx-auto [&_.max-w-4xl]:mx-auto [&_.max-w-3xl]:mx-auto [&_.max-w-2xl]:mx-auto [&_p]:mx-auto [&_.prose-content]:mx-auto">
        <Outlet />
      </main>

      <footer className="border-t border-border mt-8 bg-secondary/40">
        <div className="container py-10 small-text text-muted-foreground flex flex-col md:flex-row gap-3 justify-between items-start md:items-center">
          <p>
            © {new Date().getFullYear()} {about.name}
          </p>
          <p>Made with curiosity ✦ updated {new Date().toLocaleDateString()}</p>
        </div>
      </footer>
    </div>
  );
};

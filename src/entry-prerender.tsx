import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppRoutes } from "./App";

export function renderPage(location: string, basename: string) {
  return renderToString(
    <TooltipProvider>
      <StaticRouter location={location} basename={basename}>
        <AppRoutes />
      </StaticRouter>
    </TooltipProvider>,
  );
}
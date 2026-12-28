import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";
import { headCollector } from "./utils/head";

export function render(url) {
  headCollector.current = null;
  const html = renderToString(<StaticRouter location={url}><App /></StaticRouter>);
  if (!headCollector.current) throw new Error(`No <SEO> rendered for ${url}`);
  return { html, head: headCollector.current };
}

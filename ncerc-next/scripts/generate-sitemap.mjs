import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const BASE_URL = "https://ncerc.ac.in";
const EXCLUDE = new Set(["/about/autonomous", "/about/infrastructure"]);

function getAppRoutes(dir, segments = []) {
    const entries = readdirSync(dir, { withFileTypes: true });
    const routes = [];

    if (entries.some((e) => e.isFile() && /^page\.(tsx|ts|jsx|js)$/.test(e.name))) {
        routes.push("/" + segments.join("/"));
    }

    for (const entry of entries) {
        const name = entry.name;
        if (!entry.isDirectory() || name === "api" || /^([\[_@]|\(\.)/.test(name)) continue;

        const next = name.startsWith("(") ? segments : [...segments, name];
        routes.push(...getAppRoutes(path.join(dir, name), next));
    }

    return routes;
}

// Internal links from the navigation, ignoring commented-out lines and PDFs
const navigation = readFileSync("src/components/header/navigation.ts", "utf8")
    .replace(/^\s*\/\/.*$/gm, "");
const navRoutes = [...navigation.matchAll(/href:\s*"(\/[^"]*)"/g)]
    .map((match) => match[1])
    .filter((href) => !href.endsWith(".pdf"));

const routes = [...new Set([...getAppRoutes("src/app"), ...navRoutes])]
    .filter((route) => !EXCLUDE.has(route))
    .sort();

const urls = routes
    .map((route) => {
        const url = encodeURI(BASE_URL + (route === "/" ? "" : route)).replace(/&/g, "&amp;");
        return `  <url><loc>${url}</loc></url>`;
    })
    .join("\n");

writeFileSync(
    "public/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
);

console.log(`Sitemap written with ${routes.length} URLs`);
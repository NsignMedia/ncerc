import type { MetadataRoute } from "next";
import { readdirSync } from "node:fs";
import path from "node:path";
import {
    primaryNavigation,
    utilityNavigation,
    type NavItem,
} from "@/components/header/navigation";

export const dynamic = "force-static";

const BASE_URL = "https://ncerc.ac.in";

// Redirected duplicates that shouldn't be listed
const EXCLUDE = new Set(["/about/autonomous", "/about/infrastructure"]);

function getAppRoutes(dir: string, segments: string[] = []): string[] {
    const entries = readdirSync(dir, { withFileTypes: true });
    const routes: string[] = [];

    if (entries.some((e) => e.isFile() && /^page\.(tsx|ts|jsx|js)$/.test(e.name))) {
        routes.push("/" + segments.join("/"));
    }

    for (const entry of entries) {
        const name = entry.name;
        // Skip files, API, dynamic, private, parallel and intercepting folders
        if (!entry.isDirectory() || name === "api" || /^([\[_@]|\(\.)/.test(name)) continue;

        const isGroup = name.startsWith("("); // (group) folders aren't part of the URL
        routes.push(
            ...getAppRoutes(path.join(dir, name), isGroup ? segments : [...segments, name]),
        );
    }

    return routes;
}

function getNavRoutes(items: NavItem[]): string[] {
    return items.flatMap((item) => [
        ...(item.href?.startsWith("/") && !item.external && !item.href.endsWith(".pdf")
            ? [item.href]
            : []),
        ...getNavRoutes(item.children ?? []),
    ]);
}

export default function sitemap(): MetadataRoute.Sitemap {
    const routes = new Set([
        ...getAppRoutes(path.join(process.cwd(), "src", "app")),
        ...getNavRoutes([...primaryNavigation, ...utilityNavigation]),
    ]);

    return [...routes]
        .filter((route) => !EXCLUDE.has(route))
        .sort()
        .map((route) => ({ url: `${BASE_URL}${route === "/" ? "" : route}` }));
}
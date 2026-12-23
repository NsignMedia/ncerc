import { readFileSync, writeFileSync } from "node:fs";

const MANIFEST = ".amplify/deployment-manifest.json";
const LIMIT = Number(process.env.ROUTE_SOURCE_LIMIT || 250);
const MODE = process.env.ROUTE_FIX_MODE || "split"; // "split" or "drop"
const PREFIX = "^/(?:";
const SUFFIX = ")/?$";

const manifest = JSON.parse(readFileSync(MANIFEST, "utf8"));
if (!Array.isArray(manifest.routes)) {
    console.error("ROUTE_FIX_ERROR manifest.routes not found");
    process.exit(1);
}

const routes = manifest.routes;
const lengths = routes.map((r) => (r.source || "").length);
const top = [...lengths].sort((a, b) => b - a).slice(0, 8);
console.log(
    `ROUTE_FIX before: count=${routes.length} limit=${LIMIT} mode=${MODE} topSourceLengths=${top.join(",")}`
);

const out = [];
let touched = 0;

for (const r of routes) {
    const src = r.source || "";
    if (src.length <= LIMIT) {
        out.push(r);
        continue;
    }

    const body = src.startsWith(PREFIX) && src.endsWith(SUFFIX)
        ? src.slice(PREFIX.length, src.length - SUFFIX.length)
        : null;

    if (body === null || /[()]/.test(body)) {
        console.error(`ROUTE_FIX_UNHANDLED len=${src.length} ${src.slice(0, 100)}`);
        out.push(r);
        continue;
    }

    if (MODE === "drop") {
        console.log(`ROUTE_FIX dropped route len=${src.length}`);
        touched++;
        continue;
    }

    const alts = body.split("|");
    let chunk = [];
    let size = PREFIX.length + SUFFIX.length;
    let pieces = 0;
    const flush = () => {
        if (!chunk.length) return;
        out.push({ ...r, source: PREFIX + chunk.join("|") + SUFFIX });
        pieces++;
        chunk = [];
        size = PREFIX.length + SUFFIX.length;
    };
    for (const alt of alts) {
        const extra = alt.length + (chunk.length ? 1 : 0);
        if (chunk.length && size + extra > LIMIT) flush();
        size += alt.length + (chunk.length ? 1 : 0);
        chunk.push(alt);
    }
    flush();
    console.log(`ROUTE_FIX split route len=${src.length} alternatives=${alts.length} into ${pieces} rules`);
    touched++;
}

manifest.routes = out;
writeFileSync(MANIFEST, JSON.stringify(manifest));

const after = out.map((r) => (r.source || "").length);
console.log(
    `ROUTE_FIX after: count=${out.length} touched=${touched} maxSourceLength=${Math.max(...after)}`
);
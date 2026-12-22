import { readFileSync } from "node:fs";

try {
    const manifest = JSON.parse(
        readFileSync(".amplify/deployment-manifest.json", "utf8")
    );

    const lists = [];
    (function find(node, trail) {
        if (!node || typeof node !== "object") return;
        for (const [key, value] of Object.entries(node)) {
            if (key === "routes" && Array.isArray(value)) {
                lists.push([`${trail}.routes`, value]);
            } else {
                find(value, `${trail}.${key}`);
            }
        }
    })(manifest, "manifest");

    for (const [trail, routes] of lists) {
        console.log(`ROUTES_LIST ${trail} count=${routes.length}`);
        for (let i = 733; i <= 743; i++) {
            if (routes[i] !== undefined) {
                console.log(`ROUTE[${i}] ${JSON.stringify(routes[i])}`);
            }
        }
    }
} catch (e) {
    console.log("SHOW_ROUTES_ERROR", e && e.message);
}
process.exit(0);
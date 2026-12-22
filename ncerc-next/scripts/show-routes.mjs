import { readFileSync } from "node:fs";

const manifest = JSON.parse(
    readFileSync(".amplify/deployment-manifest.json", "utf8")
);

// Find every "routes" list, wherever it sits in the file
function show(node, trail = "manifest") {
    if (!node || typeof node !== "object") return;
    for (const [key, value] of Object.entries(node)) {
        if (key === "routes" && Array.isArray(value)) {
            console.log(`${trail}.routes has ${value.length} rules`);
            for (const i of [740, 741, 742]) {
                console.log(i, JSON.stringify(value[i]));
            }
        } else {
            show(value, `${trail}.${key}`);
        }
    }
}

show(manifest);
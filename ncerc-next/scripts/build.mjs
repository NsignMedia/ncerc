import { spawnSync } from "node:child_process";
import path from "node:path";

const isWindows = process.platform === "win32";
const preload = path.resolve("scripts", "fd-guard.cjs").replace(/\\/g, "/");

const env = {
    ...process.env,
    NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ""} --require "${preload}"`.trim(),
};

const command = isWindows
    ? "npx next build"
    : 'echo "FD limit now: $(ulimit -n) (hard: $(ulimit -Hn))"; npx next build';

const result = spawnSync(command, { shell: true, stdio: "inherit", env });
process.exit(result.status ?? 1);
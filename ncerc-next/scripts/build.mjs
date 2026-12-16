import { spawnSync } from "node:child_process";

const isWindows = process.platform === "win32";

const command = isWindows
    ? "npx next build"
    : 'ulimit -n "$(ulimit -Hn)" 2>/dev/null; echo "FD limit now: $(ulimit -n) (hard: $(ulimit -Hn))"; npx next build';

const result = spawnSync(command, { shell: true, stdio: "inherit" });
process.exit(result.status ?? 1);
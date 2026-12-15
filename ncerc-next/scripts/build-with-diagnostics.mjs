import { spawn } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const extraArgs = process.argv.slice(2);
const isLinux = process.platform === "linux";
const isWin = process.platform === "win32";

console.log(
    `BUILD_WRAPPER_MARKER v1 platform=${process.platform} node=${process.version} cwd=${process.cwd()}`
);

function limitsLine(pid) {
    try {
        const line = readFileSync(`/proc/${pid}/limits`, "utf8")
            .split("\n")
            .find((l) => l.startsWith("Max open files"));
        return line ? line.replace(/\s+/g, " ") : "unknown";
    } catch {
        return "unknown";
    }
}

const seen = new Set();
function snapshot() {
    let pids = [];
    try {
        pids = readdirSync("/proc").filter((d) => /^\d+$/.test(d));
    } catch {
        return;
    }
    for (const pid of pids) {
        let cmd = "";
        try {
            cmd = readFileSync(`/proc/${pid}/cmdline`, "utf8")
                .replace(/\0/g, " ")
                .slice(0, 80);
        } catch {
            continue;
        }
        if (!/node|next/.test(cmd)) continue;
        let open = -1;
        try {
            open = readdirSync(`/proc/${pid}/fd`).length;
        } catch {
            continue;
        }
        if (!seen.has(pid)) {
            seen.add(pid);
            console.log(`FD_LIMITS pid=${pid} ${limitsLine(pid)}`);
        }
        console.log(`FD_MONITOR pid=${pid} open=${open} cmd="${cmd}"`);
    }
}

let child;
let timer;

if (isLinux) {
    console.log(`FD_LIMITS_WRAPPER ${limitsLine("self")}`);
    const script = [
        'echo "FD_SOFT_BEFORE=$(ulimit -Sn)"',
        'echo "FD_HARD=$(ulimit -Hn)"',
        "HARD=$(ulimit -Hn)",
        "T=65536",
        'if [ "$HARD" != "unlimited" ] && [ "$HARD" -lt "$T" ]; then T="$HARD"; fi',
        'ulimit -Sn "$T" || echo FD_LIMIT_CHANGE_FAILED',
        'echo "FD_SOFT_AFTER=$(ulimit -Sn)"',
        'exec "$@"',
    ].join("; ");
    child = spawn(
        "sh",
        ["-c", script, "sh", "./node_modules/.bin/next", "build", ...extraArgs],
        { stdio: "inherit" }
    );
    timer = setInterval(snapshot, 3000);
} else {
    const bin = path.join("node_modules", ".bin", isWin ? "next.cmd" : "next");
    child = spawn(bin, ["build", ...extraArgs], { stdio: "inherit", shell: isWin });
}

child.on("exit", (code, signal) => {
    if (timer) clearInterval(timer);
    console.log(`NEXT_BUILD_EXIT code=${code} signal=${signal}`);
    process.exit(code ?? 1);
});
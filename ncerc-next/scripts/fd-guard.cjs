const fs = require("node:fs");
const p = fs.promises;

const MAX = 128;
let active = 0;
const waiting = [];
const acquire = () =>
    active < MAX ? (active++, Promise.resolve()) : new Promise((r) => waiting.push(r));
const release = () => {
    const next = waiting.shift();
    if (next) next();
    else active--;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

for (const name of ["readFile", "writeFile", "appendFile", "copyFile", "stat", "readdir"]) {
    const original = p[name].bind(p);
    p[name] = async (...args) => {
        await acquire();
        try {
            for (let i = 0; ; i++) {
                try {
                    return await original(...args);
                } catch (e) {
                    if (e && e.code === "EMFILE" && i < 8) {
                        await sleep(25 * (i + 1));
                        continue;
                    }
                    throw e;
                }
            }
        } finally {
            release();
        }
    };
}

if (!process.env.FD_GUARD_LOGGED) {
    process.env.FD_GUARD_LOGGED = "1";
    console.log("fd-guard active: max 128 concurrent file operations");
}
import { createRequire as topLevelCreateRequire } from 'module';
const require = topLevelCreateRequire(import.meta.url);

// C:/Users/MEDIA/AppData/Local/npm-cache/_npx/a9e12f48e1aa8585/node_modules/@aws-amplifygen3/adapter-nextjs/dist/bundle/opennext/runtime/proxy-entrypoint.ts
import { AsyncLocalStorage } from "node:async_hooks";

// C:/Users/MEDIA/AppData/Local/npm-cache/_npx/a9e12f48e1aa8585/node_modules/@aws-amplifygen3/adapter-nextjs/dist/bundle/node_modules/@aws-amplifygen3/nodejs-server-runtime/dist/esm/parse-endpoint.js
function parseEndpoint(envValue) {
  if (envValue === void 0 || envValue === "") {
    return { host: "localhost", port: 3e3 };
  }
  const lastColon = envValue.lastIndexOf(":");
  if (lastColon < 0) {
    throw new Error(`Invalid endpoint format: "${envValue}". Expected "host:port".`);
  }
  const host = envValue.slice(0, lastColon);
  const portStr = envValue.slice(lastColon + 1);
  if (host.length === 0) {
    throw new Error(`Invalid endpoint format: "${envValue}". Host cannot be empty.`);
  }
  const port = Number(portStr);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid endpoint format: "${envValue}". Port must be an integer between 1 and 65535.`);
  }
  return { host, port };
}

// C:/Users/MEDIA/AppData/Local/npm-cache/_npx/a9e12f48e1aa8585/node_modules/@aws-amplifygen3/adapter-nextjs/dist/bundle/node_modules/@aws-amplifygen3/nodejs-server-runtime/dist/esm/loader.js
import { createRequire } from "node:module";
async function loadServerEntry(serverEntry, moduleSystem) {
  try {
    if (moduleSystem === "cjs") {
      const require2 = createRequire(import.meta.url);
      require2(serverEntry);
    } else {
      await import(serverEntry);
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`Failed to load server entry "${serverEntry}" (${moduleSystem}): ${message}`);
  }
}

// C:/Users/MEDIA/AppData/Local/npm-cache/_npx/a9e12f48e1aa8585/node_modules/@aws-amplifygen3/adapter-nextjs/dist/bundle/node_modules/@aws-amplifygen3/nodejs-server-runtime/dist/esm/proxy.js
async function startProxy(config) {
  const earlySigtermExit = () => {
    process.exit(0);
  };
  process.on("SIGTERM", earlySigtermExit);
  const { host, port } = parseEndpoint(process.env.AWS_LAMBDA_HTTP_ENDPOINT);
  process.env[config.envMapping.host] = host;
  process.env[config.envMapping.port] = String(port);
  if (config.extraEnv) {
    for (const [key, value] of Object.entries(config.extraEnv)) {
      process.env[key] = value;
    }
  }
  await loadServerEntry(config.serverEntry, config.moduleSystem);
  const { runPostListenLifecycle } = await import("./lifecycle-HPZCCNGN.mjs");
  await runPostListenLifecycle(config, host, port, earlySigtermExit);
}

// C:/Users/MEDIA/AppData/Local/npm-cache/_npx/a9e12f48e1aa8585/node_modules/@aws-amplifygen3/adapter-nextjs/dist/bundle/node_modules/@aws-amplifygen3/nodejs-server-runtime/dist/esm/forwarded-host.js
import { subscribe } from "node:diagnostics_channel";
function restoreForwardedHost() {
  subscribe("http.server.request.start", (message) => {
    const { request } = message;
    const forwardedHost = String(request.headers["x-forwarded-host"] ?? "").split(",")[0].trim();
    if (forwardedHost === "")
      return;
    request.headers.host = forwardedHost;
    const raw = request.rawHeaders;
    for (let i = 0; i < raw.length; i += 2) {
      if (raw[i].toLowerCase() === "host")
        raw[i + 1] = forwardedHost;
    }
  });
}

// C:/Users/MEDIA/AppData/Local/npm-cache/_npx/a9e12f48e1aa8585/node_modules/@aws-amplifygen3/adapter-nextjs/dist/bundle/opennext/runtime/proxy-entrypoint.ts
globalThis.__openNextAls ??= new AsyncLocalStorage();
restoreForwardedHost();
startProxy({
  serverEntry: "./server.js",
  moduleSystem: "cjs",
  envMapping: { host: "HOSTNAME", port: "PORT" },
  // Next's standalone server registers its own SIGTERM handler unless this
  // is set. Verified per version: 14.2 and 15.0–15.5 drain and exit 0
  // (benign); Next 16 exits 143 by design, which hosting runtimes report
  // as an unclean shutdown. Next <16 builds route
  // through THIS path today, so this is insurance, deliberately so: a 15.x
  // backport of the 16 behavior would otherwise silently break every
  // shutdown here, exactly how the 16 change broke the nextjs path. Signal
  // lifecycle stays with the runtime proxy on both paths.
  extraEnv: { NEXT_MANUAL_SIG_HANDLE: "1" },
  logPrefix: "[opennext]"
}).catch((err) => {
  process.stderr.write(
    `[opennext] Fatal: ${err instanceof Error ? err.stack ?? err.message : String(err)}
`
  );
  process.exit(1);
});

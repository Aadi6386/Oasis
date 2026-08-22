#!/usr/bin/env node

/**
 * Ledger Calculator's dependency-free local server.
 *
 * ES modules are intentionally used by the app, which browsers do not load
 * from file:// URLs. Run `node serve.js`, then visit the address printed below.
 */
const { createReadStream, existsSync, statSync } = require("node:fs");
const { createServer } = require("node:http");
const { extname, normalize, resolve } = require("node:path");

const root = resolve(__dirname);
const port = Number(process.env.PORT) || 4173;
const mimeTypes = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".ico": "image/x-icon",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
};

const server = createServer((request, response) => {
    if (request.method !== "GET" && request.method !== "HEAD") {
        response.writeHead(405, { Allow: "GET, HEAD" });
        response.end();
        return;
    }

    const requestPath = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const relativePath = requestPath === "/" ? "index.html" : requestPath.replace(/^\/+/, "");
    const filePath = resolve(root, normalize(relativePath));

    const isInsideRoot = filePath === root || filePath.startsWith(`${root}/`);
    if (!isInsideRoot || !existsSync(filePath) || !statSync(filePath).isFile()) {
        response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Not found");
        return;
    }

    response.writeHead(200, {
        "Content-Type": mimeTypes[extname(filePath)] ?? "application/octet-stream",
        "Cache-Control": "no-store",
    });
    if (request.method === "HEAD") return response.end();
    createReadStream(filePath).pipe(response);
});

server.listen(port, "127.0.0.1", () => {
    console.log(`Ledger Calculator is running at http://127.0.0.1:${port}`);
    console.log("Press Ctrl+C to stop the local server.");
});

import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { getDbDebugInfo } from "~/data/db-path";

// GET /api/debug — diagnostic endpoint for troubleshooting DB path resolution
export const GET = () => {
  const debug = getDbDebugInfo();
  const cwd = process.cwd();

  // Check various paths
  const pathsToCheck = [
    resolve(cwd, "data", "timeless.db"),
    resolve(cwd, "public", "data", "timeless.db"),
    resolve(cwd, "src", "data", "timeless.db"),
    resolve(cwd, ".vercel", "output", "functions", "__server.func", "data", "timeless.db"),
    resolve("/var/task/functions/__server.func/data/timeless.db"),
    resolve("/var/task/data/timeless.db"),
    "/tmp/timeless.db",
  ];

  const pathResults: Record<string, boolean> = {};
  for (const p of pathsToCheck) {
    pathResults[p] = existsSync(p);
  }

  const body = JSON.stringify(
    {
      ok: true,
      env: {
        VERCEL: process.env.VERCEL,
        NODE_ENV: process.env.NODE_ENV,
        cwd,
      },
      dbDebug: debug,
      pathResults,
    },
    null,
    2,
  );

  return new Response(body, {
    status: 200,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
};

export default GET;

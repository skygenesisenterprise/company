/**
 * Builds the Sky Genesis Enterprise corporate website as a static export.
 *
 * The contact API route needs a Node server and cannot be exported. It is moved
 * aside for the duration of the build and restored afterwards, including when
 * the build fails, so the normal standalone build keeps it untouched.
 *
 * Usage: node scripts/build-static.mjs [--out <dir>]
 */

import { cpSync, existsSync, mkdirSync, renameSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const APP_ROOT = resolve(import.meta.dirname, "..");
const BACKUP_ROOT = join(APP_ROOT, ".static-export-disabled");
const SERVER_ROUTES = ["app/api/contact-sales"];
const moved = [];
let status = 1;

function restoreRoutes() {
	for (const { from, to } of moved.reverse()) {
		mkdirSync(dirname(from), { recursive: true });
		renameSync(to, from);
	}
	rmSync(BACKUP_ROOT, { recursive: true, force: true });
}

try {
	for (const route of SERVER_ROUTES) {
		const from = join(APP_ROOT, route);
		if (!existsSync(from)) continue;
		const to = join(BACKUP_ROOT, route);
		mkdirSync(dirname(to), { recursive: true });
		renameSync(from, to);
		moved.push({ from, to });
	}

	// Match the repository's own Next binary so the script works even when
	// invoked through a workspace filter that does not expose pnpm exec.
	const nextBin = join(APP_ROOT, "node_modules", ".bin", "next");
	const result = spawnSync(nextBin, ["build", "--webpack"], {
		cwd: APP_ROOT,
		stdio: "inherit",
		env: {
			...process.env,
			NEXT_OUTPUT: "export",
		},
	});
	status = result.status ?? 1;
} finally {
	restoreRoutes();
}

process.exitCode = status;

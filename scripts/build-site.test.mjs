import test from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, appendFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
test("build keeps cached assets compatible and versions Firebase imports", () => {
  const fixture = mkdtempSync(join(tmpdir(), "roadmap-build-"));
  try {
    mkdirSync(join(fixture, "scripts"));
    for (const file of ["README.pt-BR.md", "LICENSE", "site", "node_modules/marked", "scripts/build-site.mjs"]) {
      cpSync(join(root, file), join(fixture, file), { recursive: true });
    }
    const build = () => {
      execFileSync(process.execPath, [join(fixture, "scripts/build-site.mjs")]);
      const html = readFileSync(join(fixture, "public/index.html"), "utf8");
      const scripts = [...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map(match => match[1]);
      for (const name of scripts) {
        assert.match(name, /\.[a-f0-9]{12}\.js$/);
        assert.ok(existsSync(join(fixture, "public", name)));
      }
      const sync = scripts.find(name => name.startsWith("sync."));
      const config = readFileSync(join(fixture, "public", sync), "utf8").match(/from "\.\/(firebase-config\.[^"]+)"/)[1];
      assert.ok(existsSync(join(fixture, "public", config)));
      assert.equal((html.match(/data-id=/g) || []).length, 206);
      return { app: scripts.find(name => name.startsWith("app.")), sync, config };
    };
    const original = build();
    assert.deepEqual(build(), original);
    appendFileSync(join(fixture, "site/app.js"), "\n// changed application build\n");
    const changedApp = build();
    assert.notEqual(changedApp.app, original.app);
    assert.equal(changedApp.sync, original.sync);
    appendFileSync(join(fixture, "site/firebase-config.js"), "\n// changed Firebase configuration\n");
    const changedConfig = build();
    assert.notEqual(changedConfig.config, original.config);
    assert.notEqual(changedConfig.sync, original.sync);
    assert.equal(changedConfig.app, changedApp.app);
  } finally {
    assert.equal(dirname(resolve(fixture)), resolve(tmpdir()));
    assert.ok(fixture.includes("roadmap-build-"));
    rmSync(fixture, { recursive: true, force: true });
  }
});

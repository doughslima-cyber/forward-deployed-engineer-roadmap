import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../site/sync.js", import.meta.url), "utf8")
  .replace(/^import[\s\S]*?from "[^"]+";\r?\n/gm, "");
const key = "roadmap-fde-ptbr:progress-owner";
function client(local, storage = new Map()) {
  const writes = [];
  let authChanged, snapshot;
  const box = { dataset: {}, addEventListener() {}, querySelector: () => ({}) };
  const context = {
    console,
    document: { body: { dataset: {} }, getElementById: () => box },
    window: { RoadmapProgress: { ids: () => local, apply() {}, onToggle() {}, onReset() {} } },
    localStorage: { getItem: k => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, v), removeItem: k => storage.delete(k) },
    firebaseConfig: {}, initializeApp: () => ({}), getAuth: () => ({}), getFirestore: () => ({}),
    doc: (_db, collection, uid) => ({ collection, uid }),
    onAuthStateChanged: (_auth, callback) => { authChanged = callback; },
    onSnapshot: (_ref, callback) => { snapshot = callback; return () => {}; },
    setDoc: (...args) => { writes.push(args); return Promise.resolve(); },
    arrayUnion: (...items) => ({ union: items }), serverTimestamp: () => "server-time",
  };
  vm.runInNewContext(source, context);
  return {
    writes, storage,
    signIn: () => authChanged({ uid: "owner", email: "owner@example.test" }),
    signOut: () => authChanged(null),
    server: done => snapshot({ metadata: { hasPendingWrites: false, fromCache: false }, exists: () => true, data: () => ({ done }) }),
  };
}
test("guest progress is imported once, while stale account copies never re-add removed items", () => {
  const first = client(["article"]);
  first.signIn();
  assert.equal(first.writes.length, 1);
  assert.equal(first.writes[0][1].done.union[0], "article");
  assert.equal(first.storage.get(key), undefined);
  first.server(["article"]);
  assert.equal(first.storage.get(key), "owner");
  const reloaded = client(["article"], first.storage);
  reloaded.signIn();
  assert.equal(reloaded.writes.length, 0);
  reloaded.server([]);
  assert.equal(reloaded.writes.length, 0);
});
test("signing out allows new guest progress to be imported on the next login", () => {
  const storage = new Map([[key, "owner"]]);
  const signedIn = client([], storage);
  signedIn.signIn();
  signedIn.signOut();
  assert.equal(storage.has(key), false);
  const guest = client(["new-article"], storage);
  guest.signIn();
  assert.equal(guest.writes.length, 1);
  assert.equal(guest.writes[0][1].done.union[0], "new-article");
});

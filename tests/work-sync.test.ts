import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveWorkSyncUrl } from "../app/src/work-sync";

const pgUrl = "https://hackertrip-pgsql-d5e5tt2fe86e9c6-1445960691.ap-shanghai.app.tcloudbase.com/pairSync";
const legacyUrl = "https://test-1-d8gn28apcbf409627-1445960691.ap-shanghai.app.tcloudbase.com/pairSync";

test("fresh and existing official work sync settings use the new PG gateway", () => {
  for (const saved of [undefined, "", "  ", legacyUrl, "https://test-1-d8gn28apcbf409627.service.tcloudbase.com/pairSync"]) {
    assert.equal(resolveWorkSyncUrl(saved), pgUrl);
  }
});

test("custom settings retain their exact destination after trimming", () => {
  assert.equal(resolveWorkSyncUrl(" https://fixture.invalid/pairSync "), "https://fixture.invalid/pairSync");
  assert.equal(resolveWorkSyncUrl(legacyUrl + "?fixture=1"), legacyUrl + "?fixture=1");
  assert.equal(resolveWorkSyncUrl(pgUrl), pgUrl);
});

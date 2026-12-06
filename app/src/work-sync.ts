const defaultWorkSyncUrl =
  "https://hackertrip-pgsql-d5e5tt2fe86e9c6-1445960691.ap-shanghai.app.tcloudbase.com/pairSync";

const legacyWorkSyncUrls = new Set([
  "https://test-1-d8gn28apcbf409627-1445960691.ap-shanghai.app.tcloudbase.com/pairSync",
  "https://test-1-d8gn28apcbf409627.service.tcloudbase.com/pairSync",
]);

export function resolveWorkSyncUrl(savedUrl: unknown): string {
  const url = typeof savedUrl === "string" ? savedUrl.trim() : "";
  return url && !legacyWorkSyncUrls.has(url) ? url : defaultWorkSyncUrl;
}

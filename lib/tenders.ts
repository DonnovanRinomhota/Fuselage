import { listUploadedTenders } from "./store";
import { sampleTenders, withLiveState, type Tender } from "./sofala-sample";

/**
 * Portal tender list for display: uploaded ones first, then the real tenders loaded as demo data.
 * If uploaded records can't be read, pages still load with the demo tenders and `readError` set, so they can
 * show a warning instead of failing. The upload route calls listUploadedTenders() directly and stays strict
 * (fail closed) for the monthly cap.
 */
export async function loadTenders(): Promise<{ tenders: Tender[]; readError: boolean }> {
  let uploaded: Tender[] = [];
  let readError = false;
  try {
    uploaded = await listUploadedTenders();
  } catch (error) {
    console.error("[tenders] could not read uploaded tenders for display", error);
    readError = true;
  }
  const ids = new Set(uploaded.map((t) => t.id));
  const tenders = [...uploaded.sort((a, b) => (b.uploadedAt || "").localeCompare(a.uploadedAt || "")), ...sampleTenders.filter((t) => !ids.has(t.id))].map((t) => withLiveState(t));
  return { tenders, readError };
}

export async function allTenders(): Promise<Tender[]> {
  return (await loadTenders()).tenders;
}

export async function findTender(id: string) {
  return (await allTenders()).find((t) => t.id === id) ?? null;
}

export const READ_ERROR_NOTICE =
  "Some uploaded tenders couldn't be loaded just now, so this page may be incomplete. Refresh in a minute; if it keeps happening, tell the Spiritus team.";

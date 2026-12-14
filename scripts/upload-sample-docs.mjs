#!/usr/bin/env node
/**
 * Upload the screening PDFs for the demo tenders to the PRIVATE Vercel Blob store.
 * The portal serves them at /api/portal/files?doc=<name> to signed-in users only.
 *
 *   npx vercel env pull .env.local          (gets BLOB_READ_WRITE_TOKEN; needs `npx vercel login` once)
 *   node --env-file=.env.local scripts/upload-sample-docs.mjs ~/Fuselage-private-docs
 *
 * Or upload them in the Vercel dashboard: Storage → fuselage-tender-docs → Upload, into the folder files/samples/
 */
import { readdirSync, readFileSync } from "fs";
import path from "path";
import { put } from "@vercel/blob";

const dir = process.argv[2];
if (!dir) { console.error("Usage: node --env-file=.env.local scripts/upload-sample-docs.mjs <folder with PDFs>"); process.exit(1); }
if (!process.env.BLOB_READ_WRITE_TOKEN) { console.error("BLOB_READ_WRITE_TOKEN is not set. Run `npx vercel env pull .env.local` first."); process.exit(1); }

for (const name of readdirSync(dir).filter((n) => /^[\w.-]+\.pdf$/i.test(n))) {
  await put(`files/samples/${name}`, readFileSync(path.join(dir, name)), { access: "private", contentType: "application/pdf", addRandomSuffix: false, allowOverwrite: true });
  console.log(`Uploaded files/samples/${name}`);
}

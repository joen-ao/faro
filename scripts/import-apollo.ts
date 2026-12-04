import "./load-env";
import { readFileSync } from "node:fs";
import { getReadyDb } from "../src/db/client";
import type { AppDb } from "../src/db/types";
import { importApolloContacts } from "../src/features/import/apollo";

// Usage: tsx scripts/import-apollo.ts <file.csv> [--dry]
// CSV header: sector,name,title,company,city,employees,email,linkedin (F60). Prints counts only, never the contacts.
const file = process.argv[2];
const dry = process.argv.includes("--dry");
if (!file) {
  console.error("Usage: tsx scripts/import-apollo.ts <file.csv> [--dry]");
  process.exit(1);
}

function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  const endCell = () => {
    row.push(cell);
    cell = "";
  };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") endCell();
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      endCell();
      rows.push(row);
      row = [];
    } else cell += ch;
  }
  if (cell || row.length) {
    endCell();
    rows.push(row);
  }
  const [head, ...body] = rows.filter((r) => r.some((c) => c.trim()));
  const keys = (head ?? []).map((h) => h.replace(/^\uFEFF/, "").trim());
  return body.map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? "").trim()])));
}

const countBy = (xs: string[]) => xs.reduce<Record<string, number>>((a, x) => ({ ...a, [x]: (a[x] ?? 0) + 1 }), {});

async function main() {
  const rows = parseCsv(readFileSync(file!, "utf8"));
  console.log(`Filas: ${rows.length}`);
  if (dry) return;
  const db = (await getReadyDb()) as unknown as AppDb;
  const r = await importApolloContacts(db, rows);
  console.log(
    JSON.stringify({
      creados: r.created,
      omitidos: r.skipped.length,
      porMotivo: countBy(r.skipped.map((s) => s.reason)),
      busquedas: Object.keys(r.hunts),
    }),
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => process.exit());

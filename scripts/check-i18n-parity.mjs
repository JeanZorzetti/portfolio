import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const enDir = fileURLToPath(new URL('../src/content/case-studies/en/', import.meta.url));
const ptDir = fileURLToPath(new URL('../src/content/case-studies/pt/', import.meta.url));

const enSlugs = readdirSync(enDir).map((f) => f.replace(/\.md$/, '')).sort();
const ptSlugs = readdirSync(ptDir).map((f) => f.replace(/\.md$/, '')).sort();

const missingInPt = enSlugs.filter((s) => !ptSlugs.includes(s));
const orphanedPt = ptSlugs.filter((s) => !enSlugs.includes(s));

// A missing PT translation is by design — the PT route falls back to the EN entry.
if (missingInPt.length) {
  console.log('Missing PT translation (falls back to EN, not an error):', missingInPt.join(', '));
}

// A PT file with no EN source is unreachable: EN drives the route list.
if (orphanedPt.length) {
  console.error('PT file with no EN source (orphaned, this IS an error):', orphanedPt.join(', '));
  process.exit(1);
}

console.log(`EN/PT parity check passed: ${enSlugs.length} case studies, ${enSlugs.length - missingInPt.length} translated.`);

import { mkdirSync, writeFileSync } from 'node:fs';
// One exact price, one concrete positioning reason, nothing else.
const entryText = "Next Friday Bitcoin prints $49,180: a month-long washout left shorts crowded, and thin year-end books turn their covering into the bid.";
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entryText, 'utf8');

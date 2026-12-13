import { mkdirSync, writeFileSync } from 'fs';
const line = "Bitcoin closes next Friday at $49,250: after a 29% monthly washout, crowded shorts into thin year-end liquidity make covering the marginal bid.";
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);

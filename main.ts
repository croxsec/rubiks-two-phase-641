// rubiks-cube-solver-01 entry: two-phase search (Kociemba via cubejs 1.3.2, MIT, vendored in vendor/) with solution
// verification. Deterministic: budgets are search nodes, never the wall clock. For each instance it searches for a
// short solution (8M nodes), verifies it by replay; on failure it retries cubejs-style first-solution (2M nodes),
// verifies again; a last-resort empty answer keeps the instance answered in valid format.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './vendor/cube.mjs';
import { initTables, solve } from './vendor/twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

initTables();

/** A verified move list for `cube`, or null. */
function verified(cube: Cube, moves: number[] | null): number[] | null {
  if (moves === null || moves.length === 0) return null;
  return cube.clone().apply(moves).isSolved() ? moves : null;
}

for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  mkdirSync(join(O, id), { recursive: true });
  if (cube === null) {
    writeFileSync(join(O, id, 'solution.txt'), '\n');
    continue;
  }
  let moves = verified(cube, solve(cube, { maxLength: 22, nodes: 8_000_000 }).moves);
  if (moves === null) moves = verified(cube, solve(cube, { maxLength: 22, nodes: 2_000_000, first: true }).moves);
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}

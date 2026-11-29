# rubiks-cube-solver-01 entry

Two-phase Rubik's Cube solver (Kociemba's algorithm as cubejs 1.3.2, MIT) with
solution verification and deterministic node budgets.

## Run locally

```
MAKEFUN_INPUT_DIR=<dir with i001..i010>/cube.txt MAKEFUN_OUTPUT_DIR=<out dir> node main.ts
```

Defaults: `/input` and `/output`. Writes `<out>/<id>/solution.txt` per instance.

## Notes

- Search is deterministic: budgets are search nodes (8M primary, 2M fallback),
  never the wall clock; two runs on the same set give byte-identical output.
- Each solution is verified by replay before writing; failures fall back and
  finally write an empty (valid-format, zero-score) answer.
- MIT solver core vendored in `vendor/` (`twophase.mjs`, `cube.mjs`) with its
  `LICENSE` and `NOTICE` beside it.

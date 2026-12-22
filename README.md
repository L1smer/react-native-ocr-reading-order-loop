# react-native-ocr: orderByReadingOrder never returns

Minimal reproduction for a bug in `@react-native-ocr/core` 0.11.0.
`orderByReadingOrder` (used by `runOcr` to sort detected text boxes) loops forever on some layouts,
so `runOcr` never resolves.

The data is a made-up receipt of 7 boxes, see `repro.mjs`. The function is pure math, so it runs in
plain Node. `stub-executorch/` stands in for `react-native-executorch`: it only provides
`boundingBoxOfPoints`, the one import the function needs.

## Run it

Needs Node 22 or newer.

```sh
npm install
npm run repro
```

Output with 0.11.0:

```text
BUG: orderByReadingOrder is still running after 5 s on 7 boxes. It loops forever.
```

## With the proposed fix

`patches/` holds the 2-line fix from the PR. To try it:

```sh
npm run apply-fix
npm run repro
```

```text
OK: finished. Reading order: PARAGON FISKALNY | 1 x | 2 x | MLEKO 2% 1L | CHLEB ZYTNI | 3,49 A | 9,98 B
```

`npm run undo-fix` brings back the original code.

## Why it loops

The quantity column ends at x 30 and the item names start at x 66. The header starts at x 50,
inside that gap and past its middle (x 48). So step 1 finds no gutter (the gap left is 20 px, the
minimum is 24 px), step 2 finds the gutter among the narrow boxes at x 48, but no box crosses
x 48. `spanning` is empty, the whole part becomes the only band and is pushed back unchanged,
forever.

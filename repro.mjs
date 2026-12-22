// Repro: orderByReadingOrder in @react-native-ocr/core 0.11.0 never returns for this layout.
// It runs in a worker thread so this script can report the hang instead of freezing.
import { Worker } from 'node:worker_threads';

// A made-up receipt: a wide header and two item rows. Boxes are [x0, y0, x1, y1] in pixels.
//
//   x:  0    30  50  66                 255 262          400
//            [ PARAGON FISKALNY ......................]          header, starts at x 50
//   [1 x]            [MLEKO 2% 1L ..........] [3,49 A ......]
//   [2 x]            [CHLEB ZYTNI ......]     [9,98 B ......]
//
// The quantity column ends at x 30 and the item names start at x 66, a 36 px gap.
// The header starts at x 50, inside that gap but past its middle (x 48).
export const boxes = [
  ['PARAGON FISKALNY', 50, 0, 320, 20],
  ['1 x', 0, 40, 30, 60], ['MLEKO 2% 1L', 66, 40, 255, 60], ['3,49 A', 262, 40, 400, 60],
  ['2 x', 0, 70, 30, 90], ['CHLEB ZYTNI', 66, 70, 230, 90], ['9,98 B', 262, 70, 400, 90],
];

const worker = new Worker(new URL('./order.mjs', import.meta.url), { workerData: boxes });
const timer = setTimeout(() => {
  console.log('BUG: orderByReadingOrder is still running after 5 s on 7 boxes. It loops forever.');
  worker.terminate();
  process.exitCode = 1;
}, 5000);
worker.on('message', (order) => {
  clearTimeout(timer);
  console.log('OK: finished. Reading order:', order.join(' | '));
});
worker.on('error', (e) => { clearTimeout(timer); console.error(e); process.exitCode = 1; });

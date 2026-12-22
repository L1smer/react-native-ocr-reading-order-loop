import { parentPort, workerData } from 'node:worker_threads';
// orderByReadingOrder is not exported from the package entry, so it is loaded from its file.
import { orderByReadingOrder } from './node_modules/@react-native-ocr/core/lib/module/ocr/geometry.js';

const items = workerData.map(([text, x0, y0, x1, y1]) => ({
  text,
  quad: [{ x: x0, y: y0 }, { x: x1, y: y0 }, { x: x1, y: y1 }, { x: x0, y: y1 }],
}));
parentPort.postMessage(orderByReadingOrder(items).map((it) => it.text));

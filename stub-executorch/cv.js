// Same result as react-native-executorch's boundingBoxOfPoints for 'xyxy': the box around the points.
export function boundingBoxOfPoints(points) {
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  return { xmin: Math.min(...xs), ymin: Math.min(...ys), xmax: Math.max(...xs), ymax: Math.max(...ys) };
}

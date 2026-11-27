import type { Point } from "@/config/scene";

/**
 * Solve the 3×3 projective transform (homography) that maps the rectangle
 * (0,0)-(w,h) onto four arbitrary destination corners, and return it as a CSS
 * `matrix3d(...)` string for an element with `transform-origin: 0 0`.
 *
 * Corner order: top-left, top-right, bottom-right, bottom-left.
 */
export function rectToQuadMatrix3d(
  w: number,
  h: number,
  quad: [Point, Point, Point, Point],
): string {
  const src: Point[] = [
    { x: 0, y: 0 },
    { x: w, y: 0 },
    { x: w, y: h },
    { x: 0, y: h },
  ];

  // Build the 8×8 system  A·p = b  for p = [a b c d e f g h]
  const A: number[][] = [];
  const b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const { x, y } = src[i];
    const { x: X, y: Y } = quad[i];
    A.push([x, y, 1, 0, 0, 0, -x * X, -y * X]);
    b.push(X);
    A.push([0, 0, 0, x, y, 1, -x * Y, -y * Y]);
    b.push(Y);
  }
  const [a, bb, c, d, e, f, g, hh] = solve(A, b);

  // H = [[a b c],[d e f],[g h 1]] → column-major matrix3d, z left untouched.
  const m = [a, d, 0, g, bb, e, 0, hh, 0, 0, 1, 0, c, f, 0, 1];
  return `matrix3d(${m.map((n) => +n.toFixed(10)).join(",")})`;
}

/** Gaussian elimination with partial pivoting. */
function solve(A: number[][], b: number[]): number[] {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
    }
    [M[col], M[pivot]] = [M[pivot], M[col]];
    const div = M[col][col];
    if (Math.abs(div) < 1e-12) throw new Error("Degenerate screen corners");
    for (let k = col; k <= n; k++) M[col][k] /= div;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = M[r][col];
      for (let k = col; k <= n; k++) M[r][k] -= factor * M[col][k];
    }
  }
  return M.map((row) => row[n]);
}

import { FormationType } from "../types";

export interface FormationSlot {
  /** Curved horizontal offset in world units */
  x: number;
  /** Vertical offset in world units */
  y: number;
  /** Concave depth offset along camera forward (negative = wings curve closer to camera) */
  z: number;
  /** Inward yaw rotation around camera up axis (radians) so each card faces the viewer */
  yaw: number;
  /** Staggered arrival order (0..count-1) */
  order: number;
}

/**
 * Guaranteed ZERO-OVERLAP organic formations wrapped onto a concave cylindrical arc
 * facing the camera:
 * - Middle row is ALWAYS the longest row.
 * - Top half forms a full, soft oval crown.
 * - Bottom half tapers inward conservatively away from bottom-left and bottom-right
 *   courtyard vases, plum blossoms, and HUD controls.
 */
export function buildFormationSlots(
  count: number,
  type: FormationType,
): FormationSlot[] {
  const slots: FormationSlot[] = [];
  const rows = buildRowCounts(count, type);
  const numRows = rows.length;

  // Spacing derived from exact card geometry ratio (1.42 x 0.78) to guarantee zero overlap
  const colStep = 1.64;
  const rowStep = 0.96;
  const totalHeight = (numRows - 1) * rowStep;

  // Concave amphitheater arc radius wrapping smoothly around the camera view
  const arcRadius = 11.8;

  let idx = 0;
  for (let r = 0; r < numRows; r++) {
    const cols = rows[r];
    const rowWidth = (cols - 1) * colStep;
    const brickShift =
      type === "brick" ? (r % 2 === 0 ? -colStep * 0.16 : colStep * 0.16) : 0;
    const baseRowY = totalHeight * 0.5 - r * rowStep;

    for (let c = 0; c < cols; c++) {
      const arcDist = -rowWidth * 0.5 + c * colStep + brickShift;
      const theta = arcDist / arcRadius;
      // Cylindrical wrap: center sits back at z=0, left/right wings sweep gently toward the camera (z<0)
      const xArc = Math.sin(theta) * arcRadius;
      const zArc = -arcRadius * (1 - Math.cos(theta));
      // Rotate right wing left (negative yaw) and left wing right (positive yaw) to face the lens
      const yaw = -theta;

      // Subtle oval arch lifting center of top row upward (away from row 1 -> zero overlap)
      const uNorm = rowWidth > 0 ? Math.abs(arcDist) / (rowWidth * 0.5) : 0;
      const crownLift = r === 0 ? (1 - uNorm * uNorm) * 0.14 : 0;

      slots.push({
        x: xArc,
        y: baseRowY + crownLift,
        z: zArc,
        yaw,
        order: idx++,
      });
    }
  }
  return slots;
}

function buildRowCounts(count: number, type: FormationType): number[] {
  if (count <= 6) return [count];

  // Always guarantee: middle row is longest, upper half is full oval, bottom tapers sharply inward
  if (count === 24) {
    return type === "kernel" ? [6, 7, 8, 3] : [5, 6, 7, 4, 2];
  }
  if (count === 25) {
    return type === "kernel" ? [5, 6, 7, 4, 3] : [5, 6, 7, 5, 2];
  }
  if (count === 23) {
    return type === "kernel" ? [5, 7, 8, 3] : [5, 6, 7, 3, 2];
  }
  if (count === 30) {
    return type === "kernel" ? [6, 7, 8, 6, 3] : [5, 6, 8, 7, 4];
  }
  if (count === 29) {
    return type === "kernel" ? [6, 7, 8, 5, 3] : [5, 6, 8, 7, 3];
  }
  if (count === 32) {
    return [6, 7, 8, 7, 4];
  }
  if (count === 38) {
    return [7, 8, 8, 8, 7];
  }

  // Fallback for any custom member count: middle row longest, full top, narrow tucked bottom
  const rowCount = count <= 14 ? 3 : count <= 22 ? 4 : 5;
  const midIdx = rowCount === 4 ? 2 : Math.floor(rowCount / 2);
  const weights =
    rowCount === 3
      ? [0.34, 0.44, 0.22]
      : rowCount === 4
        ? [0.25, 0.29, 0.34, 0.12]
        : [0.22, 0.25, 0.30, 0.15, 0.08];

  const out: number[] = [];
  let rem = count;
  for (let i = 0; i < rowCount; i++) {
    const share = Math.max(1, Math.round(weights[i] * count));
    const take = i === rowCount - 1 ? rem : Math.min(rem - (rowCount - 1 - i), share);
    out.push(Math.max(1, take));
    rem -= take;
  }
  if (rem !== 0) {
    out[midIdx] += rem;
  }
  return out;
}

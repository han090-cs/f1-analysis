// Shared circuit-outline orientation for every renderer
// (TrackMap, DriveMode/Drive3D, ExploreTab).
//
// 2026-12-27 audit (Ko Han: "map ပုံမကျသေးဖူး"): the GeoJSON data
// in circuits-data.ts is faithful (cos(lat) projection verified
// against source bboxes, north-up). The shape errors were in the
// renderers: TrackMap smoothed raw vertices with wildly irregular
// spacing (worst vertex dragged 180 of 1000 units on Sepang) and
// rotated 22/40 circuits sideways, while DriveMode/ExploreTab did
// neither — same circuit, different shape per tab. Direction
// reversal for Singapore/Paul Ricard also existed only in
// TrackMap, so those two ran backwards in Drive/3D.
//
// One pipeline now: orientedOutlinePts() returns the outline in
// real running direction, north-up, duplicate closing point
// dropped. No smoothing, no rotation — renderers fit it with
// preserveAspectRatio instead of distorting it.
import { CIRCUITS } from "./circuits-data";

/** Outlines whose source winding is opposite the real running
 *  direction (signed-area audit of all 40 vs known direction:
 *  exactly these two are wrong). */
const REVERSED = new Set(["sg-2008", "fr-1969"]);

export function orientedOutlinePts(outlineId: string): [number, number][] | null {
  const outline = CIRCUITS[outlineId];
  if (!outline) return null;
  let pts = outline.pts;
  // Drop the duplicate closing point (closed ring): resamplers
  // treat the loop as closed themselves, and the duplicate tore
  // open under any per-vertex processing.
  const first = pts[0];
  const last = pts[pts.length - 1];
  if (first && last && Math.hypot(first[0] - last[0], first[1] - last[1]) < 0.01) {
    pts = pts.slice(0, -1);
  }
  if (REVERSED.has(outlineId) && pts.length > 2) {
    // Reverse around the first point so arc 0 does not move.
    pts = [pts[0] as [number, number], ...pts.slice(1).reverse()];
  }
  return pts.map(([x, y]) => [x, y] as [number, number]);
}

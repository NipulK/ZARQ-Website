// Pixel regions in the owner's 1122 × 1402 portrait collages.
// Display the artwork unchanged; trim excess side background from front views
// to fit the same 4:5 portrait frame while keeping both bottles visible.
export type DecantPanel = { x: number; y: number; width: number; height: number };

export const decantPanels: Record<string, DecantPanel[]> = {
  "khamrah": [
    { x: 281, y: 0, width: 560, height: 700 },
    { x: 0, y: 708, width: 532, height: 694 },
    { x: 540, y: 708, width: 582, height: 694 },
  ],
  "hawas-ice": [
    { x: 277, y: 0, width: 568, height: 710 },
    { x: 0, y: 718, width: 558, height: 684 },
    { x: 566, y: 718, width: 556, height: 684 },
  ],
  "hawas-diva": [
    { x: 280, y: 0, width: 562, height: 702 },
    { x: 0, y: 708, width: 558, height: 694 },
    { x: 566, y: 708, width: 556, height: 694 },
  ],
  "odyssey-marshmallow": [
    { x: 282, y: 0, width: 558, height: 698 },
    { x: 0, y: 704, width: 558, height: 698 },
    { x: 566, y: 704, width: 556, height: 698 },
  ],
};

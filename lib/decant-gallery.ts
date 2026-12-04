// Pixel regions in the owner's 1122 × 1402 portrait collages.
// Display the supplied artwork unchanged; exclude the white panel gutters.
export type DecantPanel = { x: number; y: number; width: number; height: number };

export const decantPanels: Record<string, DecantPanel[]> = {
  "khamrah": [
    { x: 0, y: 0, width: 1122, height: 700 },
    { x: 0, y: 708, width: 532, height: 694 },
    { x: 540, y: 708, width: 582, height: 694 },
  ],
  "hawas-ice": [
    { x: 0, y: 0, width: 1122, height: 710 },
    { x: 0, y: 718, width: 558, height: 684 },
    { x: 566, y: 718, width: 556, height: 684 },
  ],
  "hawas-diva": [
    { x: 0, y: 0, width: 1122, height: 702 },
    { x: 0, y: 708, width: 558, height: 694 },
    { x: 566, y: 708, width: 556, height: 694 },
  ],
  "odyssey-marshmallow": [
    { x: 0, y: 0, width: 1122, height: 698 },
    { x: 0, y: 704, width: 558, height: 698 },
    { x: 566, y: 704, width: 556, height: 698 },
  ],
};

// Game state: one plain object, the single source of truth for Lamplight at Gull's Rest.
// Flags remember what the player has done, so Old Bram (and the dialogue) can remember too.
export const ITEM_KEY = 'key';
export const ITEM_MATCHES = 'matches';
export const ITEM_OIL = 'oil';

export function createInitialState() {
  return {
    // Wren's satchel starts with exactly two objects: the brass key and the box of matches.
    inventory: [ITEM_KEY, ITEM_MATCHES],
    selectedItem: null,
    chestOpen: false,
    lanternOiled: false,
    lanternLit: false,
    won: false,
    bramMet: false,
    wrenX: 700,
    // Where each hotspot wants Wren to stand before it answers.
    hotspotStandX: { bram: 470, chest: 520, lantern: 560 },
  };
}

export const ITEM_LABELS = {
  [ITEM_KEY]: 'Brass key',
  [ITEM_MATCHES]: 'Matches',
  [ITEM_OIL]: 'Oil flask',
};

export function hasItem(state, item) {
  return state.inventory.includes(item);
}

export function addItem(state, item) {
  if (!hasItem(state, item)) state.inventory.push(item);
}

export function removeItem(state, item) {
  state.inventory = state.inventory.filter((held) => held !== item);
  if (state.selectedItem === item) state.selectedItem = null;
}

/** The puzzle is solved only through the story's own chain: key, then oil, then match. */
export function puzzleProgress(state) {
  if (state.lanternLit) return 3;
  if (state.lanternOiled) return 2;
  if (state.chestOpen) return 1;
  return 0;
}

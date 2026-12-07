// Hotspots: what each of the three usable spots does, and how the inventory answers it.
// The puzzle is a story chain, not combine-everything: key → chest → oil → lantern → match.
import { ITEM_KEY, ITEM_LABELS, ITEM_MATCHES, ITEM_OIL, addItem, hasItem } from './state.js';
import { bramLine, lineFor } from './dialogue.js';
import { playPour, playStrike, playUnlock } from './audio.js';

export const HOTSPOT_IDS = ['bram', 'chest', 'lantern'];

export const HOTSPOT_VERBS = {
  bram: 'Talk to Old Bram',
  chest: 'Open the sea chest',
  lantern: 'Light the brass lantern',
};

/**
 * Answer a hotspot click. `say` shows a dialogue line, `refresh` repaints the scene and
 * inventory, `onWin` runs when the lamp is lit. Returns nothing; every branch speaks.
 */
export function answerHotspot(state, hotspotId, say, refresh, onWin) {
  if (state.won) {
    say(lineFor('alreadyLit'));
    return;
  }
  if (hotspotId === 'bram') {
    const line = bramLine(state);
    state.bramMet = true;
    say(line);
    refresh();
    return;
  }
  if (hotspotId === 'chest') {
    answerChest(state, say, refresh);
    return;
  }
  answerLantern(state, say, refresh, onWin);
}

function answerChest(state, say, refresh) {
  if (state.chestOpen) {
    say(lineFor('alreadyOpen'));
    return;
  }
  if (state.selectedItem === ITEM_OIL) {
    say(lineFor('wrongOil'));
    return;
  }
  if (state.selectedItem === ITEM_MATCHES) {
    say({ speaker: 'Wren', text: "Matches won't open a locked chest. The brass key will." });
    return;
  }
  if (state.selectedItem === ITEM_KEY || state.selectedItem === null) {
    state.chestOpen = true;
    addItem(state, ITEM_OIL);
    state.selectedItem = null;
    playUnlock();
    say(lineFor('chestOpen'));
    refresh();
    return;
  }
  say(lineFor('chestLocked'));
}

function answerLantern(state, say, refresh, onWin) {
  if (state.lanternLit) {
    say(lineFor('alreadyLit'));
    return;
  }
  if (state.selectedItem === ITEM_KEY) {
    say(lineFor('wrongKey'));
    return;
  }
  if (state.selectedItem === ITEM_OIL) {
    if (!state.lanternOiled) {
      state.lanternOiled = true;
      removeOilFromSatchel(state);
      playPour();
      say(lineFor('lanternOiled'));
      refresh();
    }
    return;
  }
  if (state.selectedItem === ITEM_MATCHES) {
    if (!state.lanternOiled) {
      say(lineFor('wrongMatches'));
      return;
    }
    state.lanternLit = true;
    state.won = true;
    state.selectedItem = null;
    playStrike();
    say(lineFor('lanternLit'));
    refresh();
    onWin();
    return;
  }
  say(lineFor(state.lanternOiled ? 'lanternOiled' : 'lanternDry'));
}

function removeOilFromSatchel(state) {
  state.inventory = state.inventory.filter((item) => item !== ITEM_OIL);
  if (state.selectedItem === ITEM_OIL) state.selectedItem = null;
}

export function verbForHotspot(state, hotspotId) {
  if (state.selectedItem === ITEM_KEY && hotspotId === 'chest') return 'Unlock the sea chest';
  if (state.selectedItem === ITEM_OIL && hotspotId === 'lantern') return 'Pour oil into the lantern';
  if (state.selectedItem === ITEM_MATCHES && hotspotId === 'lantern') return 'Strike a match at the lantern';
  if (state.selectedItem) return `Use ${ITEM_LABELS[state.selectedItem]} here`;
  return HOTSPOT_VERBS[hotspotId];
}

export { hasItem };

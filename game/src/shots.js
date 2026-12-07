// Screenshot scenes: ?shot=start|talk|chest|lit drives the real game forward to a
// fixed, readable moment, so each screenshot is a genuine state of the same code.
// start — the opening: scene, character, three hotspots, dialogue, two-item satchel.
// talk  — Wren has walked to Old Bram and heard his hint.
// chest — the chest stands open and the oil flask sits in the satchel.
// lit   — the lamp burns and the beam sweeps the sea: the win state.
import { answerHotspot } from './hotspots.js';

export const SHOT_NAMES = ['start', 'talk', 'chest', 'lit'];

export function applyShot(state, shot, hooks) {
  if (!SHOT_NAMES.includes(shot)) return;
  if (shot === 'start') return;
  if (shot === 'talk') {
    state.wrenX = state.hotspotStandX.bram;
    answerHotspot(state, 'bram', hooks.say, hooks.refresh, hooks.onWin);
    return;
  }
  if (shot === 'chest') {
    state.wrenX = state.hotspotStandX.chest;
    state.selectedItem = 'key';
    answerHotspot(state, 'chest', hooks.say, hooks.refresh, hooks.onWin);
    return;
  }
  // lit: play the whole story chain through the real rules.
  state.wrenX = state.hotspotStandX.chest;
  state.selectedItem = 'key';
  answerHotspot(state, 'chest', hooks.say, hooks.refresh, hooks.onWin);
  state.wrenX = state.hotspotStandX.lantern;
  state.selectedItem = 'oil';
  answerHotspot(state, 'lantern', hooks.say, hooks.refresh, hooks.onWin);
  state.selectedItem = 'matches';
  answerHotspot(state, 'lantern', hooks.say, hooks.refresh, hooks.onWin);
}

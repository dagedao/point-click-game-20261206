// Main: wires the stage together — clicks walk Wren to a hotspot and then use it,
// the keyboard reaches everything the mouse does, and the win banner ends the tale.
import { createInitialState, ITEM_LABELS } from './state.js';
import { answerHotspot, HOTSPOT_IDS, verbForHotspot } from './hotspots.js';
import { renderAll, setWrenWalking, showDialogue, showVerb } from './scene.js';
import { applyShot } from './shots.js';
import { lineFor } from './dialogue.js';
import { isMuted, playClick, playSelect, playWin, toggleMuted } from './audio.js';

const state = createInitialState();

const elements = {
  stage: document.getElementById('stage'),
  scene: document.getElementById('scene'),
  wrenArt: document.getElementById('wrenArt'),
  wrenFigure: document.getElementById('wrenFigure'),
  lanternFlame: document.getElementById('lanternFlame'),
  lampBulb: document.getElementById('lampBulb'),
  beam: document.getElementById('beam'),
  slots: document.getElementById('slots'),
  stepChest: document.getElementById('stepChest'),
  stepOil: document.getElementById('stepOil'),
  stepLight: document.getElementById('stepLight'),
  hotspotChest: document.getElementById('hotspotChest'),
  hotspotLantern: document.getElementById('hotspotLantern'),
  hotspotBram: document.getElementById('hotspotBram'),
  speaker: document.getElementById('speaker'),
  dialogueText: document.getElementById('dialogueText'),
  verbLine: document.getElementById('verbLine'),
  status: document.getElementById('status'),
  winBanner: document.getElementById('winBanner'),
  playAgain: document.getElementById('playAgain'),
  soundToggle: document.getElementById('soundToggle'),
  objective: document.getElementById('objective'),
};

const hotspots = {};
for (const id of HOTSPOT_IDS) hotspots[id] = document.querySelector(`[data-hotspot="${id}"]`);

function say(line) {
  showDialogue(elements, line);
}

function refresh() {
  renderAll(state, elements);
}

function onWin() {
  playWin();
  elements.winBanner.hidden = false;
  elements.objective.textContent = 'The light is lit — the ships are safe tonight.';
}

/** Walk first, then use: Wren strolls to the hotspot's standing spot, then it answers. */
function walkToHotspotAndUse(hotspotId) {
  const targetX = state.hotspotStandX[hotspotId];
  showVerb(elements, verbForHotspot(state, hotspotId));
  if (Math.abs(state.wrenX - targetX) < 4) {
    answerHotspot(state, hotspotId, say, refresh, onWin);
    return;
  }
  state.wrenX = targetX;
  setWrenWalking(elements, true);
  renderAll(state, elements);
  const travelMs = 1100;
  window.setTimeout(() => {
    setWrenWalking(elements, false);
    playClick();
    answerHotspot(state, hotspotId, say, refresh, onWin);
  }, travelMs);
}

for (const [id, button] of Object.entries(hotspots)) {
  button.addEventListener('click', () => walkToHotspotAndUse(id));
  button.addEventListener('mouseenter', () => showVerb(elements, verbForHotspot(state, id)));
  button.addEventListener('mouseleave', () => showVerb(elements, ''));
  button.addEventListener('focus', () => showVerb(elements, verbForHotspot(state, id)));
  button.addEventListener('blur', () => showVerb(elements, ''));
}

// Clicking the ground walks Wren there, with no hotspot to answer.
elements.scene.addEventListener('click', (event) => {
  const rect = elements.scene.getBoundingClientRect();
  const svgX = ((event.clientX - rect.left) / rect.width) * 1280;
  state.wrenX = Math.max(60, Math.min(1220, svgX));
  setWrenWalking(elements, true);
  renderAll(state, elements);
  playClick();
  window.setTimeout(() => setWrenWalking(elements, false), 1100);
});

elements.slots.addEventListener('click', (event) => {
  const slot = event.target.closest('.slot');
  if (!slot || slot.disabled) return;
  const item = slot.dataset.item;
  state.selectedItem = state.selectedItem === item ? null : item;
  playSelect();
  showVerb(elements, state.selectedItem ? `${ITEM_LABELS[item]} in hand — click where to use it.` : '');
  refresh();
});

elements.soundToggle.addEventListener('click', () => {
  const muted = toggleMuted();
  elements.soundToggle.textContent = muted ? 'Sound: off' : 'Sound: on';
  elements.soundToggle.setAttribute('aria-pressed', String(!muted));
});

elements.playAgain.addEventListener('click', () => {
  const fresh = createInitialState();
  Object.assign(state, fresh);
  state.inventory = [...fresh.inventory];
  elements.winBanner.hidden = true;
  elements.objective.textContent = 'Goal: light the great lamp before the storm reaches the shore.';
  say(lineFor('intro'));
  refresh();
});

// Keyboard: Tab moves between hotspots and inventory, Enter uses, 1–3 pick items, Esc puts an item away.
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && state.selectedItem) {
    state.selectedItem = null;
    showVerb(elements, '');
    refresh();
    return;
  }
  const index = ['1', '2', '3'].indexOf(event.key);
  if (index !== -1) {
    const item = state.inventory[index];
    if (item) {
      state.selectedItem = state.selectedItem === item ? null : item;
      playSelect();
      refresh();
    }
  }
});

// A ?shot= preset plays the real game to a fixed moment, for honest screenshots.
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) {
  applyShot(state, shot, { say, refresh, onWin });
  // The lit shot's win banner would cover the scene; hide it for the screenshot.
  if (shot === 'lit') elements.winBanner.hidden = true;
}
refresh();

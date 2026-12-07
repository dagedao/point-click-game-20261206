// Scene: paints the game state onto the page — Wren's walk, the lamp's glow,
// the inventory strip, the progress steps, and the little SVG icons for each object.
import { ITEM_KEY, ITEM_LABELS, ITEM_MATCHES, ITEM_OIL } from './state.js';

const ICONS = {
  [ITEM_KEY]: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="#ffd98a" stroke-width="3"/><line x1="16" y1="16" x2="27" y2="27" stroke="#ffd98a" stroke-width="3" stroke-linecap="round"/><line x1="22" y1="22" x2="26" y2="18" stroke="#ffd98a" stroke-width="3" stroke-linecap="round"/><line x1="25" y1="25" x2="28" y2="22" stroke="#ffd98a" stroke-width="3" stroke-linecap="round"/></svg>',
  [ITEM_MATCHES]: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="6" y="8" width="20" height="16" rx="3" fill="#b3402f" stroke="#f3e9d8" stroke-width="2"/><line x1="11" y1="12" x2="21" y2="12" stroke="#ffd98a" stroke-width="2.5" stroke-linecap="round"/><line x1="11" y1="17" x2="17" y2="17" stroke="#ffd98a" stroke-width="2.5" stroke-linecap="round"/><line x1="11" y1="22" x2="21" y2="22" stroke="#ffd98a" stroke-width="2.5" stroke-linecap="round"/></svg>',
  [ITEM_OIL]: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M13 4 h6 v5 h-6 Z" fill="#8a6f4d"/><path d="M10 9 h12 l3 8 q0 9 -9 9 q-9 0 -9 -9 Z" fill="#7a9a4a" stroke="#e8f0c8" stroke-width="2"/><line x1="12" y1="16" x2="20" y2="16" stroke="#e8f0c8" stroke-width="2"/></svg>',
};

export function renderAll(state, elements) {
  renderWren(state, elements);
  renderLamp(state, elements);
  renderInventory(state, elements);
  renderSteps(state, elements);
  renderHotspotMarks(state, elements);
}

/** Wren walks: her figure slides along the cliff path to the hotspot's standing spot. */
export function renderWren(state, elements) {
  const figure = elements.wrenArt;
  const dx = state.wrenX - 700;
  figure.style.transform = `translateX(${dx}px)`;
}

export function setWrenWalking(elements, walking) {
  elements.wrenFigure.classList.toggle('walking', walking);
}

function renderLamp(state, elements) {
  const flame = elements.lanternFlame;
  const beam = elements.beam;
  const bulb = elements.lampBulb;
  if (state.lanternLit) {
    flame.setAttribute('r', '9');
    beam.setAttribute('opacity', '1');
    bulb.setAttribute('fill', '#fff3c4');
  } else if (state.lanternOiled) {
    flame.setAttribute('r', '2');
    beam.setAttribute('opacity', '0');
    bulb.setAttribute('fill', '#e8d9a8');
  } else {
    flame.setAttribute('r', '0');
    beam.setAttribute('opacity', '0');
    bulb.setAttribute('fill', '#8a8478');
  }
}

function renderInventory(state, elements) {
  const slots = elements.slots;
  slots.innerHTML = '';
  const order = [ITEM_KEY, ITEM_MATCHES, ITEM_OIL];
  for (const item of order) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'slot';
    button.dataset.item = item;
    if (!state.inventory.includes(item)) {
      button.classList.add('empty');
      button.disabled = true;
      button.innerHTML = '<span>—</span>';
      button.setAttribute('aria-label', `${ITEM_LABELS[item]} (not carried)`);
    } else {
      button.innerHTML = `${ICONS[item]}<span>${ITEM_LABELS[item]}</span>`;
      button.setAttribute('aria-label', `${ITEM_LABELS[item]} — click to select`);
      if (state.selectedItem === item) button.classList.add('selected');
    }
    slots.appendChild(button);
  }
}

function renderSteps(state, elements) {
  elements.stepChest.classList.toggle('done', state.chestOpen);
  elements.stepOil.classList.toggle('done', state.lanternOiled);
  elements.stepLight.classList.toggle('done', state.lanternLit);
}

function renderHotspotMarks(state, elements) {
  elements.hotspotChest.classList.toggle('used', state.chestOpen);
  elements.hotspotLantern.classList.toggle('used', state.lanternLit);
}

export function showDialogue(elements, line) {
  elements.speaker.textContent = line.speaker;
  elements.dialogueText.textContent = line.text;
  elements.status.textContent = `${line.speaker}: ${line.text}`;
}

export function showVerb(elements, text) {
  elements.verbLine.textContent = text;
}

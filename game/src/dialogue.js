// Dialogue: every line the game speaks, and how Old Bram remembers what Wren has done.
// Bram's lines change with the puzzle's progress, so a second visit is never the same talk.
import { puzzleProgress } from './state.js';

export const LINES = {
  intro: {
    speaker: 'Bram',
    text: "Storm's coming, Wren. The lamp stands dark, the wick's dry as old rope — and the ships out there are counting on us.",
  },
  wrenIntro: {
    speaker: 'Wren',
    text: "Then I'll light it, Bram. Key, matches, and whatever's in that old sea chest — how hard can it be?",
  },
  chestLocked: {
    speaker: 'Wren',
    text: "Locked tight. The brass key on my satchel should fit — it always did, when Bram still kept the chest.",
  },
  chestOpen: {
    speaker: 'Wren',
    text: "There — the oil flask, still half full! Bram keeps everything, bless him. Now the lantern can drink.",
  },
  lanternDry: {
    speaker: 'Wren',
    text: "The wick is dry as tinder. No match in the world will light it until it's oiled.",
  },
  lanternOiled: {
    speaker: 'Wren',
    text: "Oiled and glistening. One steady match, and Gull's Rest will shine again.",
  },
  lanternLit: {
    speaker: 'Bram',
    text: "There she burns! Steady, golden, true — the ships will see her ten miles out. You did it, Wren.",
  },
  wrongKey: {
    speaker: 'Wren',
    text: "A key won't light a lamp. The lantern needs oil first, then a match.",
  },
  wrongMatches: {
    speaker: 'Wren',
    text: "Not yet — strike a match on a dry wick and it only smokes. Oil first.",
  },
  wrongOil: {
    speaker: 'Wren',
    text: "Oil belongs in the lantern, not poured over the old chest.",
  },
  alreadyOpen: {
    speaker: 'Wren',
    text: "The chest stands open and empty. Bram's oil is already in my satchel.",
  },
  alreadyLit: {
    speaker: 'Wren',
    text: "The lamp burns bright and steady. Gull's Rest is awake again.",
  },
};

/** Bram remembers: his greeting depends on how far Wren has got. */
export function bramLine(state) {
  const progress = puzzleProgress(state);
  if (progress === 3) {
    return { speaker: 'Bram', text: "Listen to her hum, Wren. Fifty years I've kept this light, and tonight you kept it. I'm proud of you, girl." };
  }
  if (progress === 2) {
    return { speaker: 'Bram', text: "The lantern's oiled — I can smell it from here. Strike your match steady, mind the wind. The ships are waiting." };
  }
  if (progress === 1) {
    return { speaker: 'Bram', text: "You found my oil, eh? I knew that chest still had a use. Pour it slow into the lantern — then your matches earn their keep." };
  }
  if (state.bramMet) {
    return { speaker: 'Bram', text: "Still here, Wren? The key opens the chest, the chest holds the oil, the oil feeds the lamp. That's the whole of it." };
  }
  return { speaker: 'Bram', text: "Ah, Wren. My knees won't climb the lamp-room steps any more, so the light is yours tonight. The chest by the door holds my oil — the key's in your satchel." };
}

export function lineFor(key) {
  return LINES[key];
}

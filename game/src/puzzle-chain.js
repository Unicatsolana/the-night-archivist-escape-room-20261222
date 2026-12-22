// One chain, every clue in plain sight:
// rug corner -> brass key -> drawer -> crank + note -> clock -> portrait plate
// red book spines IV VII II IX -> keypad 4729 -> silver key
// window panes moon, key, star -> symbol bolt -> silver key in the door.

export const SAFE_CODE = '4729';            // IV, VII, II, IX on the red spines
export const DIAL_ORDER = ['☾', '⚷', '★'];  // window panes, left to right
export const DIAL_FACES = ['☾', '⚷', '★', '☀', '♜', '✿'];

export const ITEMS = {
  brassKey: { icon: '⚷', name: 'Brass key', use: 'Fits the desk drawer.' },
  crank: { icon: '⟳', name: 'Clock crank', use: 'Winds the stopped clock.' },
  note: { icon: '✎', name: 'Archivist note', use: 'Red spines remember the safe. The window remembers the bolt.' },
  silverKey: { icon: '⚷', name: 'Silver key', use: 'Fits the door — once the bolt is open.' },
};

export function objectiveFor(s) {
  if (s.escaped) return 'You are out. <b>The archive keeps its secrets.</b>';
  if (!s.hasBrassKey) return 'Locked in at midnight. <b>Something glints where the rug curls.</b>';
  if (!s.drawerOpen) return 'A brass key. <b>Try the desk drawer.</b>';
  if (!s.clockWound) return 'A crank and a note. <b>Wind the stopped clock.</b>';
  if (!s.safeOpen) return 'Portrait open. <b>Red spines IV·VII·II·IX — feed the keypad.</b>';
  if (!s.boltOpen) return 'Silver key in hand. <b>Set the bolt: moon, key, star.</b>';
  return 'Bolt open. <b>Turn the silver key.</b>';
}

export function hintFor(s) {
  if (!s.hasBrassKey) return 'Click the curled corner of the rug, bottom left.';
  if (!s.drawerOpen) return 'Select the brass key, then click the desk drawer. Or just click the drawer.';
  if (!s.clockWound) return 'Click the stopped clock — the crank does the rest.';
  if (!s.safeOpen) return 'Roman numerals: IV=4, VII=7, II=2, IX=9. The safe wants 4729.';
  if (!s.boltOpen) return 'Click the round bolt on the door. Rings read ☾ ⚷ ★, left to right.';
  return 'Click the silver keyhole on the door.';
}

export function locksFor(s) {
  return [
    { label: 'KEYPAD SAFE', open: s.safeOpen },
    { label: 'SYMBOL BOLT', open: s.boltOpen },
    { label: 'SILVER KEY', open: s.escaped },
  ];
}

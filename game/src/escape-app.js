// The Night Archivist — state, clicks, keyboard, hint-when-stalled, shot staging.
import { buildRoomSvg } from './room-art.js';
import { SAFE_CODE, DIAL_ORDER, DIAL_FACES, ITEMS, objectiveFor, hintFor, locksFor } from './puzzle-chain.js';
import { renderInventory } from './inventory.js';
import { renderKeypadPanel, renderDialPanel, renderNotePanel, renderEndPanel } from './keypad-and-dial.js';
import { feel } from './sound-and-feel.js';

const $ = id => document.getElementById(id);
const HINT_STALL_SECONDS = 40;

function freshState() {
  return {
    rugLifted: false, hasBrassKey: false, drawerOpen: false,
    hasCrank: false, hasNote: false, clockWound: false,
    keypad: '', keypadShake: false, safeOpen: false, hasSilverKey: false,
    dial: ['☀', '♜', '✿'], boltOpen: false, escaped: false,
    lampOff: false, selected: null, justPicked: null, panel: null,
    moves: 0, hintsUsed: 0, elapsed: 0, lastProgressAt: 0,
    message: 'Midnight. One room, <b>three locks</b>, and a cat who knows everything.',
  };
}
let s = freshState();
let toastTimer = null;

function toast(text) {
  const el = $('toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function progress(message, sound) {
  s.message = message;
  s.lastProgressAt = s.elapsed;
  if (sound) feel[sound]();
}

function pickup(id, message) {
  s.justPicked = id;
  progress(message, 'pickup');
  toast(`Picked up: ${ITEMS[id].name}`);
  setTimeout(() => { s.justPicked = null; render(); }, 420);
}

function render() {
  const locks = locksFor(s).map(l =>
    `<span class="lock-chip ${l.open ? 'open' : ''}"><span class="dot">${l.open ? '✓' : '●'}</span> ${l.label}</span>`).join('');
  const stalled = s.elapsed - s.lastProgressAt >= HINT_STALL_SECONDS;
  const wait = Math.max(0, HINT_STALL_SECONDS - (s.elapsed - s.lastProgressAt));
  $('hud').innerHTML = `
    <div class="title">THE NIGHT ARCHIVIST<small>ONE ROOM · THREE LOCKS</small></div>
    <div id="objective">${objectiveFor(s)}</div>
    <div class="lock-track">${locks}</div>
    <button id="hintBtn" ${stalled && !s.escaped ? '' : 'disabled'}>${stalled ? '✦ Hint' : `Hint in ${wait}s`}</button>
    <div id="clockbox">${Math.floor(s.elapsed / 60)}:${String(s.elapsed % 60).padStart(2, '0')}<small>${s.moves} CLICKS</small></div>`;
  $('room').innerHTML = buildRoomSvg(s);
  $('tray').innerHTML = renderInventory(s);
  const overlay = $('overlay');
  if (s.panel === 'keypad') overlay.innerHTML = renderKeypadPanel(s);
  else if (s.panel === 'dial') overlay.innerHTML = renderDialPanel(s);
  else if (s.panel === 'note') overlay.innerHTML = renderNotePanel();
  else if (s.panel === 'end') overlay.innerHTML = renderEndPanel(s);
  else overlay.innerHTML = '';
  overlay.hidden = !s.panel;
  bind();
}

function bind() {
  document.querySelectorAll('.hot').forEach(el => {
    el.addEventListener('click', ev => { ev.stopPropagation(); act(el.dataset.action); });
  });
  document.querySelectorAll('[data-item]').forEach(el =>
    el.addEventListener('click', () => selectItem(el.dataset.item)));
  document.querySelectorAll('[data-key]').forEach(el =>
    el.addEventListener('click', () => pressKey(el.dataset.key)));
  document.querySelectorAll('[data-ring]').forEach(el =>
    el.addEventListener('click', () => turnRing(Number(el.dataset.ring))));
  document.querySelectorAll('[data-close]').forEach(el =>
    el.addEventListener('click', () => { s.panel = null; feel.tap(); render(); }));
  document.querySelectorAll('[data-restart]').forEach(el =>
    el.addEventListener('click', () => { s = freshState(); render(); }));
  const hint = $('hintBtn');
  if (hint) hint.addEventListener('click', useHint);
}

function selectItem(id) {
  s.moves++;
  if (id === 'note') { s.panel = 'note'; feel.tap(); render(); return; }
  s.selected = s.selected === id ? null : id;
  s.message = `<b>${ITEMS[id].name}</b> — ${ITEMS[id].use}`;
  feel.tap();
  render();
}

function useHint() {
  s.hintsUsed++;
  s.message = `✦ <b>Hint:</b> ${hintFor(s)}`;
  s.lastProgressAt = s.elapsed;
  feel.chime();
  render();
}

function act(action) {
  if (s.escaped) return;
  s.moves++;
  if (action === 'rug') {
    if (!s.rugLifted) {
      s.rugLifted = true;
      progress('Under the rug corner: a <b>brass key</b>, still warm from the cat.', 'tap');
    } else if (!s.hasBrassKey) {
      s.hasBrassKey = true;
      pickup('brassKey', '<b>Brass key</b> taken. The desk drawer has a brass lock…');
    } else { s.message = 'Just dust and one very smug cat.'; feel.tap(); }
  } else if (action === 'drawer') {
    if (s.drawerOpen) { s.message = 'The drawer holds only pencil stubs now.'; feel.tap(); }
    else if (s.hasBrassKey) {
      s.drawerOpen = true; s.hasCrank = true; s.hasNote = true;
      feel.keyTurn();
      pickup('crank', 'Drawer open: a <b>clock crank</b> and the archivist\'s <b>note</b>. Click the note to read it.');
    } else { s.message = 'Locked. A <b>brass key</b> would fit this lock.'; feel.denied(); }
  } else if (action === 'clock') {
    if (s.clockWound) { s.message = '11:47. It ticks like it means it now.'; feel.tap(); }
    else if (s.hasCrank) {
      s.clockWound = true;
      progress('The crank turns, the clock chimes — and the <b>portrait swings open</b> on a hidden plate: <b>☾ ⚷ ★</b>.', 'chime');
      toast('Portrait opened: ☾ ⚷ ★');
    } else { s.message = 'Stopped at 11:47, missing its <b>crank</b>. The socket is square.'; feel.tap(); }
  } else if (action === 'portrait') {
    s.message = s.clockWound
      ? 'Behind the portrait, a brass plate: <b>☾ ⚷ ★</b> — bolt order, left to right.'
      : 'The archivist, watching. The frame sits oddly loose on one side…';
    feel.tap();
  } else if (action === 'books') {
    s.message = 'Four red spines among the brown: <b>IV · VII · II · IX</b>. Roman numerals, in plain sight.';
    feel.tap();
  } else if (action === 'window') {
    s.message = 'Stained panes over the moon: <b>☾ moon · ⚷ key · ★ star</b>, left to right.';
    feel.tap();
  } else if (action === 'safe') {
    if (s.safeOpen) { s.message = 'The safe stands open and empty. It did its job.'; feel.tap(); }
    else { s.panel = 'keypad'; feel.tap(); }
  } else if (action === 'dial') {
    if (s.boltOpen) { s.message = 'The symbol bolt is open. Only the silver key remains.'; feel.tap(); }
    else { s.panel = 'dial'; feel.tap(); }
  } else if (action === 'door') {
    if (!s.boltOpen) { s.message = 'The door is held by the <b>symbol bolt</b> — three rings, ☾ ⚷ ★ somewhere in this room.'; feel.clunk(); }
    else if (!s.hasSilverKey) { s.message = 'Bolt open, but the keyhole wants a <b>silver key</b>. The safe, perhaps.'; feel.clunk(); }
    else {
      s.escaped = true; s.panel = 'end';
      progress('<b>Daybreak.</b> You are out of the archive.', 'escape');
    }
  } else if (action === 'lamp') {
    s.lampOff = !s.lampOff;
    s.message = s.lampOff
      ? 'Lamp off. Moonlight picks out the window panes: <b>☾ ⚷ ★</b> glowing.'
      : 'Lamp on. The room is warm and ordinary again. Almost.';
    feel.tap();
  }
  render();
}

function pressKey(key) {
  s.moves++;
  if (key === '⌫') { s.keypad = s.keypad.slice(0, -1); feel.tap(); }
  else if (key === '✓') { submitCode(); return; }
  else if (s.keypad.length < 4) { s.keypad += key; feel.keypadBeep(); }
  if (s.keypad.length === 4) { render(); setTimeout(submitCode, 260); return; }
  render();
}

function submitCode() {
  if (s.keypad === SAFE_CODE) {
    s.safeOpen = true; s.hasSilverKey = true; s.panel = null; s.keypad = '';
    feel.safeOpen();
    pickup('silverKey', 'The safe swings open: a <b>silver key</b> on green velvet. One lock left — the bolt.');
  } else {
    s.keypadShake = true;
    s.message = 'The safe buzzes: <b>wrong code</b>. The red spines know — IV, VII, II, IX.';
    feel.denied();
    render();
    setTimeout(() => { s.keypad = ''; s.keypadShake = false; render(); }, 480);
    return;
  }
  render();
}

function turnRing(i) {
  s.moves++;
  const next = (DIAL_FACES.indexOf(s.dial[i]) + 1) % DIAL_FACES.length;
  s.dial[i] = DIAL_FACES[next];
  feel.ringTurn();
  if (s.dial.join('') === DIAL_ORDER.join('')) {
    s.boltOpen = true; s.panel = null;
    progress('☾ ⚷ ★ — the <b>symbol bolt slides open</b> with a deep clunk.', 'boltSlide');
    toast('Symbol bolt open ✓');
  } else {
    s.message = `Rings read <b>${s.dial.join(' ')}</b>. The window remembers the order.`;
  }
  render();
}

document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape' && s.panel && s.panel !== 'end') { s.panel = null; render(); }
  else if (s.panel === 'keypad' && /^[0-9]$/.test(ev.key)) pressKey(ev.key);
  else if (s.panel === 'keypad' && ev.key === 'Backspace') pressKey('⌫');
  else if (s.panel === 'keypad' && ev.key === 'Enter') pressKey('✓');
  else if ((ev.key === 'h' || ev.key === 'H') && s.elapsed - s.lastProgressAt >= HINT_STALL_SECONDS) useHint();
});

// Deterministic staging for the maker's screenshots: real game, real state.
function stageShot(name) {
  if (name === 'cover') {
    Object.assign(s, { rugLifted: true, hasBrassKey: true, drawerOpen: true, hasCrank: true,
      hasNote: true, clockWound: true, keypad: '47', panel: 'keypad', moves: 14, elapsed: 96,
      message: 'Red spines <b>IV · VII · II · IX</b> — two digits in, the safe is listening.' });
  } else if (name === 'dial') {
    Object.assign(s, { rugLifted: true, hasBrassKey: true, drawerOpen: true, hasCrank: true,
      hasNote: true, clockWound: true, safeOpen: true, hasSilverKey: true,
      dial: ['☾', '⚷', '☀'], panel: 'dial', moves: 23, elapsed: 171,
      message: 'Silver key taken. The bolt wants <b>☾ ⚷ ★</b> — one ring to turn.' });
  } else if (name === 'room') {
    Object.assign(s, { rugLifted: true, hasBrassKey: true, drawerOpen: true, hasCrank: true,
      hasNote: true, clockWound: true, safeOpen: true, hasSilverKey: true, boltOpen: true,
      dial: ['☾', '⚷', '★'], moves: 27, elapsed: 203,
      message: 'Safe open, bolt open. <b>Turn the silver key</b> and walk into daybreak.' });
  } else if (name === 'escaped') {
    Object.assign(s, { rugLifted: true, hasBrassKey: true, drawerOpen: true, hasCrank: true,
      hasNote: true, clockWound: true, safeOpen: true, hasSilverKey: true, boltOpen: true,
      dial: ['☾', '⚷', '★'], escaped: true, panel: 'end', moves: 29, elapsed: 214,
      message: '<b>Daybreak.</b> You are out of the archive.' });
  }
}

s.lastProgressAt = 0;
const shot = new URLSearchParams(location.search).get('shot');
if (shot) { stageShot(shot); s.lastProgressAt = s.elapsed; }
render();
if (!shot) {
  setInterval(() => {
    if (!s.escaped) { s.elapsed++; if (s.elapsed % 5 === 0) render(); }
  }, 1000);
}

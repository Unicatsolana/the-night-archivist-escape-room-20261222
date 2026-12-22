// The two lock close-ups: safe keypad (digits) and door symbol dial (rings).

export function renderKeypadPanel(s) {
  const dots = '●'.repeat(s.keypad.length) + '○'.repeat(4 - s.keypad.length);
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✓'];
  return `<div class="panel side ${s.keypadShake ? 'shake' : ''}" role="dialog" aria-label="Safe keypad">
    <h2>⚷ KEYPAD SAFE</h2>
    <p>Four digits. <span class="clue">The red spines remember: IV · VII · II · IX.</span></p>
    <div class="keypad-display">${dots}</div>
    <div class="keypad-grid">
      ${keys.map(k => `<button data-key="${k}">${k}</button>`).join('')}
    </div>
    <button class="wide" data-close>Step back (Esc)</button>
  </div>`;
}

export function renderDialPanel(s) {
  return `<div class="panel" role="dialog" aria-label="Symbol bolt dial">
    <h2>☾ ⚷ ★ SYMBOL BOLT</h2>
    <p>Three rings on the door. Click a ring to turn it.<br>
    <span class="clue">The window panes read left to right.</span></p>
    <div class="dial-rings">
      ${s.dial.map((face, i) => `<button class="ring" data-ring="${i}" aria-label="Ring ${i + 1}">${face}</button>`).join('')}
    </div>
    <div class="ring-labels"><span>FIRST</span><span>SECOND</span><span>THIRD</span></div>
    <button class="wide" data-close>Step back (Esc)</button>
  </div>`;
}

export function renderNotePanel() {
  return `<div class="panel" role="dialog" aria-label="Archivist note">
    <h2>✎ THE ARCHIVIST'S NOTE</h2>
    <div class="note-paper">“Red spines remember the safe.<br>
    The window remembers the bolt.<br>
    Wind my clock and the portrait<br>will tell you the rest.”</div>
    <button class="wide" data-close>Fold it away (Esc)</button>
  </div>`;
}

export function renderEndPanel(s) {
  const mins = Math.floor(s.elapsed / 60), secs = String(s.elapsed % 60).padStart(2, '0');
  const rank = s.hintsUsed === 0 ? 'Night Archivist' : s.hintsUsed <= 2 ? 'Careful Reader' : 'Lucky Guest';
  return `<div class="panel" role="dialog" aria-label="You escaped">
    <h2>☀ YOU ESCAPED</h2>
    <p>The bolt slid, the silver key turned, and daybreak<br>spilled across the rug. The cat slept through all of it.</p>
    <div class="end-stats">
      <span><b>${mins}:${secs}</b>time</span>
      <span><b>${s.moves}</b>clicks</span>
      <span><b>${s.hintsUsed}</b>hints</span>
    </div>
    <p>Rank: <b style="color:#ffd98a">${rank}</b></p>
    <button class="wide" data-restart>Lock me in again</button>
  </div>`;
}

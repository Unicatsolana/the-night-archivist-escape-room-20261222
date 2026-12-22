// Bottom tray: what you have found, always visible, click to select / inspect.
import { ITEMS } from './puzzle-chain.js';

export function ownedItems(s) {
  const owned = [];
  if (s.hasBrassKey) owned.push('brassKey');
  if (s.hasCrank) owned.push('crank');
  if (s.hasNote) owned.push('note');
  if (s.hasSilverKey) owned.push('silverKey');
  return owned;
}

export function renderInventory(s) {
  const owned = ownedItems(s);
  const slots = owned.map(id => {
    const item = ITEMS[id];
    const sel = s.selected === id ? ' selected' : '';
    const pop = s.justPicked === id ? ' pop' : '';
    return `<div class="slot full${sel}${pop}" data-item="${id}" title="${item.use}">
      <span><span class="icon">${item.icon}</span>${item.name}</span></div>`;
  });
  while (slots.length < 4) slots.push('<div class="slot">empty<br>slot</div>');
  return `<span class="inv-label">INVENTORY</span>
    <div id="inventory">${slots.join('')}</div>
    <div id="message">${s.message}</div>`;
}

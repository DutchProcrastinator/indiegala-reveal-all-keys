// ==UserScript==
// @name         IndieGala: Reveal all keys in a bundle
// @namespace    local.indiegala.reveal
// @version      1.0.1
// @icon         https://www.google.com/s2/favicons?sz=64&domain=indiegala.com
// @description  Adds a "Reveal all" button to each bundle in your IndieGala library; reveals only that bundle's keys.
// @license      GPL-3.0-or-later
// @match        https://www.indiegala.com/library*
// @grant        none
// @run-at       document-idle
// @updateURL    https://raw.githubusercontent.com/DutchProcrastinator/indiegala-reveal-all-keys/main/indiegala-reveal-all-keys.user.js
// @downloadURL  https://raw.githubusercontent.com/DutchProcrastinator/indiegala-reveal-all-keys/main/indiegala-reveal-all-keys.user.js
// ==/UserScript==

(function () {
  'use strict';

  const DELAY_MS = 800;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // Unrevealed items: those still showing the "redeem" state.
  const pendingItems = (list) =>
    [...list.querySelectorAll('.profile-private-page-library-subitem')]
      .filter((el) => el.querySelector('.profile-private-page-library-key-redeem'));

  // getSerialKey() sets a global lock while a request runs; wait for it.
  async function waitIdle() {
    for (let i = 0; i < 100 && window.getSerialKeyGo === false; i++) await sleep(100);
  }

  async function revealAll(list, btn) {
    const items = pendingItems(list);
    if (!items.length) { btn.textContent = 'Nothing to reveal'; return; }
    if (!confirm(`Reveal ${items.length} key(s) in this bundle?\n\nThis is irreversible: revealed keys can no longer be gifted or traded.`)) return;

    btn.disabled = true;
    let done = 0;
    for (const item of items) {
      await waitIdle();
      const open = item.querySelector('a.fit-click.profile-private-page-library-get-serial-btn');
      if (open) open.click();
      await sleep(150);
      const proceed = item.querySelector(
        '.profile-private-page-library-serial-dialog .profile-private-page-library-get-serial-btn');
      if (proceed) proceed.click();
      done++;
      btn.textContent = `Revealing ${done}/${items.length}...`;
      await sleep(DELAY_MS);
    }
    await sleep(1000);
    btn.textContent = `Done (${done} revealed)`;
    btn.disabled = false;
  }

  function inject() {
    document.querySelectorAll('ul.profile-private-page-library-sublist').forEach((list) => {
      if (list.querySelector(':scope > .tm-reveal-all')) return;
      if (!list.querySelector('.profile-private-page-library-subitem')) return; // still loading
      const li = document.createElement('li');
      li.className = 'tm-reveal-all';
      li.style.cssText = 'list-style:none;padding:8px 0;';
      const btn = document.createElement('button');
      btn.textContent = 'Reveal all';
      btn.style.cssText =
        'background:#d6264d;color:#fff;border:0;border-radius:4px;padding:6px 16px;cursor:pointer;font-weight:bold;';
      btn.addEventListener('click', (e) => { e.preventDefault(); revealAll(list, btn); });
      li.appendChild(btn);
      list.prepend(li);
    });
  }

  // Bundle contents are lazy-loaded, so re-check whenever the DOM changes.
  new MutationObserver(inject).observe(document.body, { childList: true, subtree: true });
  inject();
})();
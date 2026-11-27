// Fictional sample roster, shown on first visit. Replace with your own group.
const DEFAULT_ROSTER = [
  'Avery Stone',
  'Blake Stone',
  'Casey Stone',
  'Drew Lane',
  'Emery Lane',
  '',
  'Finley Reed',
  'Gray Reed',
  'Harper Reed',
  'Indigo Reed',
  '',
  'Jules Park',
  'Kai Park'
].join('\n');

const CSS = `
  :root {
    --bg: #0b0f0d;
    --panel: #141c17;
    --panel-2: #101713;
    --line: rgba(233, 226, 203, 0.12);
    --ink: #f1ece1;
    --muted: #a3a89f;
    --brass: #d8b46a;
    --ok: #7ea888;
    --serif: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
    --sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, system-ui, sans-serif;
    --mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  }

  *, *::before, *::after { box-sizing: border-box; }

  html { -webkit-text-size-adjust: 100%; }

  body {
    margin: 0;
    min-height: 100vh;
    min-height: 100dvh;
    color: var(--ink);
    font: 400 16px/1.5 var(--sans);
    background:
      radial-gradient(1000px 620px at 10% -10%, rgba(216, 180, 106, 0.10), transparent 62%),
      radial-gradient(900px 560px at 102% 0%, rgba(192, 84, 63, 0.09), transparent 58%),
      radial-gradient(1200px 800px at 50% 118%, rgba(62, 112, 82, 0.12), transparent 62%),
      var(--bg);
    background-attachment: fixed;
    -webkit-font-smoothing: antialiased;
  }

  ::selection { background: rgba(216, 180, 106, 0.28); color: #fff; }

  .shell {
    width: min(880px, calc(100% - 40px));
    margin: 0 auto;
    padding: clamp(36px, 8vh, 76px) 0 72px;
  }

  .card-shell { width: min(620px, calc(100% - 40px)); }

  .masthead { max-width: 660px; }

  .eyebrow {
    display: flex;
    align-items: center;
    gap: 9px;
    margin: 0;
    font: 600 11px/1 var(--sans);
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .eyebrow .dot {
    flex: none;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--brass);
    box-shadow: 0 0 0 3px rgba(216, 180, 106, 0.16);
  }

  h1 {
    margin: 16px 0 0;
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(2.6rem, 7.2vw, 4.3rem);
    line-height: 1.02;
    letter-spacing: -0.025em;
    text-wrap: balance;
  }

  h1 em { font-style: italic; color: var(--brass); }

  .lede {
    margin: 22px 0 0;
    max-width: 52ch;
    color: var(--muted);
    font-size: 17px;
    line-height: 1.55;
    text-wrap: pretty;
  }

  .lede strong { color: var(--ink); font-weight: 600; white-space: nowrap; }

  .panel {
    margin-top: 40px;
    padding: 26px;
    border: 1px solid var(--line);
    border-radius: 20px;
    background: linear-gradient(165deg, rgba(25, 34, 29, 0.92), rgba(16, 22, 19, 0.95));
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.03);
  }

  .panel[hidden] { display: none; }

  .panel-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 16px;
  }

  .panel-head h2 {
    margin: 0;
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(1.4rem, 2.4vw, 1.65rem);
    letter-spacing: -0.01em;
  }

  .panel-head h2:focus { outline: none; }

  .meta {
    font: 500 11px/1.3 var(--sans);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
    white-space: nowrap;
  }

  .hint {
    margin: 12px 0 0;
    color: var(--muted);
    font-size: 13.5px;
    line-height: 1.55;
  }

  .micro {
    margin: 14px 0 0;
    color: rgba(163, 168, 159, 0.72);
    font-size: 12px;
    line-height: 1.55;
  }

  textarea {
    display: block;
    width: 100%;
    min-height: 240px;
    padding: 16px 18px;
    border: 1px solid var(--line);
    border-radius: 14px;
    background: #0c110e;
    color: var(--ink);
    font: 400 15px/1.8 var(--mono);
    letter-spacing: 0.01em;
    outline: none;
    resize: none;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
  }

  textarea:focus {
    border-color: rgba(216, 180, 106, 0.5);
    box-shadow: 0 0 0 4px rgba(216, 180, 106, 0.1);
  }

  .controls {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: 20px 32px;
    margin-top: 24px;
  }

  .field { display: flex; flex-direction: column; gap: 9px; }

  .field-label {
    font: 500 11px/1 var(--sans);
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .input-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 11px 15px;
    border: 1px solid var(--line);
    border-radius: 12px;
    background: #0d120f;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;
  }

  .input-wrap:focus-within {
    border-color: rgba(216, 180, 106, 0.55);
    box-shadow: 0 0 0 4px rgba(216, 180, 106, 0.12);
  }

  .input-wrap input {
    width: 96px;
    padding: 0;
    border: 0;
    background: none;
    color: var(--ink);
    font: 500 17px/1.2 var(--sans);
    font-variant-numeric: tabular-nums;
    outline: none;
  }

  .input-wrap input[aria-invalid="true"] { color: #f0b5a8; }

  .suffix {
    font: 500 11px/1 var(--sans);
    letter-spacing: 0.12em;
    color: var(--muted);
  }

  .toggle {
    display: flex;
    align-items: center;
    gap: 11px;
    padding-bottom: 8px;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
  }

  .toggle input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
  }

  .track {
    position: relative;
    flex: none;
    width: 42px;
    height: 25px;
    border: 1px solid var(--line);
    border-radius: 999px;
    background: #222b26;
    transition: background 0.2s ease, border-color 0.2s ease;
  }

  .thumb {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 19px;
    height: 19px;
    border-radius: 50%;
    background: #99a39b;
    transition: transform 0.2s ease, background 0.2s ease;
  }

  .toggle input:checked + .track {
    background: rgba(216, 180, 106, 0.24);
    border-color: rgba(216, 180, 106, 0.6);
  }

  .toggle input:checked + .track .thumb {
    transform: translateX(17px);
    background: var(--brass);
  }

  .toggle input:focus-visible + .track {
    box-shadow: 0 0 0 3px rgba(216, 180, 106, 0.32);
  }

  .toggle-text { font-size: 14px; line-height: 1.35; color: var(--ink); }

  .msg {
    display: none;
    margin-top: 18px;
    padding: 12px 15px;
    border-radius: 12px;
    font-size: 13.5px;
    line-height: 1.5;
  }

  .msg.on { display: block; }

  .msg.err {
    border: 1px solid rgba(192, 84, 63, 0.38);
    background: rgba(192, 84, 63, 0.12);
    color: #f2b8ab;
  }

  .msg.note {
    border: 1px solid rgba(216, 180, 106, 0.28);
    background: rgba(216, 180, 106, 0.1);
    color: #e8d09b;
  }

  .primary {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    width: 100%;
    margin-top: 24px;
    padding: 16px 22px;
    border: 0;
    border-radius: 14px;
    background: linear-gradient(180deg, #eed49a, #cea654);
    color: #1a140a;
    font: 600 16px/1 var(--sans);
    letter-spacing: 0.01em;
    cursor: pointer;
    box-shadow: 0 10px 30px rgba(216, 180, 106, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.35);
    transition: transform 0.15s ease, box-shadow 0.15s ease, filter 0.15s ease, opacity 0.15s ease;
  }

  .primary:hover:not(:disabled) {
    transform: translateY(-1px);
    filter: brightness(1.03);
    box-shadow: 0 14px 34px rgba(216, 180, 106, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.35);
  }

  .primary:active:not(:disabled) { transform: translateY(0); }

  .primary:focus-visible {
    outline: 2px solid var(--brass);
    outline-offset: 3px;
  }

  .primary:disabled { opacity: 0.62; cursor: progress; transform: none; }

  .primary-inline {
    width: auto;
    margin-top: 0;
    padding: 13px 20px;
    font-size: 14px;
  }

  .btn-arrow { font-size: 18px; line-height: 1; transform: translateY(-1px); }

  .ghost {
    padding: 11px 18px;
    border: 1px solid var(--line);
    border-radius: 11px;
    background: rgba(255, 255, 255, 0.02);
    color: var(--ink);
    font: 500 14px/1 var(--sans);
    cursor: pointer;
    transition: border-color 0.15s ease, background 0.15s ease;
  }

  .ghost:hover {
    border-color: rgba(216, 180, 106, 0.45);
    background: rgba(216, 180, 106, 0.06);
  }

  .ghost:focus-visible {
    outline: 2px solid var(--brass);
    outline-offset: 2px;
  }

  .mini {
    padding: 8px 12px;
    border-radius: 9px;
    font-size: 11.5px;
    letter-spacing: 0.02em;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-top: 20px;
  }

  .link-list {
    margin-top: 20px;
    border-top: 1px solid var(--line);
  }

  .link-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 3px 14px;
    align-items: center;
    padding: 13px 0;
    border-bottom: 1px solid var(--line);
  }

  .link-name {
    grid-column: 1;
    margin: 0;
    font: 500 15px/1.3 var(--sans);
    overflow-wrap: anywhere;
  }

  .link-url {
    grid-column: 1;
    margin: 0;
    font: 400 11.5px/1.55 var(--mono);
    color: var(--muted);
    overflow-wrap: anywhere;
  }

  .link-actions {
    grid-column: 2;
    grid-row: 1 / span 2;
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    justify-content: flex-end;
  }

  /* ---------- personal card ---------- */

  .card-panel {
    margin-top: 34px;
    padding: 34px 28px 30px;
    text-align: center;
    background:
      radial-gradient(420px 260px at 50% -10%, rgba(216, 180, 106, 0.12), transparent 70%),
      linear-gradient(165deg, rgba(28, 38, 32, 0.96), rgba(15, 21, 18, 0.97));
  }

  .card-title {
    margin: 0;
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(1.5rem, 4vw, 1.85rem);
    letter-spacing: -0.01em;
  }

  .seal {
    display: grid;
    place-items: center;
    width: 58px;
    height: 58px;
    margin: 2px auto 18px;
    border: 1px solid rgba(216, 180, 106, 0.45);
    border-radius: 50%;
    background: radial-gradient(circle at 50% 35%, rgba(216, 180, 106, 0.22), rgba(216, 180, 106, 0.04) 70%);
    color: var(--brass);
    font-size: 23px;
    line-height: 1;
    box-shadow: 0 0 0 6px rgba(216, 180, 106, 0.05);
  }

  .card-panel .primary { max-width: 320px; margin: 22px auto 0; }

  .card-panel .micro { max-width: 36ch; margin: 14px auto 0; }

  #opened .eyebrow { justify-content: center; margin-top: 4px; }

  .target {
    margin: 12px 0 0;
    font-family: var(--serif);
    font-size: clamp(2.2rem, 8vw, 3rem);
    line-height: 1.05;
    letter-spacing: -0.02em;
    background: linear-gradient(180deg, #f4dfa9, #cda552);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    overflow-wrap: anywhere;
  }

  .cap-note {
    margin: 26px 0 0;
    padding-top: 16px;
    border-top: 1px solid var(--line);
    font: 500 11px/1.5 var(--sans);
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--muted);
  }

  #opened[hidden] { display: none; }

  #opened.show { animation: reveal 0.5s cubic-bezier(0.2, 0.7, 0.3, 1) both; }

  @keyframes reveal {
    0% { opacity: 0; transform: translateY(10px); filter: blur(8px); }
    60% { filter: blur(0); }
    100% { opacity: 1; transform: none; }
  }

  .foot {
    margin-top: 42px;
    text-align: center;
    font-size: 12px;
    letter-spacing: 0.04em;
    color: rgba(163, 168, 159, 0.62);
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }

  @media (max-width: 620px) {
    .shell, .card-shell { width: calc(100% - 32px); padding-top: 32px; }
    .panel { padding: 20px; border-radius: 18px; }
    .panel-head { flex-wrap: wrap; row-gap: 6px; }
    .panel-head .meta { width: 100%; }
    .controls { gap: 18px; }
    .link-row { grid-template-columns: minmax(0, 1fr); }
    .link-actions { grid-column: 1; grid-row: auto; justify-content: flex-start; margin-top: 7px; }
    .actions .primary-inline { width: 100%; }
    .card-panel { padding: 28px 20px 26px; }
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important;
    }
  }
`;

const SETUP_SCRIPT = `
(function () {
  'use strict';

  var STORAGE_LINKS = 'secret-santa-links-v1';
  var STORAGE_SETUP = 'secret-santa-setup-v1';

  var roster = document.getElementById('roster');
  var cap = document.getElementById('cap');
  var avoid = document.getElementById('avoid');
  var count = document.getElementById('count');
  var setupMsg = document.getElementById('setupMsg');
  var drawBtn = document.getElementById('drawBtn');
  var setup = document.getElementById('setup');
  var results = document.getElementById('results');
  var resultsTitle = document.getElementById('resultsTitle');
  var resultMeta = document.getElementById('resultMeta');
  var resultNote = document.getElementById('resultNote');
  var linkList = document.getElementById('linkList');
  var copyAllLinks = document.getElementById('copyAllLinks');
  var copyAllMessages = document.getElementById('copyAllMessages');
  var startOver = document.getElementById('startOver');
  var savedNote = document.getElementById('savedNote');

  var current = null;

  function fmt(value) {
    return new Intl.NumberFormat('en-US').format(value);
  }

  function parseCap(value) {
    var digits = String(value).replace(/[^0-9]/g, '');
    var number = Number(digits);
    return Number.isFinite(number) && number > 0 ? number : 0;
  }

  function parseGroups(text) {
    var groups = [];
    var group = [];
    var lines = text.split(/\\r?\\n/);

    for (var i = 0; i < lines.length; i++) {
      var name = lines[i].trim().replace(/\\s+/g, ' ');
      if (!name) {
        if (group.length) { groups.push(group); group = []; }
        continue;
      }
      group.push(name);
    }

    if (group.length) groups.push(group);
    return groups;
  }

  function setMessage(element, text, kind) {
    element.textContent = text;
    element.className = 'msg on ' + kind;
  }

  function clearMessage(element) {
    element.textContent = '';
    element.className = 'msg';
  }

  function updateCount() {
    var groups = parseGroups(roster.value);
    var total = 0;
    for (var i = 0; i < groups.length; i++) total += groups[i].length;

    if (!total) {
      count.textContent = 'No names yet';
      return;
    }

    count.textContent = total + (total === 1 ? ' name · ' : ' names · ') +
      groups.length + (groups.length === 1 ? ' household' : ' households');
  }

  function fitRoster() {
    roster.style.height = 'auto';
    var height = Math.min(Math.max(roster.scrollHeight, 240), 560);
    roster.style.height = height + 'px';
    roster.style.overflowY = roster.scrollHeight > height ? 'auto' : 'hidden';
  }

  function saveSetup() {
    try {
      localStorage.setItem(STORAGE_SETUP, JSON.stringify({
        roster: roster.value,
        cap: parseCap(cap.value),
        avoid: avoid.checked
      }));
    } catch (error) { /* storage may be unavailable */ }
  }

  function messageFor(link, capValue) {
    return 'Hi ' + link.name + ', you are in the Secret Santa draw.\\n\\n' +
      'Open your private card here:\\n' + link.url + '\\n\\n' +
      'Gift cap: ' + fmt(capValue) + ' IQD. Keep it secret.';
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '0';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, area.value.length);

    var copied = false;
    try { copied = document.execCommand('copy'); } catch (error) { copied = false; }

    document.body.removeChild(area);
    return copied;
  }

  function copyText(text, button) {
    function finish(ok) {
      if (!button) return;
      if (!button.getAttribute('data-label')) {
        button.setAttribute('data-label', button.textContent);
      }
      button.textContent = ok ? 'Copied' : 'Copy failed';
      window.setTimeout(function () {
        button.textContent = button.getAttribute('data-label') || 'Copy';
      }, 1500);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(function () { finish(true); })
        .catch(function () { finish(legacyCopy(text)); });
    } else {
      finish(legacyCopy(text));
    }
  }

  function miniButton(label) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'ghost mini';
    button.textContent = label;
    return button;
  }

  function linkRow(link, capValue) {
    var row = document.createElement('div');
    row.className = 'link-row';

    var name = document.createElement('p');
    name.className = 'link-name';
    name.textContent = link.name;

    var url = document.createElement('p');
    url.className = 'link-url';
    url.textContent = link.url;

    var actions = document.createElement('div');
    actions.className = 'link-actions';

    var linkButton = miniButton('Copy link');
    linkButton.addEventListener('click', function () { copyText(link.url, linkButton); });

    var messageButton = miniButton('Copy message');
    messageButton.addEventListener('click', function () {
      copyText(messageFor(link, capValue), messageButton);
    });

    actions.appendChild(linkButton);
    actions.appendChild(messageButton);

    row.appendChild(name);
    row.appendChild(url);
    row.appendChild(actions);
    return row;
  }

  function renderResults(data, isSaved) {
    setup.hidden = true;
    results.hidden = false;
    resultMeta.textContent = data.links.length + ' people · ' + fmt(data.cap) + ' IQD cap';
    linkList.textContent = '';

    for (var i = 0; i < data.links.length; i++) {
      linkList.appendChild(linkRow(data.links[i], data.cap));
    }

    if (data.note) setMessage(resultNote, data.note, 'note');
    else clearMessage(resultNote);

    savedNote.hidden = false;

    if (!isSaved) {
      results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    resultsTitle.focus({ preventScroll: true });
  }

  function draw() {
    clearMessage(setupMsg);

    var groups = parseGroups(roster.value);
    var names = [];
    for (var g = 0; g < groups.length; g++) names = names.concat(groups[g]);

    if (names.length < 2) {
      setMessage(setupMsg, 'Add at least two names to run the draw.', 'err');
      roster.focus();
      return;
    }

    var seen = {};
    for (var i = 0; i < names.length; i++) {
      var key = names[i].toLowerCase();
      if (seen[key]) {
        setMessage(setupMsg, '“' + names[i] + '” appears twice. Give each person a unique name.', 'err');
        roster.focus();
        return;
      }
      seen[key] = true;
    }

    var capValue = parseCap(cap.value);
    if (!capValue) {
      setMessage(setupMsg, 'Set a gift cap above zero.', 'err');
      cap.focus();
      return;
    }

    saveSetup();
    drawBtn.disabled = true;
    drawBtn.textContent = 'Dealing…';

    fetch('/api/draw', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ groups: groups, cap: capValue, avoid: avoid.checked })
    }).then(function (response) {
      return response.json().then(function (data) {
        return { ok: response.ok, data: data };
      });
    }).then(function (result) {
      if (!result.ok) {
        throw new Error(result.data && result.data.error ? result.data.error : 'The draw failed. Try again.');
      }

      current = {
        links: result.data.links,
        note: result.data.note || '',
        cap: result.data.cap
      };

      try {
        localStorage.setItem(STORAGE_LINKS, JSON.stringify({
          links: current.links,
          note: current.note,
          cap: current.cap,
          savedAt: Date.now()
        }));
      } catch (error) { /* links still exist in this page */ }

      renderResults(current, false);
    }).catch(function (error) {
      setMessage(setupMsg, error.message || 'The draw failed. Try again.', 'err');
    }).finally(function () {
      drawBtn.disabled = false;
      drawBtn.textContent = 'Create private links';
    });
  }

  roster.addEventListener('input', function () {
    updateCount();
    fitRoster();
    clearMessage(setupMsg);
    saveSetup();
  });

  cap.addEventListener('input', function () {
    var digits = cap.value.replace(/[^0-9]/g, '').slice(0, 7);
    if (cap.value !== digits) cap.value = digits;
    saveSetup();
  });

  cap.addEventListener('blur', function () {
    cap.value = fmt(parseCap(cap.value) || 15000);
    saveSetup();
  });

  avoid.addEventListener('change', saveSetup);
  drawBtn.addEventListener('click', draw);

  copyAllLinks.addEventListener('click', function () {
    if (!current) return;
    var lines = [];
    for (var i = 0; i < current.links.length; i++) {
      lines.push(current.links[i].name + ': ' + current.links[i].url);
    }
    copyText(lines.join('\\n'), copyAllLinks);
  });

  copyAllMessages.addEventListener('click', function () {
    if (!current) return;
    var messages = [];
    for (var i = 0; i < current.links.length; i++) {
      messages.push(messageFor(current.links[i], current.cap));
    }
    copyText(messages.join('\\n\\n'), copyAllMessages);
  });

  startOver.addEventListener('click', function () {
    if (!window.confirm('Start a new draw? Links you already shared keep working until they expire.')) return;

    current = null;
    try { localStorage.removeItem(STORAGE_LINKS); } catch (error) { /* ignore */ }

    results.hidden = true;
    setup.hidden = false;
    clearMessage(setupMsg);
    clearMessage(resultNote);
    window.scrollTo(0, 0);
    roster.focus({ preventScroll: true });
  });

  try {
    var savedSetup = JSON.parse(localStorage.getItem(STORAGE_SETUP) || 'null');
    if (savedSetup) {
      if (typeof savedSetup.roster === 'string') roster.value = savedSetup.roster;
      if (savedSetup.cap) cap.value = fmt(savedSetup.cap);
      if (typeof savedSetup.avoid === 'boolean') avoid.checked = savedSetup.avoid;
    }
  } catch (error) { /* use defaults */ }

  cap.value = fmt(parseCap(cap.value) || 15000);
  updateCount();
  fitRoster();

  try {
    var saved = JSON.parse(localStorage.getItem(STORAGE_LINKS) || 'null');
    if (saved && Array.isArray(saved.links) && saved.links.length) {
      saved.cap = Number(saved.cap) || 15000;
      current = saved;
      renderResults(saved, true);
    }
  } catch (error) { /* no saved links */ }
})();
`;

const CARD_SCRIPT = `
(function () {
  'use strict';

  var card = document.getElementById('card');
  var token = card.getAttribute('data-token');
  var button = document.getElementById('revealBtn');
  var sealed = document.getElementById('sealed');
  var opened = document.getElementById('opened');
  var message = document.getElementById('cardMsg');

  function showError(text) {
    message.textContent = text;
    message.className = 'msg on err';
    button.disabled = false;
    button.textContent = 'Reveal my match';
  }

  button.addEventListener('click', function () {
    button.disabled = true;
    button.textContent = 'Opening…';
    message.textContent = '';
    message.className = 'msg';

    fetch('/api/card/' + encodeURIComponent(token), {
      headers: { accept: 'application/json' }
    }).then(function (response) {
      return response.json().then(function (data) {
        return { ok: response.ok, status: response.status, data: data };
      });
    }).then(function (result) {
      if (!result.ok) {
        if (result.status === 404) {
          throw new Error('This link has expired. Ask the organizer to send a new one.');
        }
        throw new Error('The card could not be opened. Try again.');
      }

      document.getElementById('target').textContent = result.data.receiver;
      document.getElementById('capNote').textContent =
        'Gift cap · ' + new Intl.NumberFormat('en-US').format(result.data.cap) + ' IQD';

      sealed.hidden = true;
      opened.hidden = false;
      opened.className = 'show';
    }).catch(function (error) {
      showError(error.message || 'The card could not be opened. Try again.');
    });
  });
})();
`;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatCap(cap) {
  return new Intl.NumberFormat('en-US').format(Number(cap) || 0);
}

const HEAD = (title) => `<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="theme-color" content="#0b0f0d" />
<meta name="color-scheme" content="dark" />
<meta name="robots" content="noindex, nofollow, noarchive" />
<title>${title}</title>`;

export function setupPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${HEAD('Secret Santa · Private links')}
<style>${CSS}</style>
</head>
<body>
<main class="shell">
  <header class="masthead">
    <p class="eyebrow"><span class="dot" aria-hidden="true"></span>Secret Santa · 2026</p>
    <h1>Draw once.<br /><em>Send private links.</em></h1>
    <p class="lede">Everyone gets their own link and sees only their own match. There is no organizer list and no page that shows who has whom.</p>
  </header>

  <section class="panel" id="setup">
    <div class="panel-head">
      <h2>The roster</h2>
      <span class="meta" id="count"></span>
    </div>

    <label class="sr-only" for="roster">Names, one per line</label>
    <textarea id="roster" rows="12" spellcheck="false" autocapitalize="words" autocomplete="off">${DEFAULT_ROSTER}</textarea>
    <p class="hint">These names are samples — replace them with your own group. One name per line, and a blank line starts a new household that the draw can keep apart.</p>

    <div class="controls">
      <label class="field" for="cap">
        <span class="field-label">Gift cap</span>
        <span class="input-wrap">
          <input id="cap" type="text" inputmode="numeric" autocomplete="off" value="15,000" aria-label="Gift cap in Iraqi dinar" />
          <span class="suffix">IQD</span>
        </span>
      </label>

      <label class="toggle">
        <input type="checkbox" id="avoid" checked />
        <span class="track" aria-hidden="true"><span class="thumb"></span></span>
        <span class="toggle-text">Keep households apart</span>
      </label>
    </div>

    <div class="msg" id="setupMsg" role="alert"></div>

    <button type="button" class="primary" id="drawBtn">
      <span>Create private links</span>
      <span class="btn-arrow" aria-hidden="true">→</span>
    </button>
  </section>

  <section class="panel" id="results" hidden>
    <div class="panel-head">
      <h2 id="resultsTitle" tabindex="-1">Links are ready.</h2>
      <span class="meta" id="resultMeta"></span>
    </div>
    <p class="hint">Send each person their own link, privately. Each link opens one card and shows one match.</p>

    <div class="msg" id="resultNote" role="status"></div>
    <div class="link-list" id="linkList"></div>

    <div class="actions">
      <button type="button" class="primary primary-inline" id="copyAllLinks">Copy all links</button>
      <button type="button" class="ghost" id="copyAllMessages">Copy all messages</button>
      <button type="button" class="ghost" id="startOver">Start over</button>
    </div>

    <p class="micro" id="savedNote">Links are saved only in this browser. Reloading brings them back.</p>
  </section>

  <footer class="foot">Each matched pair lives behind its own private link. No master list, no export of all pairs.</footer>
</main>
<script>${SETUP_SCRIPT}</script>
</body>
</html>`;
}

export function cardPage(giver, token, cap) {
  const safeGiver = escapeHtml(giver);
  const safeToken = escapeHtml(token);
  const capText = `${formatCap(cap)} IQD`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
${HEAD('Your Secret Santa card')}
<style>${CSS}</style>
</head>
<body>
<main class="shell card-shell">
  <header class="masthead">
    <p class="eyebrow"><span class="dot" aria-hidden="true"></span>Secret Santa · 2026</p>
    <h1>Hi ${safeGiver}.</h1>
    <p class="lede">Your match is sealed. Open it when no one is looking over your shoulder.</p>
  </header>

  <section class="panel card-panel" id="card" data-token="${safeToken}">
    <div id="sealed">
      <div class="seal" aria-hidden="true">✦</div>
      <h2 class="card-title">Your match is sealed.</h2>
      <p class="hint">One gift, one person. The cap is <strong>${capText}</strong>.</p>
      <button type="button" class="primary" id="revealBtn">Reveal my match</button>
      <p class="micro">This link is private. Anyone who has it can open this card, so keep it to yourself.</p>
    </div>

    <div id="opened" hidden>
      <p class="eyebrow">You’re buying for</p>
      <p class="target" id="target"></p>
      <p class="cap-note" id="capNote">Gift cap · ${capText}</p>
      <p class="hint">Screenshot it or memorize it, then close this page.</p>
    </div>

    <p class="msg" id="cardMsg" role="alert"></p>
  </section>

  <footer class="foot">No organizer list exists. This link only ever shows your own match.</footer>
</main>
<script>${CARD_SCRIPT}</script>
</body>
</html>`;
}

export function expiredPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
${HEAD('Secret Santa · Link expired')}
<style>${CSS}</style>
</head>
<body>
<main class="shell card-shell">
  <header class="masthead">
    <p class="eyebrow"><span class="dot" aria-hidden="true"></span>Secret Santa · 2026</p>
    <h1>This link<br /><em>is no longer active.</em></h1>
    <p class="lede">Every link expires after 90 days, or the organizer may have started a new draw. Ask them to send you a fresh link.</p>
  </header>
</main>
</body>
</html>`;
}

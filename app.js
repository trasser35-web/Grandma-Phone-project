/* Grandma's Phone — a large-text, high-contrast phone home screen.
 * Edit the FAMILY, MESSAGES, PHOTOS and EVENTS lists below to personalise it.
 * Everything runs in the browser; nothing is sent anywhere. */
(function () {
  'use strict';

  // ---------- Your family's details: edit these ----------
  // phone: put a real number like '+15125550123' and tapping "Yes, call" on a phone opens the real dialer. Leave '' for demo only.
  var GRANDMA_NAME = 'Grandma';
  var FAMILY = [
    { id: 'sarah',   name: 'Sarah',   rel: 'Daughter',      phone: '', color: '#0B3D91', tint: '#E6EEFA' },
    { id: 'michael', name: 'Michael', rel: 'Son',           phone: '', color: '#0A6B2E', tint: '#E3F2E8' },
    { id: 'emma',    name: 'Emma',    rel: 'Granddaughter', phone: '', color: '#5B2A86', tint: '#F1E8F8' },
    { id: 'ben',     name: 'Ben',     rel: 'Grandson',      phone: '', color: '#8A3B00', tint: '#FBEBDD' }
  ];
  var MESSAGES = [
    { id: 'scam', fromName: 'Unknown number', scam: true, time: 'Today, 5:47 PM',
      body: 'USPS: Your package is on hold because of an unpaid $1.99 fee. Pay now or it will be returned:',
      link: 'usps-redelivery-help.com/pay' },
    { id: 'm1', fromId: 'emma', time: 'Today, 4:12 PM', isNew: true,
      body: 'Hi Grandma! I got a part in the winter recital. It is on Saturday at 2 o’clock. I hope you can come! Love, Emma' },
    { id: 'm2', fromId: 'sarah', time: 'Today, 11:05 AM', isNew: true,
      body: 'Hi Mom. I will pick you up tomorrow at 10 for your appointment with Doctor Patel. Call me if you need anything.' },
    { id: 'm3', fromId: 'michael', time: 'Yesterday, 7:40 PM',
      body: 'The kids loved the cookies you sent. Talk soon, Mom!' }
  ];
  // image: optional path to a photo file you add next to index.html, e.g. 'photos/beach.jpg'
  var PHOTOS = [
    { id: 'p1', caption: 'Emma at the beach',     fromId: 'emma',    bg: '#1F5F8B', image: '' },
    { id: 'p2', caption: 'Ben’s birthday cake', fromId: 'michael', bg: '#8A3B00', image: '' },
    { id: 'p3', caption: 'Your roses',            fromId: 'sarah',   bg: '#7A1F3D', image: '' },
    { id: 'p4', caption: 'Family dinner',         fromId: 'sarah',   bg: '#2E5E2A', image: '' }
  ];
  // inDays: 0 = today, 1 = tomorrow, ...
  var EVENTS = [
    { inDays: 1, title: 'Doctor Patel', time: '10:30 AM · Sarah picks you up at 10' },
    { inDays: 3, title: 'Emma’s winter recital', time: '2:00 PM' },
    { inDays: 4, title: 'Family dinner at Sarah’s', time: '5:00 PM' }
  ];
  var QUICK_REPLIES = ['I love you!', 'Yes, that sounds good.', 'Thank you, dear.', 'Please call me.'];
  // --------------------------------------------------------

  var GREEN = '#0A6B2E', BLUE = '#0B3D91', PURPLE = '#5B2A86', ORANGE = '#8A3B00', RED = '#B3261E';

  var I = {
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    photo: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.8"/><path d="M21 15l-5-5L5 21"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    warn: '<path d="M12 9v4M12 17h.01M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
    speak: '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
    reply: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 9l6 6M15 9l-6 6"/>'
  };
  function icon(name, size, sw) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2.4) +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[name] + '</svg>';
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var byId = {}; FAMILY.forEach(function (p) { byId[p.id] = p; });
  function nameOf(m) { return m.fromName || byId[m.fromId].name; }
  function findMsg(id) { for (var i = 0; i < MESSAGES.length; i++) if (MESSAGES[i].id === id) return MESSAGES[i]; return MESSAGES[1]; }
  function findPhoto(id) { for (var i = 0; i < PHOTOS.length; i++) if (PHOTOS[i].id === id) return PHOTOS[i]; return PHOTOS[0]; }

  var S = { screen: 'home', read: {}, deleted: false, replies: {}, draft: '', speaker: false, speaking: false, listening: false,
    confirm: null, guard: null, toast: null, msgId: null, photoId: null, callId: null, sentTo: null };

  function set(patch) { for (var k in patch) S[k] = patch[k]; render(); }
  function go(screen, extra) { var p = { screen: screen, confirm: null, guard: null, toast: null }; for (var k in extra || {}) p[k] = extra[k]; stopSpeech(); p.speaking = false; set(p); var c = document.querySelector('.content'); if (c) c.scrollTop = 0; }
  function stopSpeech() { try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {} }

  // ---------- dates ----------
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function dayOffset(n) { var d = new Date(); d.setDate(d.getDate() + n); return d; }
  function longDate(d) { return DAYS[d.getDay()] + ', ' + MONTHS[d.getMonth()] + ' ' + d.getDate(); }
  function dayLabel(n) {
    var d = dayOffset(n), short = DAYS[d.getDay()].slice(0, 3) + ', ' + MONTHS[d.getMonth()].slice(0, 3) + ' ' + d.getDate();
    return n === 0 ? 'Today · ' + short : n === 1 ? 'Tomorrow · ' + short : DAYS[d.getDay()] + ' · ' + MONTHS[d.getMonth()].slice(0, 3) + ' ' + d.getDate();
  }
  function greeting() { var h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; }
  function clock() { var d = new Date(), h = d.getHours() % 12 || 12, m = d.getMinutes(); return h + ':' + (m < 10 ? '0' : '') + m; }

  // ---------- screens ----------
  var TITLES = { call: 'Call', calling: 'Call', messages: 'Messages', reply: 'Reply', photos: 'Photos', photo: 'Photo', sendPick: 'Share photo', sent: 'Photos', calendar: 'Calendar' };
  var COLORS = { call: GREEN, calling: GREEN, messages: BLUE, message: BLUE, reply: BLUE, photos: PURPLE, photo: PURPLE, sendPick: PURPLE, sent: PURPLE, calendar: ORANGE };
  var BACK_TO = { message: 'messages', reply: 'message', photo: 'photos', sendPick: 'photo' };

  function unreadCount() { return MESSAGES.filter(function (m) { return !m.scam && m.isNew && !S.read[m.id]; }).length; }

  function header() {
    if (S.screen === 'home') {
      return '<header class="top-home"><h1>' + greeting() + ', ' + esc(GRANDMA_NAME) + '</h1><p>' + longDate(new Date()) + '</p></header>';
    }
    if (S.screen === 'calling' || S.screen === 'sent') return '';
    var msg = findMsg(S.msgId);
    var title = S.screen === 'message' ? nameOf(msg) : S.screen === 'reply' ? 'Reply to ' + nameOf(msg) : TITLES[S.screen];
    var bg = S.screen === 'message' && msg.scam ? RED : COLORS[S.screen];
    return '<header class="top-bar" style="background:' + bg + '"><button class="back" data-action="back" aria-label="Go back">' + icon('back', 30, 3) +
      (BACK_TO[S.screen] ? 'Back' : 'Home') + '</button><h1>' + esc(title) + '</h1></header>';
  }

  function home() {
    var next = EVENTS.slice().sort(function (a, b) { return a.inDays - b.inDays; })[0];
    var u = unreadCount();
    var h = '';
    if (next) {
      var when = next.inDays === 0 ? 'Today' : next.inDays === 1 ? 'Tomorrow' : DAYS[dayOffset(next.inDays).getDay()];
      h += '<div class="next"><div class="k">NEXT ON YOUR CALENDAR</div><div class="t">' + esc(next.title) + '</div><div class="w">' + when + ' at ' + esc(next.time.split(' · ')[0]) + '</div></div>';
    }
    h += '<div class="tiles">' +
      '<button class="tile" style="background:' + GREEN + '" data-action="go" data-arg="call">' + icon('phone', 60, 2.2) + 'Call</button>' +
      '<button class="tile" style="background:' + BLUE + '" data-action="go" data-arg="messages">' + icon('chat', 60, 2.2) + 'Messages' +
        (u ? '<span class="badge">' + u + ' new</span>' : '') + '</button>' +
      '<button class="tile" style="background:' + PURPLE + '" data-action="go" data-arg="photos">' + icon('photo', 60, 2.2) + 'Photos</button>' +
      '<button class="tile" style="background:' + ORANGE + '" data-action="go" data-arg="calendar">' + icon('cal', 60, 2.2) + 'Calendar</button></div>' +
      '<button class="demo" data-action="popup">Demo: show a scam pop-up</button>';
    return h;
  }

  function avatar(p, color) { return '<span class="avatar" style="background:' + color + '">' + esc(p.name.charAt(0)) + '</span>'; }

  function callList() {
    return '<p class="hint">Tap a name to call.</p><div class="stack">' + FAMILY.map(function (p) {
      return '<button class="row" style="background:#E3F2E8;border-color:' + GREEN + '" data-action="askCall" data-arg="' + p.id + '">' + avatar(p, GREEN) +
        '<span class="grow"><span class="name">' + esc(p.name) + '</span><span class="rel">' + esc(p.rel) + '</span></span><span class="callbtn">' + icon('phone', 30) + '</span></button>';
    }).join('') + '</div>';
  }

  function calling() {
    var p = byId[S.callId] || FAMILY[0];
    return '<div class="calling">' + avatar(p, GREEN) + '<div style="font-size:26px">Calling…</div><div style="font-size:44px;font-weight:700;line-height:1.1">' + esc(p.name) + '</div>' +
      '<div style="font-size:24px">' + esc(p.rel) + '</div>' +
      '<button class="big outline" style="margin-top:14px;' + (S.speaker ? 'background:#000;color:#FFF' : '') + '" data-action="speaker" aria-pressed="' + S.speaker + '">' + (S.speaker ? 'Speaker is ON' : 'Turn on speaker') + '</button>' +
      '<button class="big" style="background:' + RED + ';min-height:104px;font-size:34px" data-action="endCall">' + icon('x', 40, 2.6) + 'End call</button></div>';
  }

  function toast() { return S.toast ? '<div class="toast" role="status">' + icon('check', 30, 3) + esc(S.toast) + '</div>' : ''; }

  function messages() {
    var list = MESSAGES.filter(function (m) { return !(m.scam && S.deleted); });
    return toast() + '<div class="stack">' + list.map(function (m) {
      var isNew = !m.scam && m.isNew && !S.read[m.id];
      var preview = m.scam ? 'Asks you to pay a fee. Do not tap the link.' : (m.body.length > 60 ? m.body.slice(0, 58) + '…' : m.body);
      return '<button class="msg" style="background:' + (m.scam ? '#FDECEA' : '#EAF1FC') + ';border:' + (m.scam ? '4px solid ' + RED : '3px solid ' + BLUE) + '" data-action="openMsg" data-arg="' + m.id + '">' +
        (m.scam ? '<span class="scamtag">' + icon('warn', 22, 2.6) + 'POSSIBLE SCAM</span>' : '') +
        '<span style="display:flex;align-items:center;gap:10px;width:100%"><span class="from">' + esc(nameOf(m)) + '</span>' + (isNew ? '<span class="new">NEW</span>' : '') + '</span>' +
        '<span class="time">' + esc(m.time) + '</span><span class="prev">' + esc(preview) + '</span></button>';
    }).join('') + '</div>';
  }

  function message() {
    var m = findMsg(S.msgId), h = toast();
    if (m.scam) h += '<div class="warn" role="alert"><div class="h">' + icon('warn', 36) + 'Be careful</div><p>This looks like a scam. It is from a number you don’t know and asks you to pay. Do not tap the link.</p></div>';
    h += '<div style="font-size:22px">' + esc(m.time) + '</div><div class="body">' + esc(m.body) +
      (m.scam ? '<button class="badlink" data-action="scamLink">' + esc(m.link) + '</button>' : '') + '</div>';
    var mine = S.replies[m.id] || [];
    if (mine.length) h += '<div class="mine">' + mine.map(function (t) { return '<div style="display:flex;flex-direction:column;align-items:flex-end;max-width:85%"><div class="k">You wrote:</div><div class="bubble" style="max-width:100%">' + esc(t) + '</div></div>'; }).join('') + '</div>';
    h += '<div class="stack"><button class="big" style="background:' + BLUE + '" data-action="readAloud">' + icon('speak', 34) + (S.speaking ? 'Stop reading' : 'Read it out loud') + '</button>';
    if (m.scam) h += '<button class="big" style="background:' + RED + '" data-action="deleteScam">Delete and block</button>';
    else h += '<button class="big" style="background:#000" data-action="go" data-arg="reply">' + icon('reply', 34) + 'Message back</button>' +
      '<button class="big" style="background:' + GREEN + '" data-action="askCall" data-arg="' + m.fromId + '">Call ' + esc(nameOf(m)) + '</button>';
    return h + '</div>';
  }

  function reply() {
    return '<p class="label">Tap one to send it:</p><div class="stack">' + QUICK_REPLIES.map(function (t, i) {
      return '<button class="quick" data-action="quick" data-arg="' + i + '">' + esc(t) + '</button>';
    }).join('') + '</div>' +
      '<p class="label" style="margin-top:24px">Or say your own:</p>' +
      '<button class="big" style="min-height:88px;background:' + (S.listening ? RED : PURPLE) + '" data-action="dictate" aria-pressed="' + S.listening + '">' + icon('mic', 36) + (S.listening ? 'Listening… speak now' : 'Tap and speak') + '</button>' +
      '<label class="lbl" for="reply-box">Your message</label><textarea id="reply-box" rows="3" placeholder="Tap here to type">' + esc(S.draft) + '</textarea>' +
      '<button id="send-draft" class="big" style="margin-top:14px;min-height:88px;font-size:30px;background:' + BLUE + (S.draft.trim() ? '' : ';display:none') + '" data-action="askReply">Send</button>';
  }

  function picBox(p, cls, iconSize) {
    return p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.caption) + '" class="' + cls + '" style="width:100%;object-fit:cover;display:block' + (cls === 'bigpic' ? '' : ';height:130px') + '">'
      : '<span class="' + cls + '" style="background:' + p.bg + '" role="img" aria-label="' + esc(p.caption) + '">' + icon('photo', iconSize, 1.8) + '</span>';
  }
  function photos() {
    return '<p class="hint">Tap a photo to see it big.</p><div class="photos">' + PHOTOS.map(function (p) {
      return '<button class="photo" data-action="openPhoto" data-arg="' + p.id + '">' + picBox(p, 'pic', 56) + '<span class="cap">' + esc(p.caption) + '</span></button>';
    }).join('') + '</div>';
  }
  function photo() {
    var p = findPhoto(S.photoId);
    return picBox(p, 'bigpic', 110) + '<div class="pictitle">' + esc(p.caption) + '</div><div class="picfrom">From ' + esc(byId[p.fromId].name) + '</div>' +
      '<button class="big" style="min-height:88px;font-size:30px;background:' + PURPLE + '" data-action="go" data-arg="sendPick">' + icon('send', 34) + 'Share this photo</button>';
  }
  function sendPick() {
    return '<p class="hint" style="font-size:26px">Who should get this photo?</p><div class="stack">' + FAMILY.map(function (p) {
      return '<button class="row" style="min-height:96px;background:' + p.tint + ';border-color:' + p.color + '" data-action="askSend" data-arg="' + p.id + '">' + avatar(p, p.color) + '<span class="name">' + esc(p.name) + '</span></button>';
    }).join('') + '</div>';
  }
  function sent() {
    var p = findPhoto(S.photoId), who = byId[S.sentTo];
    return '<div class="done"><span class="ok">' + icon('check', 80, 3) + '</span><div style="font-size:40px;font-weight:700">Sent!</div>' +
      '<div style="font-size:28px;line-height:1.35">Your photo “' + esc(p.caption) + '” went to ' + esc(who ? who.name : '') + '.</div>' +
      '<button class="big" style="margin-top:12px;min-height:88px;font-size:30px;background:#000" data-action="go" data-arg="home">Back to Home</button></div>';
  }
  function calendar() {
    var days = {}; EVENTS.forEach(function (e) { (days[e.inDays] = days[e.inDays] || []).push(e); });
    if (!days[0]) days[0] = [{ title: 'Nothing else today', time: 'Enjoy your day' }];
    var keys = Object.keys(days).map(Number).sort(function (a, b) { return a - b; });
    return '<div class="stack">' + keys.map(function (k) {
      return '<div class="day"><div class="dh">' + dayLabel(k) + '</div>' + days[k].map(function (e) {
        return '<div class="ev"><span class="et">' + esc(e.title) + '</span><span class="ew">' + esc(e.time) + '</span></div>';
      }).join('') + '</div>';
    }).join('') + '</div>';
  }

  function confirmSheet() {
    var c = S.confirm; if (!c) return '';
    var p = byId[c.id];
    var title = c.kind === 'call' ? 'Call ' + p.name + '?' : c.kind === 'reply' ? 'Send this to ' + p.name + '?' : 'Send this photo to ' + p.name + '?';
    var bg = c.kind === 'send' ? PURPLE : c.kind === 'reply' ? BLUE : GREEN;
    return '<div class="overlay sheet-wrap"><div class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><h2>' + esc(title) + '</h2>' +
      (c.kind === 'reply' ? '<div class="bubble" style="align-self:flex-end;max-width:90%">' + esc(S.draft) + '</div>' : '') +
      '<button class="big" style="min-height:96px;font-size:32px;background:' + bg + '" data-action="yes">' + (c.kind === 'call' ? 'Yes, call ' + esc(p.name) : 'Yes, send it') + '</button>' +
      '<button class="big outline" style="min-height:88px;font-size:30px" data-action="no">No, go back</button></div></div>';
  }
  function guardAlert() {
    var g = S.guard; if (!g || S.confirm) return '';
    var popup = g === 'popup';
    var title = popup ? 'We blocked a fake pop-up' : 'Stop! This link is not safe';
    return '<div class="overlay alert-wrap"><div class="alert" role="alertdialog" aria-modal="true" aria-label="' + title + '"><div class="ah">' + icon('shield', 64, 2.2) + '<h2>' + title + '</h2></div><div class="ab">' +
      (popup ? '<div style="font-size:22px;font-weight:700">The pop-up said:</div><div class="said">VIRUS FOUND! Your iPhone is locked. Call Apple Support now at 1-800-555-0199</div>' : '') +
      '<p>' + (popup ? 'Apple never shows pop-ups asking you to call them. Do not call that number. Your phone is fine.'
        : 'We did not open it. Real delivery companies do not text you to pay a fee. Never type your card number or password from a text.') + '</p>' +
      '<button class="big" style="min-height:88px;background:' + BLUE + '" data-action="safe">' + (popup ? 'Close it safely' : 'Go back to safety') + '</button></div></div></div>';
  }

  var VIEWS = { home: home, call: callList, calling: calling, messages: messages, message: message, reply: reply, photos: photos, photo: photo, sendPick: sendPick, sent: sent, calendar: calendar };

  var app = document.getElementById('app');
  function render() {
    var scroll = (document.querySelector('.content') || {}).scrollTop || 0;
    app.innerHTML = header() + '<main class="content">' + VIEWS[S.screen]() + '</main>' + confirmSheet() + guardAlert();
    var c = document.querySelector('.content'); if (c) c.scrollTop = scroll;
    var box = document.getElementById('reply-box');
    if (box) box.addEventListener('input', function () {
      S.draft = box.value;
      var b = document.getElementById('send-draft'); if (b) b.style.display = S.draft.trim() ? '' : 'none';
    });
    var dlg = app.querySelector('[role=dialog] [data-action], [role=alertdialog] [data-action]'); if (dlg) dlg.focus();
    document.getElementById('sb-time').textContent = clock();
  }

  // ---------- actions ----------
  function readAloud() {
    if (S.speaking) { stopSpeech(); set({ speaking: false }); return; }
    var m = findMsg(S.msgId);
    try {
      var u = new SpeechSynthesisUtterance((m.scam ? 'Warning. This message may be a scam. Do not tap the link. ' : 'Message from ' + nameOf(m) + '. ') + m.body);
      u.rate = 0.85; u.onend = function () { set({ speaking: false }); };
      window.speechSynthesis.speak(u); set({ speaking: true });
    } catch (e) {}
  }
  function dictate() {
    if (S.listening) return;
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      try {
        var r = new SR(); r.lang = 'en-US'; r.interimResults = false;
        r.onresult = function (e) { S.draft = (S.draft ? S.draft + ' ' : '') + e.results[0][0].transcript; };
        r.onend = r.onerror = function () { set({ listening: false }); };
        r.start(); set({ listening: true }); return;
      } catch (e) {}
    }
    set({ listening: true });   // demo fallback when the browser has no speech recognition
    setTimeout(function () { set({ listening: false, draft: 'That sounds wonderful. I will be there! Love, ' + GRANDMA_NAME }); }, 2200);
  }

  var ACTIONS = {
    go: function (a) { go(a, a === 'reply' ? { draft: '', listening: false } : null); },
    back: function () { go(BACK_TO[S.screen] || 'home'); },
    homeBar: function () { if (S.screen !== 'calling') go('home'); },
    askCall: function (id) { stopSpeech(); set({ speaking: false, confirm: { kind: 'call', id: id } }); },
    askSend: function (id) { set({ confirm: { kind: 'send', id: id } }); },
    askReply: function () { if (S.draft.trim()) set({ confirm: { kind: 'reply', id: findMsg(S.msgId).fromId } }); },
    quick: function (i) { S.draft = QUICK_REPLIES[+i]; set({ confirm: { kind: 'reply', id: findMsg(S.msgId).fromId } }); },
    no: function () { set({ confirm: null }); },
    yes: function () {
      var c = S.confirm; if (!c) return;
      if (c.kind === 'call') {
        var p = byId[c.id];
        go('calling', { callId: c.id });
        if (p.phone && /iPhone|Android/i.test(navigator.userAgent)) window.location.href = 'tel:' + p.phone;
      } else if (c.kind === 'reply') {
        var m = findMsg(S.msgId), r = Object.assign({}, S.replies);
        r[m.id] = (r[m.id] || []).concat([S.draft]);
        go('message', { replies: r, draft: '', toast: 'Sent to ' + byId[c.id].name + '.' });
      } else go('sent', { sentTo: c.id });
    },
    speaker: function () { set({ speaker: !S.speaker }); },
    endCall: function () { go('home', { speaker: false }); },
    openMsg: function (id) { var r = Object.assign({}, S.read); r[id] = true; go('message', { msgId: id, read: r }); },
    readAloud: readAloud,
    dictate: dictate,
    scamLink: function () { stopSpeech(); set({ speaking: false, guard: 'link' }); },
    deleteScam: function () { go('messages', { deleted: true, toast: 'Deleted. That number is blocked.' }); },
    popup: function () { set({ guard: 'popup' }); },
    safe: function () { set({ guard: null }); },
    openPhoto: function (id) { go('photo', { photoId: id }); }
  };

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]'); if (!el) return;
    var fn = ACTIONS[el.getAttribute('data-action')]; if (fn) { e.preventDefault(); fn(el.getAttribute('data-arg')); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && (S.confirm || S.guard)) set({ confirm: null, guard: null }); });
  setInterval(function () { var t = document.getElementById('sb-time'); if (t) t.textContent = clock(); }, 30000);

  render();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
})();

/* Hillwood High Tea: shared bits used by the team page, host remote and big screen. */
(function () {
  "use strict";
  var SB = "https://vefqxeygospyzaccgygh.supabase.co/rest/v1/rpc/";
  var KEY = "sb_publishable_Vkn488zKaA-ZC6dnrqTJvQ_TbLNUPn9";
  var SITE = "https://liamaree31.github.io/hightea/";

  // ---- Edit the day's running order here. Times are 24 hour, local time. ----
  var SCHEDULE = [
    { t: "12:00", title: "Doors open", sub: "Punch, tea bar and nibbles", icon: "cup-hot" },
    { t: "12:30", title: "High tea is served", sub: "Sandwiches, scones and sweets", icon: "cake" },
    { t: "14:00", title: "The Hunt", sub: "Six stations, four teams, one winner", icon: "flag-checkered" },
    { t: "15:00", title: "Hot food", sub: "Cob loaf, pies, quiches and wraps", icon: "chef-hat-heart" },
    { t: "16:30", title: "Prizes", sub: "Hunt winners, fanciest dressed, berry count", icon: "gift" },
    { t: "17:30", title: "Pizza", sub: "Because scones are not dinner", icon: "pizza" },
    { t: "18:00", title: "Jackbox", sub: "Games on the big screen", icon: "gamepad" },
    { t: "19:30", title: "Last call", sub: "Bus home and pack down", icon: "bus" }
  ];

  var COLOURS = {
    strawberry: { label: "Strawberry", bg: "#ffc2d1", deep: "#b3204f" },
    peach: { label: "Peach", bg: "#ffd3b4", deep: "#a8501a" },
    lemon: { label: "Lemon", bg: "#fff1a8", deep: "#7a6200" },
    mint: { label: "Mint", bg: "#bdeed3", deep: "#17694a" },
    blueberry: { label: "Blueberry", bg: "#bcd0ff", deep: "#2b4aa8" },
    lilac: { label: "Lilac", bg: "#dfcbff", deep: "#5b3aa0" }
  };

  var PUTBACK = "Leave it exactly how you found it, or you hand the next team a free win.";
  var STATIONS = [
    { id: 1, name: "Lava Crossing", icon: "fire", kind: "text", ask: "The decoded word",
      rules: ["The floor is lava. Your whole team has to get from the start to the end.",
        "You can only stand in a chalk circle that has a hacky sack in it. There are five circles between checkpoints and only two hacky sacks, so you will have to keep passing them forward.",
        "Touch the floor and the whole team goes back to the last checkpoint cone.",
        "Each checkpoint cone hides a Morse code card. Read all five in order and decode them with the key at the end."],
      reset: ["Every Morse card back under its own cone, in the same order.", "Hacky sacks back at the start line."] },
    { id: 2, name: "Balloon Dash", icon: "target", kind: "text", ask: "The unscrambled word",
      rules: ["Pick your best shot. They get the blaster and stand on the line.",
        "Everyone else grabs a balloon from your team's bunch. Each balloon has a letter on it. Keep your letter hidden, protect your balloon, and run.",
        "When you are hit, you are out. Show your team the letter on your balloon.",
        "No head shots. When every runner has been hit, unscramble the six letters."],
      reset: ["Blaster and all the darts back on the line.", "Take your balloons away with you so the next team cannot read them.", "Do not touch another team's balloons."] },
    { id: 3, name: "Blindfold Bowling", icon: "bowling", kind: "text", ask: "The word under the pins",
      rules: ["One bowler at a time, wearing the blindfold. The rest of the team steers by shouting.",
        "One throw of the hacky sack each, then swap. Everyone takes a turn.",
        "The cans are your pins. You can only flip one over and read it once it has been knocked down.",
        "Six cans, six letters. Unscramble them."],
      reset: ["All six cans standing back up, letters facing the floor.", "Hacky sack and blindfold back at the bowling line."] },
    { id: 4, name: "Ping Pong Count", icon: "tennis", kind: "count",
      rules: ["36 ping pong balls are hidden in this area. Each one has a number and a shape.",
        "Balls stay exactly where you find them. Do not move or pocket them.",
        "Find all 36 and count how many of each shape. Keep your tally in the notes app on a spare phone, one person per shape works well.",
        "One missed ball and your count is wrong."],
      reset: ["Every ball still sitting exactly where it was hidden."] },
    { id: 5, name: "The Hillwood Garden", icon: "flower", kind: "months",
      rules: ["Three people joined the permanent team at Hillwood this year. Do you remember when?",
        "Every member of the permanent team has a flower somewhere in the room. Three of them are hiding something on the back.",
        "Look, flip, and leave the flowers where they are.",
        "Enter the three months they started, earliest first."],
      reset: ["Every flower flipped back to face out.", "Nothing pulled off the wall."] },
    { id: 6, name: "The Year That Was", icon: "calendar", kind: "text", ask: "The four letter word",
      rules: ["Four things went properly wrong at Hillwood this year. Each one has a 'Remember when' note waiting for you here.",
        "Work out which month each one happened. The back of the note will help.",
        "Find the calendar. Every month has a letter, but only four of them are yours.",
        "Put your four letters in the order the disasters happened."],
      reset: ["Notes back where they were, 'Remember when' side facing up.", "Calendar pages untouched and in place."] }
  ];
  var OFFSETS = [0, 3, 1, 4];
  var ROUNDS = 6;

  // The walkthrough. Shown on phones after joining, and on the big screen when the host runs the briefing.
  var BRIEF = [
    { icon: "flag-checkered", title: "Welcome to the Hunt", body: "Four teams. Six stations. One phone per team. Your phone is your guide for the whole game, so keep it charged and keep it with you." },
    { icon: "map-point", title: "Go where your phone says", body: "Each round your phone names a station. Every team is sent somewhere different, so you never share a station and you never have to queue." },
    { icon: "stopwatch", title: "Fifteen minutes each", body: "Every station is a challenge that hides an answer. Crack it, type the answer into your phone, and you win a letter and some points." },
    { icon: "star-shine", title: "Fast is good. Guessing is not.", body: "The quicker you solve it, the more points you bank. A wrong answer locks your phone for 20 seconds and costs you 5 points, so think before you tap." },
    { icon: "bell-bing", title: "When the bell goes", body: "You get five minutes to put the station back exactly how you found it, top up your drink and walk to the next one. Need a minute? Tap the hand on your phone and Lia will decide." },
    { icon: "crown", title: "The final word", body: "After six stations your letters unscramble into one word. First team to lock it in takes the biggest bonus. Most points at the end wins." }
  ];

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function icon(name, cls) { var s = (window.ICONS || {})[name] || ""; return '<span class="ico ' + (cls || "") + '">' + s + "</span>"; }
  function fmt(ms) { ms = Math.max(0, ms); var s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  function ordinal(n) { return ["", "1st", "2nd", "3rd", "4th"][n] || n + "th"; }

  var skew = 0; // server clock minus this device's clock
  function rpc(fn, args) {
    var sent = Date.now();
    return fetch(SB + fn, { method: "POST", headers: { apikey: KEY, "Content-Type": "application/json" }, body: JSON.stringify(args || {}) })
      .then(function (r) { if (!r.ok) throw new Error("net " + r.status); return r.json(); })
      .then(function (j) { if (j && typeof j.now === "number") { var got = Date.now(); skew = j.now - (sent + got) / 2; } return j; });
  }
  function now() { return Date.now() + skew; }

  // Works out where the clock is. Mirrors hunt.phase() in the database.
  function phase(g) {
    if (!g || !g.t0) return { kind: "lobby", r: 0, within: 0, left: 0 };
    var e = Math.max(0, (g.paused_at || now()) - g.t0), seg = g.round_ms + g.break_ms, total = ROUNDS * g.round_ms + (ROUNDS - 1) * g.break_ms;
    if (g.status === "done") return { kind: "done", r: ROUNDS, within: 0, left: 0 };
    if (e >= total) return { kind: "final", r: ROUNDS, within: e - total, left: 0 };
    var r = Math.floor(e / seg), w = e - r * seg;
    if (w < g.round_ms) return { kind: "round", r: r, within: w, left: g.round_ms - w };
    return { kind: "break", r: r, within: w - g.round_ms, left: g.break_ms - (w - g.round_ms) };
  }
  function stationFor(slot, r) { return STATIONS[(OFFSETS[slot - 1] + r) % STATIONS.length]; }
  function ranked(teams) {
    return teams.slice().sort(function (a, b) { return b.points - a.points || (a.final_at || 9e15) - (b.final_at || 9e15) || a.slot - b.slot; });
  }
  function chip(t, extra) {
    var c = COLOURS[t.colour] || COLOURS.strawberry;
    return '<span class="chip" style="--c:' + c.bg + ";--d:" + c.deep + '"><b>' + t.slot + "</b>" + esc(t.name) + (extra || "") + "</span>";
  }
  function leaderboard(teams, opts) {
    opts = opts || {};
    if (!teams.length) return '<p class="soft">No teams have locked in yet.</p>';
    return '<ol class="board">' + ranked(teams).map(function (t, i) {
      var c = COLOURS[t.colour] || COLOURS.strawberry;
      return '<li style="--c:' + c.bg + ";--d:" + c.deep + '"' + (opts.me === t.slot ? ' class="me"' : "") + '><span class="pos">' + (i + 1) + '</span><span class="nm">' + esc(t.name) +
        '<small>Team ' + t.slot + " · " + t.solved.length + " of 6 cracked" + (t.final_at ? " · final word in" : "") + '</small></span><span class="pts">' + t.points + "</span></li>";
    }).join("") + "</ol>";
  }
  // Which running-order item is on now, and what is next.
  function nowNext(d) {
    d = d || new Date(); var mins = d.getHours() * 60 + d.getMinutes(), cur = -1;
    SCHEDULE.forEach(function (s, i) { var p = s.t.split(":"); if (mins >= (+p[0]) * 60 + (+p[1])) cur = i; });
    return { cur: cur, now: SCHEDULE[cur] || null, next: SCHEDULE[cur + 1] || null };
  }
  function clock12(t) { var p = t.split(":"), h = +p[0]; return ((h + 11) % 12 + 1) + ":" + p[1] + (h < 12 ? "am" : "pm"); }

  window.HUNT = { SITE: SITE, SCHEDULE: SCHEDULE, COLOURS: COLOURS, STATIONS: STATIONS, OFFSETS: OFFSETS, ROUNDS: ROUNDS, BRIEF: BRIEF, PUTBACK: PUTBACK,
    esc: esc, icon: icon, fmt: fmt, ordinal: ordinal, rpc: rpc, now: now, phase: phase, stationFor: stationFor, ranked: ranked, chip: chip,
    leaderboard: leaderboard, nowNext: nowNext, clock12: clock12 };
})();

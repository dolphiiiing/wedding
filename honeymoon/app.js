/* 하와이 신혼여행 · 진아 ♥ 하식 전용
   - 상태 하나(state)를 두 폰이 같이 본다: Firestore 문서 honeymoon/{공유키}
   - 공유키는 링크의 #k=... 에만 있다. 키가 없으면 이 폰에만 저장한다. */

const PEOPLE = { jina: "진아", hasik: "하식" };
const OTHER = { jina: "hasik", hasik: "jina" };
const TRIP_DATES = { D1: "2027-01-11", D2: "2027-01-12", D3: "2027-01-13", D4: "2027-01-14", D5: "2027-01-15", D6: "2027-01-16", D7: "2027-01-17", D8: "2027-01-18" };
const DEFAULT_DONE = new Set(PRE_LIST.filter(i => i.text.includes("완료 ✅")).map(i => i.id));
const ALL_PRE = [...PRE_LIST, ...PRE_EXTRA];

const firebaseConfig = {
  apiKey: "AIzaSyAepYNbY-CxJqOm8zURG4G1_w06nh8Ih-Q",
  authDomain: "wedding-c0e07.firebaseapp.com",
  projectId: "wedding-c0e07",
  storageBucket: "wedding-c0e07.firebasestorage.app",
};

/* ---------- 일정: 원래 일정 + 빈 자리 ---------- */
const PLAN = DAYS.map(d => {
  const stops = d.stops.map(s => ({ ...s }));
  (EMPTY_SLOTS[d.key] || []).slice().reverse().forEach(e => stops.splice(e.at, 0, { ...e.stop }));
  stops.forEach((s, i) => { s.key = `${d.key}_${i}`; s.soft = !FIXED_KINDS.includes(s.c); });
  return { ...d, stops, extra: DAY_EXTRA[d.key] || { gear: [], cash: [] } };
});
const SOFT_STOPS = PLAN.flatMap(d => d.stops.filter(s => s.soft));
const PICK_GRAD = { food: "g-coral", cafe: "g-lemon", shop: "g-pink" };
const PICK_BY_ID = Object.fromEntries(PICKS.map(p => [p.id, p]));
const DAY_LABEL = Object.fromEntries(PLAN.map(d => [d.key, d.short]));

/* ---------- 상태 ---------- */
const EMPTY_STATE = () => ({ checks: {}, owners: {}, likes: { jina: {}, hasik: {} }, slots: {}, visited: {}, spend: {} });
let state = Object.assign(EMPTY_STATE(), JSON.parse(localStorage.getItem("hm_state") || "{}"));
let me = localStorage.getItem("hm_me");
let sync = { mode: "local", api: null, ref: null };
const ui = { tab: "today", day: 0, sub: "pick", chk: "pre", cat: "all", preview: null };

function shareKey() {
  const m = location.hash.match(/k=([A-Za-z0-9_-]{20,})/);
  if (m) { localStorage.setItem("hm_key", m[1]); return m[1]; }
  return localStorage.getItem("hm_key");
}

function getPath(obj, path) { return path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), obj); }
function setPath(obj, path, val) {
  const ks = path.split("."); let o = obj;
  ks.slice(0, -1).forEach(k => { if (typeof o[k] !== "object" || o[k] === null) o[k] = {}; o = o[k]; });
  if (val === undefined) delete o[ks.at(-1)]; else o[ks.at(-1)] = val;
}

// path 예: "checks.pre_esta". val === undefined 이면 지움
function put(path, val) {
  setPath(state, path, val);
  localStorage.setItem("hm_state", JSON.stringify(state));
  render();
  if (sync.mode === "live") {
    const { updateDoc, deleteField } = sync.api;
    updateDoc(sync.ref, { [path]: val === undefined ? deleteField() : val }).catch(err => {
      console.error(err); setSync("error");
    });
  }
}

async function connect() {
  const key = shareKey();
  if (!key) return setSync("local");
  setSync("connecting");
  try {
    const [appM, fsM] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js"),
    ]);
    const app = appM.initializeApp(firebaseConfig);
    const db = fsM.getFirestore(app);
    sync.api = fsM;
    sync.ref = fsM.doc(db, "honeymoon", key);
    const snap = await fsM.getDoc(sync.ref);
    if (!snap.exists()) await fsM.setDoc(sync.ref, state); // 처음 연결한 폰의 내용으로 시작
    fsM.onSnapshot(sync.ref, s => {
      if (!s.exists()) return;
      state = Object.assign(EMPTY_STATE(), s.data());
      state.likes = Object.assign({ jina: {}, hasik: {} }, state.likes);
      localStorage.setItem("hm_state", JSON.stringify(state));
      setSync("live");
      render();
    }, err => { console.error(err); setSync("error"); });
  } catch (err) { console.error(err); setSync("error"); }
}

function setSync(mode) { sync.mode = mode; renderHeader(); }

/* ---------- 계산 ---------- */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const isChecked = id => { const v = state.checks[id]; return v ? true : (v === undefined && DEFAULT_DONE.has(id)); };
const myLike = (who, id) => (state.likes[who] || {})[id];
const ourPicks = () => PICKS.filter(p => myLike("jina", p.id) === 1 && myLike("hasik", p.id) === 1);
const halfPicks = () => PICKS.filter(p => (myLike("jina", p.id) === 1) !== (myLike("hasik", p.id) === 1) && (myLike("jina", p.id) === 1 || myLike("hasik", p.id) === 1));
const placedIds = () => new Set(Object.values(state.slots));

function hstToday() { return new Intl.DateTimeFormat("en-CA", { timeZone: "Pacific/Honolulu" }).format(new Date()); }
function tripDayIndex() {
  if (ui.preview !== null) return ui.preview;
  const t = hstToday();
  return PLAN.findIndex(d => TRIP_DATES[d.key] === t);
}
function dDay() { return Math.ceil((new Date("2027-01-11T00:00:00+09:00") - new Date()) / 86400000); }
function fmtWhen(ms) { const d = new Date(ms); return `${d.getMonth() + 1}/${d.getDate()}`; }

function stopView(s) {
  const pid = state.slots[s.key];
  const p = pid && PICK_BY_ID[pid];
  if (p) return { name: p.name, note: p.desc, url: p.url, picked: true, was: s.name || "비어 있던 자리", c: p.cat };
  return { name: s.name || "비어 있음", note: s.note, url: s.url, tip: s.tip, picked: false, empty: !!s.empty, c: s.c };
}

/* ---------- 그리기 ---------- */
const $ = sel => document.querySelector(sel);

function renderHeader() {
  const label = { local: "이 폰에만 저장", connecting: "연결 중…", live: "둘이 같이 보는 중", error: "공유 연결 안 됨" }[sync.mode];
  $("#sync").className = "sync sync-" + sync.mode;
  $("#sync").textContent = label;
  $("#me-btn").textContent = me ? PEOPLE[me] : "누구?";
}

function render() {
  renderHeader();
  document.querySelectorAll(".bnav").forEach(b => b.classList.toggle("active", b.dataset.tab === ui.tab));
  const v = $("#view");
  if (!me) { v.innerHTML = whoView(); return; }
  v.innerHTML = ui.tab === "today" ? todayView() : ui.tab === "plan" ? planView() : moreView();
}

function whoView() {
  return `<section class="who">
    <div class="hero g g-sunset">
    <p class="eyebrow">하와이 신혼여행 · 1.11–1.19</p>
    <h1>누구예요?</h1>
    <p class="muted">한 번만 고르면 이 폰은 계속 기억해요.</p>
    </div>
    <div class="who-row">
      <button class="btn btn-primary btn-big" data-act="who" data-who="jina">진아</button>
      <button class="btn btn-secondary btn-big" data-act="who" data-who="hasik">하식</button>
    </div>
  </section>`;
}

/* 오늘 */
function todayView() {
  const idx = tripDayIndex();
  if (idx >= 0) return tripTodayView(PLAN[idx], idx);
  const t = hstToday();
  if (t > TRIP_DATES.D8) return afterView();
  return preTripView();
}

function preTripView() {
  const dd = dDay();
  const pre = ALL_PRE;
  const done = pre.filter(i => isChecked(i.id)).length;
  const mine = pre.filter(i => !isChecked(i.id) && state.owners[i.id] === me);
  const nobody = pre.filter(i => !isChecked(i.id) && !state.owners[i.id]);
  const partner = pre.filter(i => !isChecked(i.id) && state.owners[i.id] === OTHER[me]);
  const placed = SOFT_STOPS.filter(s => state.slots[s.key]).length;
  const voted = who => Object.keys(state.likes[who] || {}).length;
  return `<section>
    <div class="hero g g-sunset">
      <p class="eyebrow">하와이 신혼여행까지</p>
      <div class="dday">${dd > 0 ? "D-" + dd : dd === 0 ? "D-DAY" : "D+" + -dd}</div>
      <p class="muted">1/11(월) 22:20 인천 출발 · KE051</p>
    </div>

    <div class="stats">
      <button class="stat g g-coral" data-act="go" data-tab="more" data-sub="check">
        <span class="stat-num">${done}<small>/${pre.length}</small></span><span class="stat-label">출발 전 할 일</span>
        <span class="bar"><i style="width:${Math.round(done / pre.length * 100)}%"></i></span>
      </button>
      <button class="stat g g-salmon" data-act="go" data-tab="plan">
        <span class="stat-num">${placed}<small>/${SOFT_STOPS.length}</small></span><span class="stat-label">우리 픽으로 채운 자리</span>
        <span class="bar"><i style="width:${Math.round(placed / SOFT_STOPS.length * 100)}%"></i></span>
      </button>
      <button class="stat g g-pink" data-act="go" data-tab="more" data-sub="pick">
        <span class="stat-num">${ourPicks().length}</span><span class="stat-label">💕 우리 픽 · 진아 ${voted("jina")} · 하식 ${voted("hasik")} / ${PICKS.length}</span>
      </button>
    </div>

    ${todoBlock(`${PEOPLE[me]} 할 일`, mine, "아직 맡은 일이 없어요. 아래에서 하나 가져가요.")}
    ${todoBlock("아직 아무도 안 맡은 일", nobody, "모든 일에 담당자가 있어요 👏", true)}
    ${partner.length ? todoBlock(`${PEOPLE[OTHER[me]]} 할 일`, partner, "") : ""}

    <button class="btn btn-tertiary btn-wide" data-act="preview">여행 중 화면 미리 보기 →</button>
  </section>`;
}

function todoBlock(title, items, emptyMsg, offer) {
  return `<div class="block">
    <h3>${esc(title)} <span class="count">${items.length}</span></h3>
    ${items.length ? items.map(i => checkRow(i, offer)).join("") : `<p class="muted small">${esc(emptyMsg)}</p>`}
  </div>`;
}

function tripTodayView(day, idx) {
  const x = day.extra;
  const next = day.stops.find(s => !state.visited[s.key]);
  const cashToday = x.cash.reduce((a, c) => a + c.usd, 0) * 2;
  const unplaced = ourPicks().filter(p => !placedIds().has(p.id));
  const tipsToday = TIPS.filter(t => t.day === day.key);
  return `<section>
    ${ui.preview !== null ? `<div class="notice">미리 보기 중 · ${esc(day.short)} <button class="link" data-act="preview-off">닫기</button></div>` : ""}
    <p class="eyebrow">${esc(day.short)} · ${esc(day.date)}</p>
    <h2>${esc(day.title.replace(/^DAY [0-9–]+ · /, ""))}</h2>
    ${x.wake ? `<p class="muted">⏰ ${esc(x.wake)}</p>` : ""}

    ${next ? nextCard(next) : `<div class="card"><p>오늘 일정 끝! 푹 쉬어요 🌙</p></div>`}

    <div class="block">
      <h3>오늘 챙길 것</h3>
      <div class="chips">${x.gear.map(g => `<span class="chip">${esc(g)}</span>`).join("")}</div>
    </div>
    ${cashToday ? `<div class="block"><h3>오늘 현금 팁</h3><p>${x.cash.map(c => `${esc(c.what)} $${c.usd} × 2명`).join(" · ")} = <b>$${cashToday}</b></p></div>` : ""}
    ${x.reserve ? `<div class="block"><h3>예약</h3><p>${isChecked(day.key === "D2" ? "pre_cheesecake" : "pre_tropics") ? "✓ 예약함 · " : "⚠️ 아직 예약 안 함 · "}${esc(x.reserve)}</p></div>` : ""}
    ${tipsToday.length ? `<div class="block"><h3>오늘 꿀팁 <span class="count">${tipsToday.length}</span></h3>${tipsToday.map(tipRow).join("")}</div>` : ""}

    <div class="block">
      <h3>오늘 전체 <span class="count">${day.stops.filter(s => state.visited[s.key]).length}/${day.stops.length}</span></h3>
      ${day.stops.map(s => stopRow(s, true)).join("")}
    </div>

    ${unplaced.length ? `<div class="block"><h3>아직 안 넣은 💕 우리 픽</h3>${unplaced.map(pickRow).join("")}</div>` : ""}
  </section>`;
}

function nextCard(s) {
  const v = stopView(s);
  return `<div class="card card-next g g-blue">
    <p class="eyebrow">다음 · ${esc(s.time)}</p>
    <h3 class="next-name">${KIND_EMOJI[v.c] || ""} ${esc(v.name)}</h3>
    <p class="muted">${esc(v.note)}</p>
    ${v.tip ? `<p class="next-tip">💡 ${esc(v.tip)}</p>` : ""}
    <div class="row">
      ${v.url ? `<a class="btn btn-secondary" href="${esc(v.url)}" target="_blank" rel="noopener">구글맵 ↗</a>` : ""}
      <button class="btn btn-primary" data-act="visit" data-key="${s.key}">다녀왔어요 ✓</button>
    </div>
  </div>`;
}

function afterView() {
  const visited = Object.keys(state.visited).length;
  return `<section><div class="hero g g-pink"><p class="eyebrow">신혼여행 완료</p><div class="dday">🎉</div>
    <p class="muted">다녀온 곳 ${visited}곳 · 하식이 ♥ 진아</p></div></section>`;
}

/* 일정 */
function planView() {
  const day = PLAN[ui.day];
  return `<div class="daybar">${PLAN.map((d, i) => `<button class="dchip ${i === ui.day ? "active" : ""}" data-act="day" data-i="${i}">
      <span>${esc(d.short)}</span><small>${esc(d.date.split("(")[0])}</small></button>`).join("")}</div>
    <section>
      <div class="day-head"><h2>${esc(day.title)}</h2><span class="tag">${esc(day.tag)}</span></div>
      ${day.stops.map(s => stopRow(s, false)).join("")}
    </section>`;
}

function stopRow(s, compact) {
  const v = stopView(s);
  const done = !!state.visited[s.key];
  return `<div class="stop ${done ? "done" : ""} ${v.empty ? "stop-empty" : ""}">
    <button class="tick ${done ? "on" : ""}" data-act="visit" data-key="${s.key}" aria-label="다녀왔어요">${done ? "✓" : ""}</button>
    <div class="stop-body">
      <div class="stop-top">
        <span class="stop-name">${KIND_EMOJI[v.c] || ""} ${esc(v.name)}</span>
        <span class="stop-time">${esc(s.time)}</span>
      </div>
      <div class="stop-meta">
        <span class="badge ${s.soft ? "badge-soft" : "badge-fixed"}">${s.soft ? (v.picked ? "💕 우리 픽" : v.empty ? "🍽️ 비어 있음" : "🍽️ 추천") : "🔒 고정"}</span>
        <span class="muted small">${esc(s.cat.replace(/^🔒 /, ""))}</span>
      </div>
      ${!compact && v.note ? `<p class="stop-note">${esc(v.note)}</p>` : ""}
      ${v.tip ? `<p class="stop-tip">💡 ${esc(v.tip)}</p>` : ""}
      ${v.picked ? `<p class="muted small">원래 추천: ${esc(v.was)}</p>` : ""}
      ${!compact ? `<div class="row">
        ${v.url ? `<a class="btn btn-tertiary btn-sm" href="${esc(v.url)}" target="_blank" rel="noopener">구글맵 ↗</a>` : ""}
        ${s.soft ? `<button class="btn btn-secondary btn-sm" data-act="slot" data-key="${s.key}">${v.empty ? "채우기" : "바꾸기"}</button>` : ""}
      </div>` : ""}
    </div>
  </div>`;
}

function slotSheet(key) {
  const s = SOFT_STOPS.find(x => x.key === key);
  // 쇼핑 자리엔 쇼핑만, 끼니·카페 자리엔 맛집·카페만
  const sameCat = p => (s.c === "shop" ? p.cat === "shop" : p.cat !== "shop");
  const ours = ourPicks().filter(sameCat);
  const half = halfPicks().filter(sameCat);
  const rest = PICKS.filter(p => !ours.includes(p) && !half.includes(p) && sameCat(p));
  const item = p => {
    const who = myLike("jina", p.id) === 1 && myLike("hasik", p.id) === 1 ? "💕" : myLike("jina", p.id) === 1 ? "진아 ❤️" : myLike("hasik", p.id) === 1 ? "하식 ❤️" : "";
    return `<button class="sheet-item ${state.slots[key] === p.id ? "on" : ""}" data-act="assign" data-key="${key}" data-id="${p.id}">
      <span>${CAT_EMOJI[p.cat]} <b>${esc(p.name)}</b> <span class="muted small">${esc(p.area)}</span></span>
      <span class="muted small">${esc(who)} ${esc(p.desc)}</span></button>`;
  };
  openSheet(`<h3>${esc(s.time)} · ${esc(s.cat)}</h3>
    ${s.name ? `<button class="sheet-item ${!state.slots[key] ? "on" : ""}" data-act="assign" data-key="${key}" data-id=""><span>원래 추천 그대로: <b>${esc(s.name)}</b></span></button>` : ""}
    ${ours.length ? `<p class="eyebrow">💕 우리 픽</p>${ours.map(item).join("")}` : `<p class="muted small">이 자리에 맞는 💕 우리 픽이 아직 없어요. 고르기에서 먼저 넘겨 봐요.</p>`}
    ${half.length ? `<p class="eyebrow">한 명만 찜</p>${half.map(item).join("")}` : ""}
    ${rest.length ? `<p class="eyebrow">${CAT_NAME[s.c] || "다른"} 후보</p>${rest.map(item).join("")}` : ""}`);
}

/* 고르기 · 챙기기 · 돈 · 꿀팁 */
function moreView() {
  const seg = [["pick", "고르기"], ["check", "챙기기"], ["money", "돈"], ["tips", "꿀팁"]];
  return `<div class="seg">${seg.map(([k, n]) => `<button class="${ui.sub === k ? "active" : ""}" data-act="sub" data-sub="${k}">${n}</button>`).join("")}</div>
    <section>${ui.sub === "pick" ? pickView() : ui.sub === "check" ? checkView() : ui.sub === "money" ? moneyView() : tipsView()}</section>`;
}

function tipRow(t) {
  return `<div class="tip-row">
    <div class="tip-top"><b>${esc(t.title)}</b>${t.day ? `<span class="badge badge-soft">${esc(DAY_LABEL[t.day] || t.day)}</span>` : ""}</div>
    <p class="tip-text">${esc(t.text)}</p>
    ${t.url ? `<a class="link small" href="${esc(t.url)}" target="_blank" rel="noopener">구글맵 ↗</a>` : ""}
  </div>`;
}

function tipsView() {
  const groups = [...new Set(TIPS.map(t => t.group))];
  return `<div class="block">
      <h3>🌺 오아후 꿀팁 <span class="count">${TIPS.length}</span></h3>
      <p class="muted small">실제 다녀온 일정표·후기에서 모은 꿀팁이에요. 일정 카드의 💡 표시로도 볼 수 있어요.</p>
    </div>
    ${groups.map(g => `<div class="block">
      <h3>${esc(g)}</h3>
      ${TIPS.filter(t => t.group === g).map(tipRow).join("")}
    </div>`).join("")}
    <p class="muted small center">출처 · 공개 일정표 「하와이 일정표 공유」 + 동봉 엑셀</p>`;
}

function pickView() {
  const pool = PICKS.filter(p => ui.cat === "all" || p.cat === ui.cat);
  const next = pool.find(p => myLike(me, p.id) === undefined);
  const left = pool.filter(p => myLike(me, p.id) === undefined).length;
  const cats = [["all", "전체"], ["food", "🍴 맛집"], ["cafe", "☕ 카페"], ["shop", "🛍️ 쇼핑"]];
  const ours = ourPicks();
  const half = halfPicks();
  return `<div class="chips">${cats.map(([k, n]) => `<button class="chip ${ui.cat === k ? "chip-on" : ""}" data-act="cat" data-cat="${k}">${n}</button>`).join("")}</div>
    ${next ? `<div class="card card-pick g ${PICK_GRAD[next.cat]}">
        <div class="pick-emoji">${CAT_EMOJI[next.cat]}</div>
        <p class="eyebrow">📍 ${esc(next.area)} · ${esc(CAT_NAME[next.cat])} · 남은 ${left}곳</p>
        <h2>${esc(next.name)}</h2>
        <p class="muted">${esc(next.desc)}</p>
        <a class="link" href="${esc(next.url)}" target="_blank" rel="noopener">구글맵에서 보기 ↗</a>
        <div class="row row-pick">
          <button class="btn btn-secondary btn-big" data-act="like" data-id="${next.id}" data-v="-1">패스</button>
          <button class="btn btn-primary btn-big" data-act="like" data-id="${next.id}" data-v="1">❤️ 찜</button>
        </div>
        <p class="muted small center">${PEOPLE[OTHER[me]]}가 뭘 골랐는지는 둘 다 고르면 보여요</p>
      </div>`
      : `<div class="card"><p>${PEOPLE[me]}는 ${ui.cat === "all" ? "전부" : "이 종류를"} 다 골랐어요 👏</p></div>`}

    <div class="block"><h3>💕 우리 픽 <span class="count">${ours.length}</span></h3>
      ${ours.length ? ours.map(pickRow).join("") : `<p class="muted small">둘 다 찜한 곳이 여기에 모여요.</p>`}</div>
    ${half.length ? `<div class="block"><h3>한 명만 찜 <span class="count">${half.length}</span></h3>
      <p class="muted small">이야기해 보고 마음이 바뀌면 다시 눌러요.</p>${half.map(pickRow).join("")}</div>` : ""}
  </div>`;
}

function pickRow(p) {
  const placedAt = Object.entries(state.slots).find(([, id]) => id === p.id);
  const where = placedAt ? PLAN.find(d => placedAt[0].startsWith(d.key + "_")) : null;
  const mineV = myLike(me, p.id);
  const otherV = myLike(OTHER[me], p.id);
  const bothVoted = mineV !== undefined && otherV !== undefined;
  return `<div class="pick-row">
    <span class="pick-mini">${CAT_EMOJI[p.cat]}</span>
    <div class="grow">
      <b>${esc(p.name)}</b> <span class="muted small">${esc(p.area)}</span>
      <div class="muted small">${esc(p.desc)}</div>
      <div class="small">${where ? `📅 ${esc(where.short)}에 넣음` : ""} ${bothVoted ? `· 진아 ${myLike("jina", p.id) === 1 ? "❤️" : "✕"} 하식 ${myLike("hasik", p.id) === 1 ? "❤️" : "✕"}` : ""}</div>
    </div>
    <button class="btn btn-tertiary btn-sm" data-act="like" data-id="${p.id}" data-v="${mineV === 1 ? -1 : 1}">${mineV === 1 ? "찜 취소" : "나도 찜"}</button>
  </div>`;
}

function checkView() {
  const subs = [["pre", "출발 전 할 일", ALL_PRE], ["bag", "가방", BAG_LIST], ["shop", "쇼핑", SHOP_LIST]];
  const [, , list] = subs.find(s => s[0] === ui.chk);
  const done = list.filter(i => isChecked(i.id)).length;
  let lastG = "";
  const rows = list.map(i => {
    const head = i.group !== lastG ? `<p class="eyebrow group">${esc(i.group)}</p>` : "";
    lastG = i.group;
    return head + checkRow(i, ui.chk === "pre");
  }).join("");
  return `<div class="chips">${subs.map(([k, n, l]) => `<button class="chip ${ui.chk === k ? "chip-on" : ""}" data-act="chk" data-chk="${k}">${n} ${l.filter(i => isChecked(i.id)).length}/${l.length}</button>`).join("")}</div>
    <div class="bar bar-lg"><i style="width:${Math.round(done / list.length * 100)}%"></i></div>
    ${ui.chk === "pre" ? `<p class="muted small">담당자 칸을 누르면 아무도 → 진아 → 하식 순으로 바뀌어요.</p>` : ""}
    ${rows}`;
}

function checkRow(i, withOwner) {
  const on = isChecked(i.id);
  const v = state.checks[i.id];
  const by = v && v.by ? `${PEOPLE[v.by] || ""} ${fmtWhen(v.at)}` : on ? "원래 완료" : "";
  const owner = state.owners[i.id];
  const text = i.text.replace(/\s*\(완료 ✅\)/, "");
  return `<div class="check ${on ? "on" : ""}">
    <button class="box ${on ? "on" : ""}" data-act="check" data-id="${i.id}" aria-label="체크">${on ? "✓" : ""}</button>
    <div class="grow" data-act="check" data-id="${i.id}"><span class="check-text">${esc(text)}</span>${by ? `<span class="muted small"> · ${esc(by)}</span>` : ""}</div>
    ${withOwner ? `<button class="owner ${owner ? "owner-" + owner : ""}" data-act="owner" data-id="${i.id}">${owner ? PEOPLE[owner] : "담당?"}</button>` : ""}
  </div>`;
}

function moneyView() {
  const perPerson = CASH_PER_PERSON.reduce((a, c) => a + c.usd, 0);
  const spends = Object.entries(state.spend).map(([id, s]) => ({ id, ...s })).sort((a, b) => b.at - a.at);
  const total = spends.reduce((a, s) => a + (Number(s.usd) || 0), 0);
  return `<div class="block">
      <h3>현금 팁 (환전할 때 먼저 챙기기)</h3>
      ${CASH_PER_PERSON.map(c => `<div class="line"><span>${esc(c.what)}</span><span>$${c.usd} × 2</span></div>`).join("")}
      <div class="line line-total"><span>합계</span><span>$${perPerson * 2}</span></div>
      <p class="muted small">항공·숙소·투어 6개는 모두 결제 완료예요.</p>
    </div>
    <div class="block">
      <h3>여행 중 쓴 돈 <span class="count">$${total.toFixed(2).replace(/\.00$/, "")}</span></h3>
      <form class="spend-form" data-act="spend">
        <input name="usd" inputmode="decimal" placeholder="$" aria-label="금액(달러)" required>
        <input name="memo" placeholder="어디에 썼어요?" aria-label="메모" maxlength="40">
        <button class="btn btn-primary" type="submit">기록</button>
      </form>
      ${spends.map(s => `<div class="line"><span>${esc(s.memo || "메모 없음")} <span class="muted small">${esc(PEOPLE[s.by] || "")} ${fmtWhen(s.at)}</span></span>
        <span>$${esc(s.usd)} <button class="link small" data-act="unspend" data-id="${s.id}">지우기</button></span></div>`).join("") || `<p class="muted small">아직 기록이 없어요.</p>`}
    </div>`;
}

/* ---------- 시트 ---------- */
function openSheet(html) { $("#sheet-body").innerHTML = html; $("#sheet").classList.add("open"); }
function closeSheet() { $("#sheet").classList.remove("open"); }

function shareSheet() {
  const key = localStorage.getItem("hm_key");
  const link = key ? `${location.origin}${location.pathname}#k=${key}` : "";
  openSheet(`<h3>${me ? PEOPLE[me] : ""} 설정</h3>
    <div class="row"><button class="btn btn-secondary" data-act="who" data-who="jina">나는 진아</button><button class="btn btn-secondary" data-act="who" data-who="hasik">나는 하식</button></div>
    <p class="eyebrow">둘이 같이 보기</p>
    ${key ? `<p class="muted small">이 링크를 ${me ? PEOPLE[OTHER[me]] : "상대"}에게 보내 주세요. 이 링크를 가진 사람만 같은 목록을 봐요.</p>
      <input class="share-link" readonly value="${esc(link)}">
      <button class="btn btn-primary btn-wide" data-act="copy">링크 복사</button>`
    : `<p class="muted small">지금은 이 폰에만 저장돼요. 공유를 시작하면 비밀 링크가 만들어지고, 그 링크로 연 폰끼리 같은 목록을 봐요.</p>
      <button class="btn btn-primary btn-wide" data-act="start-share">공유 시작</button>`}`);
}

/* ---------- 동작 ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("[data-act]");
  if (!t || t.tagName === "FORM") return;
  const a = t.dataset.act;
  if (a === "who") { me = t.dataset.who; localStorage.setItem("hm_me", me); closeSheet(); render(); }
  else if (a === "go") { ui.tab = t.dataset.tab; if (t.dataset.sub) ui.sub = t.dataset.sub; render(); scrollTo(0, 0); }
  else if (a === "tab") { ui.tab = t.dataset.tab; render(); scrollTo(0, 0); }
  else if (a === "sub") { ui.sub = t.dataset.sub; render(); }
  else if (a === "chk") { ui.chk = t.dataset.chk; render(); }
  else if (a === "cat") { ui.cat = t.dataset.cat; render(); }
  else if (a === "day") { ui.day = Number(t.dataset.i); render(); }
  else if (a === "preview") {
    openSheet(`<h3>어느 날을 미리 볼까요?</h3>${PLAN.map((d, i) => `<button class="sheet-item" data-act="preview-day" data-i="${i}"><span><b>${esc(d.short)}</b> ${esc(d.date)}</span><span class="muted small">${esc(d.title)}</span></button>`).join("")}`);
  }
  else if (a === "preview-day") { ui.preview = Number(t.dataset.i); closeSheet(); render(); scrollTo(0, 0); }
  else if (a === "preview-off") { ui.preview = null; render(); }
  else if (a === "check") {
    const id = t.dataset.id;
    put(`checks.${id}`, isChecked(id) ? (DEFAULT_DONE.has(id) ? false : undefined) : { by: me, at: Date.now() });
  }
  else if (a === "owner") {
    const id = t.dataset.id, cur = state.owners[id];
    put(`owners.${id}`, !cur ? "jina" : cur === "jina" ? "hasik" : undefined);
  }
  else if (a === "like") {
    const id = t.dataset.id, v = Number(t.dataset.v);
    put(`likes.${me}.${id}`, v);
    if (v === 1 && myLike(OTHER[me], id) === 1) toast(`💕 ${PICK_BY_ID[id].name} · 우리 픽!`);
  }
  else if (a === "visit") { const k = t.dataset.key; put(`visited.${k}`, state.visited[k] ? undefined : true); }
  else if (a === "slot") slotSheet(t.dataset.key);
  else if (a === "assign") { put(`slots.${t.dataset.key}`, t.dataset.id || undefined); closeSheet(); }
  else if (a === "unspend") put(`spend.${t.dataset.id}`, undefined);
  else if (a === "settings") shareSheet();
  else if (a === "close") closeSheet();
  else if (a === "start-share") {
    const key = "hm" + Array.from(crypto.getRandomValues(new Uint8Array(18)), b => b.toString(36).padStart(2, "0")).join("").slice(0, 26);
    localStorage.setItem("hm_key", key);
    history.replaceState(null, "", "#k=" + key);
    connect(); shareSheet();
  }
  else if (a === "copy") { navigator.clipboard.writeText($(".share-link").value).then(() => toast("링크를 복사했어요")); }
});

document.addEventListener("submit", e => {
  if (e.target.dataset.act !== "spend") return;
  e.preventDefault();
  const f = new FormData(e.target);
  const usd = String(f.get("usd")).replace(/[^0-9.]/g, "");
  if (!usd) return;
  const id = "s" + Date.now().toString(36);
  put(`spend.${id}`, { usd, memo: String(f.get("memo") || "").slice(0, 40), by: me, at: Date.now() });
});

function toast(msg) {
  const el = $("#toast"); el.textContent = msg; el.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 2200);
}

render();
connect();

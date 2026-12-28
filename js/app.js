document.documentElement.classList.add("js");

const FRAME_WIDTH = 834;
const FRAME_HEIGHT = 1194;
const SLIDER_START = 50;
const MIX_START = 0;
const CLOTH_ORBIT = "400deg 76deg 3.1m";
const ROCK_ORBIT = "400deg 76deg 3.1m";
const CUP_ORBIT = "400deg 76deg 2.8m";
const CLOTH_MIN_RADIUS = 2.52;
const ROCK_MIN_RADIUS = 2.8;
const CUP_MIN_RADIUS = 2.5;
const SIGHT_ORBIT = "400deg 90deg 3.05m";
const SIGHT_MIN_RADIUS = 2.5;
const SIGHT_COLOR_ORBIT = "410deg 90deg 3.3m";
const SIGHT_COLOR_TARGET = "-0.09m 1.55m 0.02m";
const SIGHT_COLOR_MIN_RADIUS = 2.4;
const TASTE_ORBIT = "400deg 76deg 3.1m";
const TASTE_MIN_RADIUS = 2.5;
const LOOP_REPEAT = 2201;
const CLOTH_LAST_FRAME = 48;
const CLOTH_FPS = 24;
const CHAPTER_MODELS = ["asset/glb/01.glb?v=2", "asset/glb/02_2-lite.glb", "asset/glb/03-lite.glb", "asset/glb/04-lite.glb", "asset/glb/05_5.glb"];
const ROCK_LIVELY = "asset/glb/02_1-lite.glb";
const CUP_LIGHT = "asset/glb/03_2-lite.glb";
const SIGHT_CHAPTER = 3;
const TASTE_CHAPTER = 4;
const SMELL_CHAPTER = 5;
const DEBUG_SKIP = "qwer";
const DEBUG_JUMP = "smell";
const HOME_CUT_RATE = 2;
const HOME_TAP_RATE = 2;
const HOME_DRAG_RANGE = 580;
const HOME_DRAG_FINISH = 0.96;
const HOME_SCRUB_SLOP = 36;
const HOME_SCRUB_STEP = 0.06;
const CANVAS_IDLE = "#a2a0a0";
const CANVAS_CUT = "#a09d9d";
const CANVAS_ARCHIVE = "#989696";
// The page takes the grey the opening films are shown in, so they sit seamlessly
// and the bars around the page never change colour on the way.
// Macs show video lighter than phones and tablets do. An iPad also calls itself
// a Macintosh, but only it has a multi-touch screen.
const ON_MAC = /Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints < 2;
const CANVAS_FILM = ON_MAC ? CANVAS_IDLE : CANVAS_ARCHIVE;
const CANVAS_FINISH = "#b0aeae";
const CANVAS_CONTACT = "#000000";
const TASTE_CANVAS = "#a58962";
const SMELL_CANVAS = "#e8ebe4";
const CHAPTER_CANVAS = {
  mist: "#e3e3e3",
  ink: "#22222a",
  stone: "#c1bbb1",
  umber: "#3f3620",
  ochre: TASTE_CANVAS,
  sage: SMELL_CANVAS,
};

const chapters = [
  {
    tone: "mist",
    title: "상황",
    story: [
      "평소보다 30분 더 자고 일어나 한결 여유롭고",
      "만족스러운 컨디션이에요. 오늘의 차분한 기분을 담아",
      "찻자리 바닥에 다포를 먼저 깔아둘게요.",
    ],
    question: ["오늘 마음의 결에 맞춰 다포의 주름을", "얼마나 팽팽하게 펴둘까요?"],
    left: "여유롭게 펴진",
    right: "긴장되고 주름진",
  },
  {
    tone: "ink",
    title: "공간 · 환경",
    story: [
      "맑고 22°C인 기분 좋은 오후의 공기가 자리 주변을 감싸고",
      "있어요. 이 쾌적한 온도와 공간의 무게를 닮은 돌을",
      "그 위에 얹어 차를 마실 테이블을 마련해요.",
    ],
    question: ["지금 앉아 있는 공간의 소리와 분위기는 어떤가요?"],
    left: "조용하고 차분한",
    right: "밝고 활기찬",
  },
  {
    tone: "stone",
    title: "사회적 맥락",
    story: [
      "평소엔 혼자 작업하는 시간이지만, 오늘은 지윤과 마주 앉아 대화를 나누는 자리예요. 함께 온기를 나누기 좋은",
      "둥근 백자를 올려 찻자리를 완성해요.",
    ],
    question: ["오늘 대화의 텐션은 어느 정도인가요?"],
    left: "진지하고 깊은",
    right: "가볍고 밝은",
  },
  {
    tone: "umber",
    title: "시각",
    story: [
      "지난 경험에서 따로 사진으로 기록한 맑은 금빛과 호박빛",
      "수색을 떠올리며 우롱차를 준비했어요. 뜨거운 물에 찻잎이 천천히 풀리며 은은한 빛깔이 우러나기 시작해요.",
    ],
    question: ["오늘 잔 속에 우러난 찻잎의 색을 표시해주세요."],
    left: "맑은 연금빛",
    right: "깊은 호박빛",
  },
  {
    tone: "ochre",
    title: "미각",
    story: [
      "우롱차는 혀끝에 부드럽게 감기는 단맛과 고소함이",
      "특징이에요. 입안 가득 둥글게 퍼지는 차의 질감이",
      "한 방울로 맑게 맺혀요.",
    ],
    question: ["입안에 남는 여운은 어느 정도로 묵직한가요?"],
    left: "가볍고 산뜻한",
    right: "묵직하고 진득한",
  },
  {
    tone: "sage",
    title: "후각",
    story: [
      "꽃향과 과일 향이 잔 위로 피어올라요. 코끝을 기분 좋게",
      "스치는 향의 결이 공기 중으로 부드럽게 번져요.",
    ],
    question: ["잔 위로 어떤 결의 향이 피어오르나요?"],
    left: "화사한 꽃 · 과일 향",
    right: "구수한 볶음 · 훈연 향",
  },
];

// 백차 changes only what differs; 우롱차 keeps the words above.
const WHITE_CHAPTERS = [
  {
    story: [
      "평소보다 30분 더 자고 일어나 한결 여유로운 오후예요.",
      "많이 걸은 몸을 천천히 쉬게 해줄 차를 떠올리며",
      "찻자리 바닥에 다포를 먼저 깔아둘게요.",
    ],
  },
  {
    story: [
      "맑고 22°C인 오후의 산뜻한 공기가 자리 주변을 감싸고",
      "있어요. 백차의 가벼운 결과 어울리는 돌을",
      "그 위에 얹어 차를 마실 테이블을 마련해요.",
    ],
  },
  {
    story: [
      "오늘은 지윤과 마주 앉아 천천히 대화를 나누는 자리예요.",
      "여러 번 우려 나눠 마시기 좋은 둥근 백자를 올려 찻자리를 완성해요.",
    ],
  },
  {
    story: [
      "지난 경험에서 사진으로 기록한 맑은 금빛을 떠올리며 백차를 준비했어요.",
      "한 김 식힌 물에 여린 찻잎이 천천히 풀리며 연한 빛깔이 우러나기 시작해요.",
    ],
  },
  {
    story: [
      "백차는 혀끝에 맑게 닿는 은은한 단맛이 특징이에요.",
      "떫은맛이 적은 보드라운 질감이 한 방울로 맑게 맺혀요.",
    ],
    right: "꿀처럼 진득한",
  },
  {
    story: [
      "여린 꽃향과 잘 익은 과일 향이 잔 위로 피어올라요.",
      "코끝을 맑게 스치는 향의 결이 공기 중으로 부드럽게 번져요.",
    ],
    left: "여린 꽃향",
    right: "잘 익은 과일 향",
  },
];

const TEAS = { oolong: "우롱차", white: "백차" };

function guideChapter(index) {
  const chapter = chapters[index];
  return state.tea === "white" ? { ...chapter, ...WHITE_CHAPTERS[index] } : chapter;
}

const viewportEl = document.querySelector(".viewport");
const stage = document.querySelector("#stage");
const frame = document.querySelector("#frame");
const bottomInkEl = document.querySelector("#bottom-ink");
const HOME_BAR_Y = 1124;
const screens = {
  home: document.querySelector('[data-screen="home"]'),
  archive: document.querySelector('[data-screen="archive"]'),
  contact: document.querySelector('[data-screen="contact"]'),
  "intro-1-2": document.querySelector('[data-screen="intro-1-2"]'),
  "intro-2": document.querySelector('[data-screen="intro-2"]'),
  "intro-3": document.querySelector('[data-screen="intro-3"]'),
  "intro-3-2": document.querySelector('[data-screen="intro-3-2"]'),
  chapter: document.querySelector('[data-screen="chapter"]'),
  finish: document.querySelector('[data-screen="finish"]'),
};

const titleEl = document.querySelector("#chapter-title");
const indexEl = document.querySelector("#chapter-index");
const bodyEl = document.querySelector("#chapter-body");
const sliderEl = document.querySelector("#chapter-slider");
const leftEl = document.querySelector("#slider-left");
const rightEl = document.querySelector("#slider-right");
const rangeEl = document.querySelector("#range");
const colorPickEl = document.querySelector("#color-pick");
const colorWheelEl = document.querySelector("#color-wheel");
const colorMarkerEl = document.querySelector("#color-marker");
const colorSelectedEl = document.querySelector("#color-selected");
const continueEl = document.querySelector("#continue");
const modelEl = document.querySelector("#chapter-model");
const livelyEl = document.querySelector("#chapter-model-lively");
const memoToggleEl = document.querySelector("#memo-toggle");
const finishMemoToggleEl = document.querySelector("#finish-memo-toggle");
const memoSheetEl = document.querySelector("#memo-sheet");
const memoSaveEl = document.querySelector("#memo-save");
const memoTextEl = document.querySelector("#memo-text");
const memoWarnEl = document.querySelector("#memo-warn");
const memoKeepEl = document.querySelector("#memo-keep");
const memoDiscardEl = document.querySelector("#memo-discard");
const finishBoardEl = document.querySelector("#finish-board");
const finishClothEl = document.querySelector("#finish-cloth");
const finishRockEl = document.querySelector("#finish-rock");
const finishCupEl = document.querySelector("#finish-cup");
const finishLeafEl = document.querySelector("#finish-leaf");
const finishTasteEl = document.querySelector("#finish-taste");
const finishSmellEl = document.querySelector("#finish-smell");
const finishSaveEl = document.querySelector("#finish-save");
const finishDateEl = document.querySelector("#finish-date");
const finishTeaEl = document.querySelector("#finish-tea");
const finishTowerEl = document.querySelector("#finish-tower");
const finishArchiveEl = document.querySelector("#finish-archive");
const archiveGridEl = document.querySelector("#archive-grid");
const orbitHintEl = document.querySelector("#orbit-hint");
const teaPicksEl = document.querySelector("#tea-picks");
const startTeaEl = document.querySelector("#start-tea");

const state = {
  tea: "oolong",
  screen: "home",
  chapter: 0,
  phase: "story",
  sliderTouched: false,
  colorPicked: false,
  memoOpen: false,
  homeCutting: false,
  homeScrubbing: false,
  homeRewinding: false,
  homeScrubbed: false,
  homeIgnoreClick: 0,
  orbitHintDismissed: false,
  finishFromArchive: false,
  guideComplete: false,
  finishView: "tower",
  finishMatch: null,
  finishSaved: null,
  finishItem: null,
};

const homeLoopEl = screens.home.querySelector(".home-loop");
const homeCutEl = screens.home.querySelector(".home-cut");
const homeWaitEl = screens.home.querySelector(".home-wait");
const homeObjectEl = screens.home.querySelector(".home-object");

const sight = { hue: 40, sat: 0.62, value: 0.8, pickValue: 1 };
const picks = {
  cloth: SLIDER_START,
  rock: MIX_START,
  cup: MIX_START,
  taste: SLIDER_START,
  smell: SLIDER_START,
  brightness: 23,
};

const LEAF_KEYS = ["deep", "light", "red", "yellow", "orange"];

function categoryOf(id) {
  const index = id - 1;
  const slot = index % 8;
  return {
    id,
    src: `asset/image/category/${id}.png`,
    rock: index < 16 ? "dark" : "light",
    cup: index % 16 < 8 ? "gloss" : "matte",
    drop: slot < 4 ? "big" : "small",
    leaf: LEAF_KEYS[slot % 4],
  };
}

function orangeCategory(id, rock, cup, drop) {
  return { id, src: `asset/image/category/${id}.png`, rock, cup, drop, leaf: "orange" };
}

const CATEGORY = [
  ...Array.from({ length: 32 }, (_, index) => categoryOf(index + 1)),
  orangeCategory(33, "light", "matte", "small"),
  orangeCategory(34, "light", "gloss", "small"),
  orangeCategory(35, "dark", "gloss", "small"),
  orangeCategory(36, "dark", "gloss", "big"),
  orangeCategory(37, "dark", "matte", "big"),
  orangeCategory(38, "light", "matte", "big"),
  orangeCategory(39, "light", "gloss", "big"),
];

// The archive's examples are named after the colour of their leaves.
const LEAF_TEAS = { red: "오미자차", orange: "홍차", yellow: "우롱차", light: "세작", deep: "말차" };

const isExample = (item) => String(item.id).startsWith("example-");

function recordTea(item) {
  if (isExample(item)) {
    const look = CATEGORY.find((entry) => entry.src === item.src);
    if (look) return LEAF_TEAS[look.leaf];
  }
  // Records kept before there was a choice are all 우롱차.
  return TEAS[item.tea] || TEAS.oolong;
}

function nearestLeaf(hue) {
  const h = keptHue(hue);
  if (h >= 350 || h < 24) return "red";
  if (h < 45) return "orange";
  if (h < 60) return "yellow";
  if (h < 100) return "light";
  return "deep";
}

// The rock textures blend in linear light, so the rock already looks half-light at 37.
const ROCK_LIGHT_FROM = 37;

function matchedCategory() {
  const want = {
    rock: picks.rock < ROCK_LIGHT_FROM ? "dark" : "light",
    cup: picks.cup < 50 ? "matte" : "gloss",
    drop: picks.taste < 50 ? "small" : "big",
  };
  const leaf = nearestLeaf(sight.hue);
  const group = CATEGORY.filter((item) => item.leaf === leaf);
  const score = (item) =>
    (item.rock === want.rock ? 4 : 0) + (item.cup === want.cup ? 2 : 0) + (item.drop === want.drop ? 1 : 0);
  return group.reduce((best, item) => (score(item) > score(best) ? item : best), group[0]) || CATEGORY[0];
}

function screenBox() {
  const sw = (window.screen && window.screen.width) || window.innerWidth;
  const sh = (window.screen && window.screen.height) || window.innerHeight;
  const landscape = window.innerWidth > window.innerHeight;
  return {
    width: landscape ? Math.max(sw, sh) : Math.min(sw, sh),
    height: landscape ? Math.min(sw, sh) : Math.max(sw, sh),
  };
}

let canvasColor = CANVAS_FILM;

// Safari colours the bars around the page from the page background, unless
// something fixed touches that edge. So the black bar gets its own thin strip,
// and leaving the screen takes the strip away.
let inkEdgeEl = null;

function setInkEdge(on) {
  if (on === Boolean(inkEdgeEl)) return;
  if (inkEdgeEl) {
    inkEdgeEl.remove();
    inkEdgeEl = null;
    return;
  }
  inkEdgeEl = document.createElement("div");
  inkEdgeEl.className = "ink-edge";
  document.body.append(inkEdgeEl);
}

function paintShell(coverH, inkTop) {
  const canvas = canvasColor || screenCanvas(state.screen);
  setInkEdge(inkTop != null);
  const html = document.documentElement;
  html.style.minHeight = `${coverH}px`;
  document.body.style.minHeight = `${coverH}px`;
  if (inkTop != null) {
    const fill = `linear-gradient(${canvas} 0px, ${canvas} ${inkTop}px, #000000 ${inkTop}px, #000000 100%)`;
    html.style.background = fill;
    html.style.backgroundColor = canvas;
    html.style.backgroundImage = fill;
    document.body.style.background = fill;
    document.body.style.backgroundColor = canvas;
    document.body.style.backgroundImage = fill;
    return;
  }
  html.style.backgroundImage = "none";
  html.style.background = canvas;
  html.style.backgroundColor = canvas;
  document.body.style.backgroundImage = "none";
  document.body.style.background = canvas;
  document.body.style.backgroundColor = canvas;
}

function fitFrame() {
  const box = screenBox();
  const coverW = box.width;
  const coverH = box.height;
  viewportEl.style.inset = "0px auto auto 0px";
  viewportEl.style.width = `${coverW}px`;
  viewportEl.style.height = `${coverH}px`;
  viewportEl.style.minHeight = "0px";
  viewportEl.style.transform = "none";
  const scale = Math.max(coverW / FRAME_WIDTH, coverH / FRAME_HEIGHT) || 1;
  const stageW = FRAME_WIDTH * scale;
  const stageH = FRAME_HEIGHT * scale;
  const pinBottom = (state.screen === "home" && !screens.home.classList.contains("is-cutting")) || state.screen === "archive" || state.screen === "contact";
  const stageLeft = (coverW - stageW) / 2;
  const stageTop = (coverH - stageH) / 2;
  stage.style.width = `${stageW}px`;
  stage.style.height = `${stageH}px`;
  stage.style.left = `${stageLeft}px`;
  stage.style.top = `${stageTop}px`;
  frame.style.transform = `scale(${scale})`;
  frame.style.setProperty("--bleed-left", `${-stageLeft / scale}px`);
  frame.style.setProperty("--bleed-top", `${-stageTop / scale}px`);
  frame.style.setProperty("--bleed-width", `${coverW / scale}px`);
  frame.style.setProperty("--bleed-height", `${coverH / scale}px`);
  if (!bottomInkEl) {
    paintShell(coverH, null);
    return;
  }
  if (!pinBottom) {
    bottomInkEl.hidden = true;
    paintShell(coverH, null);
    return;
  }
  const inkTop = stageTop + HOME_BAR_Y * scale;
  bottomInkEl.hidden = false;
  bottomInkEl.style.top = `${inkTop}px`;
  bottomInkEl.style.height = `${Math.max(0, coverH - inkTop)}px`;
  paintShell(coverH, inkTop);
}

function playVideos(screen) {
  Object.values(screens).forEach((panel) => {
    const active = panel === screen;
    panel.hidden = !active;
    panel.querySelectorAll("video").forEach((video) => {
      if (video.classList.contains("home-cut")) {
        if (!state.homeCutting) video.pause();
        return;
      }
      if (video.classList.contains("home-loop")) {
        if (!active || state.homeCutting) video.pause();
        else video.play().catch(() => {});
        return;
      }
      if (video.classList.contains("ping-loop")) {
        if (!active) video.pause();
        return;
      }
      if (video.classList.contains("smell-video-src")) {
        if (!active) video.pause();
        return;
      }
      if (!active) {
        video.pause();
        return;
      }
      if (video.dataset.holdEnd === "1") return;
      video.play().catch((error) => turnIfRefused(video, error));
    });
    if (active) armPingPong(panel);
  });
}

const RECORD_INTRO_RATE = 2;
const RECORD_INTRO_FAST_FROM = 2.3;
const RECORD_INTRO_FAST_UNTIL = 6.4;

function syncRecordIntroRate(video) {
  const screen = video.closest(".screen");
  if (!screen || screen.dataset.screen !== "intro-3") {
    video.playbackRate = 1;
    return;
  }
  const fast = video.currentTime >= RECORD_INTRO_FAST_FROM && video.currentTime < RECORD_INTRO_FAST_UNTIL;
  video.playbackRate = fast ? RECORD_INTRO_RATE : 1;
}

// Safari can refuse to play a film, or leave it standing. Its frames can still
// be shown one after another, so the screen never stays empty.
let filmTurn = 0;

function mainFilm() {
  if (state.screen !== "intro-2" && state.screen !== "intro-3") return null;
  return screens[state.screen].querySelector("video.bg-video:not(.ping-loop)");
}

function turnIfRefused(video, error) {
  if (error && error.name === "NotAllowedError" && mainFilm() === video) turnFilm(video);
}

function turnFilm(video) {
  window.cancelAnimationFrame(filmTurn);
  let at = video.currentTime;
  let last = performance.now();
  let asked = 0;
  const step = (now) => {
    if (mainFilm() !== video || !video.paused || video.dataset.holdEnd === "1") return;
    const duration = video.duration;
    if (duration > 0) {
      at = Math.min(duration - 0.02, at + Math.min(0.1, (now - last) / 1000) * video.playbackRate);
      if (!video.seeking || now - asked > 400) {
        asked = now;
        video.currentTime = Math.max(0.01, at);
        if (at >= duration - 0.02) {
          video.dataset.turned = "1";
          video.dispatchEvent(new Event("ended"));
          return;
        }
      }
    }
    last = now;
    filmTurn = window.requestAnimationFrame(step);
  };
  filmTurn = window.requestAnimationFrame(step);
}

let filmSeen = -1;
let filmMoved = 0;
let filmNow = null;
let filmAsked = false;

function guardFilm() {
  const video = mainFilm();
  const now = performance.now();
  if (video !== filmNow) {
    filmNow = video;
    if (video) delete video.dataset.turned;
    filmSeen = -1;
  }
  const done = !video || document.hidden || video.ended || video.dataset.holdEnd === "1" || video.dataset.turned === "1";
  if (done || video.currentTime !== filmSeen) {
    filmSeen = done ? -1 : video.currentTime;
    filmMoved = now;
    filmAsked = false;
    return;
  }
  if (video.readyState < 3) {
    filmMoved = now;
    return;
  }
  if (now - filmMoved < 800) return;
  filmMoved = now;
  if (video.paused && !filmAsked) {
    filmAsked = true;
    video.play().catch(() => turnFilm(video));
  } else {
    video.pause();
    turnFilm(video);
  }
}

window.setInterval(guardFilm, 200);

function armPingPong(panel) {
  const main = panel.querySelector("video.bg-video:not(.ping-loop)");
  const loop = panel.querySelector("video.ping-loop");
  if (!main || !loop) return;

  loop.classList.remove("is-on");
  loop.pause();
  try {
    loop.currentTime = 0;
  } catch (error) {}
  try {
    if (main.currentTime > 0.05) main.currentTime = 0;
  } catch (error) {}
  main.playbackRate = 1;
  syncRecordIntroRate(main);
  main.play().catch((error) => turnIfRefused(main, error));
  loop.muted = true;
  loop.play().then(() => {
    if (loop.classList.contains("is-on")) return;
    loop.pause();
    try {
      loop.currentTime = 0;
    } catch (error) {}
  }).catch(() => {});

  if (loop.dataset.armed === "1") return;
  loop.dataset.armed = "1";
  main.addEventListener("timeupdate", () => syncRecordIntroRate(main));
  main.addEventListener("ended", () => {
    main.playbackRate = 1;
    if (main.closest(".screen").hidden) return;
    const show = () => loop.classList.add("is-on");
    try {
      loop.currentTime = 0;
    } catch (error) {}
    loop.addEventListener("playing", show, { once: true });
    loop.play().then(show).catch(() => {});
  });
}

const introVideo = document.querySelector('[data-screen="intro-2"] video');
let introWatching = false;

function watchIntroEnd() {
  if (introWatching || introVideo.dataset.holdEnd === "1") return;
  introWatching = true;
  const step = () => {
    if (introVideo.dataset.holdEnd === "1") {
      introWatching = false;
      return;
    }
    const duration = introVideo.duration;
    if (Number.isFinite(duration) && duration > 0 && introVideo.currentTime >= duration - 1 / 24) {
      introVideo.dataset.holdEnd = "1";
      introVideo.pause();
      introWatching = false;
      return;
    }
    if (introVideo.paused && introVideo.currentTime === 0) {
      requestAnimationFrame(step);
      return;
    }
    if (introVideo.paused) {
      introWatching = false;
      return;
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

introVideo.addEventListener("play", watchIntroEnd);
introVideo.addEventListener("ended", () => {
  introVideo.dataset.holdEnd = "1";
  introVideo.pause();
});

function setThemeColor(color) {
  const metas = [...document.querySelectorAll('meta[name="theme-color"]')];
  if (!metas.length) {
    const theme = document.createElement("meta");
    theme.setAttribute("name", "theme-color");
    document.head.append(theme);
    metas.push(theme);
  }
  metas.forEach((meta) => meta.setAttribute("content", color));
}

function setCanvas(color) {
  canvasColor = color;
  document.documentElement.style.setProperty("--color-canvas", color);
  viewportEl.style.background = color;
  viewportEl.style.backgroundColor = color;
  frame.style.background = color;
  frame.style.backgroundColor = color;
  setThemeColor(color);
  fitFrame();
}

function screenCanvas(name) {
  if (name === "finish") return CANVAS_FINISH;
  if (name === "intro-2" || name === "intro-3") return CANVAS_FILM;
  if (name === "contact") return CANVAS_CONTACT;
  if (name === "archive" || name === "intro-1-2" || name === "intro-3-2") return CANVAS_ARCHIVE;
  if (name === "chapter") {
    const tone = chapters[state.chapter] && chapters[state.chapter].tone;
    return CHAPTER_CANVAS[tone] || CANVAS_IDLE;
  }
  return CANVAS_FILM;
}

const IDLE_HOME_MS = 20000;
let idleTimer = 0;

function armIdleHome() {
  window.clearTimeout(idleTimer);
  idleTimer = window.setTimeout(idleHome, IDLE_HOME_MS);
}

function idleHome() {
  if (state.screen === "home") return;
  if (document.hidden || (modelLoadingEl && !modelLoadingEl.hidden)) {
    armIdleHome();
    return;
  }
  if (memoIsDirty() && memoWarnEl.hidden) {
    showMemoWarning();
    armIdleHome();
    return;
  }
  logDrop("idle");
  state.finishFromArchive = false;
  screens.finish.dataset.from = "";
  goHome();
}

["pointerdown", "touchstart", "keydown", "input", "wheel"].forEach((type) => {
  document.addEventListener(type, armIdleHome, { capture: true, passive: true });
});
document.addEventListener("visibilitychange", armIdleHome);

const FINISH_LIFT_MS = 3000;
const FINISH_REVEAL_MS = 700;
let finishLiftTimer = 0;
let finishRevealTimer = 0;
let finishLiftArmed = false;

function clearFinishLift() {
  window.clearTimeout(finishLiftTimer);
  window.clearTimeout(finishRevealTimer);
  finishLiftTimer = 0;
  finishRevealTimer = 0;
  finishLiftArmed = false;
  if (screens.finish) screens.finish.classList.remove("is-lifted");
}

function armFinishLift() {
  window.clearTimeout(finishLiftTimer);
  finishLiftTimer = 0;
  if (state.screen !== "finish" || state.finishFromArchive || state.memoOpen) return;
  if (!screens.finish || screens.finish.classList.contains("is-lifted")) return;
  finishLiftArmed = true;
  finishLiftTimer = window.setTimeout(() => {
    finishLiftTimer = 0;
    if (state.screen !== "finish" || state.finishFromArchive || state.memoOpen) return;
    screens.finish.classList.add("is-lifted");
  }, FINISH_LIFT_MS);
}

function scheduleFinishLift() {
  clearFinishLift();
  if (state.finishFromArchive) return;
  finishRevealTimer = window.setTimeout(() => {
    finishRevealTimer = 0;
    armFinishLift();
  }, FINISH_REVEAL_MS);
}

function noteFinishActivity() {
  if (!finishLiftArmed || state.screen !== "finish") return;
  if (screens.finish.classList.contains("is-lifted")) return;
  armFinishLift();
}

function showScreen(name) {
  if (name !== "home") hidePowerNote();
  if (state.screen === "contact") hideResetWarning();
  armIdleHome();
  if (name !== "finish") clearFinishLift();
  if (statusTimer && name !== "intro-1-2") {
    window.clearTimeout(statusTimer);
    statusTimer = 0;
  }
  if (name === "home") {
    restoreHomeLoop();
  } else {
    state.homeCutting = false;
    state.homeScrubbing = false;
    state.homeRewinding = false;
    homePointer = null;
    homeWheelLift = 0;
    window.clearTimeout(homeWheelTimer);
    screens.home.classList.remove("is-cutting");
  }
  setCanvas(screenCanvas(name));
  state.screen = name;
  if (name === "intro-2") {
    screens["intro-3"].querySelectorAll("video").forEach((video) => {
      video.preload = "auto";
    });
  }
  playVideos(screens[name]);
  fitFrame();
  if (name === "home") requestAnimationFrame(armDebugCatch);
}

function frameScale() {
  return frame.getBoundingClientRect().width / FRAME_WIDTH;
}

function homeCutDuration() {
  const duration = homeCutEl.duration;
  return Number.isFinite(duration) && duration > 0 ? duration : 0;
}

function warmHomeCut() {
  homeCutEl.muted = true;
  homeCutEl.playbackRate = HOME_CUT_RATE;
  homeCutEl.defaultPlaybackRate = HOME_CUT_RATE;
  loadHomeCut().finally(loadLater);
}

// The swipe moves this clip frame by frame, so it is held in memory: phones
// neither load a waiting video nor jump inside one the server sends whole.
let homeCutPrimed = false;
let homeCutTarget = 0;
let homeCutFrame = 0;
let homeCutRetry = 0;
let homeCutJumped = 0;

// The motion must always reach its end. A call, a switch of app or a busy
// phone can pause it, so when it stops moving it is nudged, then carried
// frame by frame, and at last passed over.
let homeCutSeen = -1;
let homeCutMoved = 0;

function guardHomeCut() {
  const now = performance.now();
  const running =
    state.screen === "home" &&
    homeCutPrimed &&
    !document.hidden &&
    (state.homeCutting || homeCutLatched());
  if (!running || homeCutEl.currentTime !== homeCutSeen) {
    homeCutSeen = running ? homeCutEl.currentTime : -1;
    homeCutMoved = now;
    return;
  }
  const still = now - homeCutMoved;
  if (still > 2400) {
    showStatus();
  } else if (still > 1200 && state.homeCutting) {
    state.homeCutting = false;
    homeCutEl.pause();
    state.homeScrubbing = true;
    scrubHomeCut(1);
  } else if (still > 400 && state.homeCutting && homeCutEl.paused) {
    homeCutEl.play().catch(() => {});
  }
}

window.setInterval(guardHomeCut, 200);

// Later screens wait their turn: the swipe's clip, then the guide's first
// object, then the archive's pictures and the last step's film.
let laterLoading = "lazy";

function loadLater() {
  const rest = () => {
    if (laterLoading === "eager") return;
    laterLoading = "eager";
    document.querySelectorAll(".archive-card-photo").forEach((photo) => {
      photo.loading = laterLoading;
    });
    document.querySelectorAll("video[data-later]").forEach((video) => {
      video.preload = "auto";
    });
  };
  if (modelEl.loaded) rest();
  modelEl.addEventListener("load", rest, { once: true });
  modelEl.addEventListener("error", rest, { once: true });
  modelEl.setAttribute("loading", "eager");
}

async function loadHomeCut() {
  const source = homeCutEl.dataset.src;
  let clip = await window.homeClip;
  if (!clip) {
    try {
      const response = await fetch(source);
      if (response.ok) clip = await response.blob();
    } catch (error) {}
  }
  const url = clip ? URL.createObjectURL(clip) : source;
  homeCutEl.preload = "auto";
  homeCutEl.addEventListener("error", () => {
    if (screens.home.classList.contains("is-cutting")) showStatus();
  });
  homeCutEl.src = url;
  homeCutEl.load();
  primeHomeCut();
}

// Playing for a moment under the loop makes the phone draw the first frame.
function primeHomeCut() {
  const settle = () => {
    if (homeCutPrimed) return;
    homeCutPrimed = true;
    if (screens.home.classList.contains("is-cutting")) {
      // A swipe made while this was loading picks up from here.
      showHomeCut();
      homeCutEl.playbackRate = HOME_CUT_RATE;
      if (state.homeScrubbing) homeCutEl.pause();
      return;
    }
    homeCutEl.pause();
    homeCutEl.currentTime = 0;
  };
  if (homeCutEl.requestVideoFrameCallback) homeCutEl.requestVideoFrameCallback(settle);
  else homeCutEl.addEventListener("timeupdate", settle, { once: true });
  homeCutEl.play().catch((error) => {
    if (!playRefused(error)) return;
    // Low power mode: a jump draws the frame without playing.
    homeCutEl.addEventListener("seeked", settle, { once: true });
    homeCutEl.currentTime = 0.01;
  });
}

function showHomeCut() {
  homeLoopEl.pause();
  homeWaitEl.classList.remove("is-on");
  homeLoopEl.classList.add("is-off");
  setCanvas(ON_MAC ? CANVAS_CUT : CANVAS_FILM);
}

function homeCutLatched() {
  return state.homeScrubbing && homeCutTarget >= HOME_DRAG_FINISH;
}

function revealHomeCut() {
  screens.home.classList.add("is-cutting");
  // Until the clip has a frame to show, the loop keeps turning.
  if (homeCutPrimed) showHomeCut();
  else homeWaitEl.classList.add("is-on");
}

function restoreHomeLoop() {
  homeCutEl.pause();
  homeCutEl.currentTime = 0;
  homeCutTarget = 0;
  homeLoopEl.classList.remove("is-off");
  homeWaitEl.classList.remove("is-on");
  screens.home.classList.remove("is-cutting");
  state.homeCutting = false;
  state.homeScrubbing = false;
  state.homeScrubbed = false;
  setCanvas(CANVAS_FILM);
  homeLoopEl.play().catch(() => {});
}

function startHomeCut() {
  if (state.homeCutting || state.homeScrubbing || state.homeRewinding || state.screen !== "home") return;
  state.homeCutting = true;
  revealHomeCut();
  playHomeCutThrough(0);
}

function playHomeCutThrough(fromTime) {
  if (state.screen !== "home") return;
  state.homeCutting = true;
  state.homeScrubbing = false;
  state.homeRewinding = false;
  homeCutEl.muted = true;
  homeCutEl.playbackRate = HOME_CUT_RATE;
  const duration = homeCutDuration();
  if (duration && fromTime >= duration * HOME_DRAG_FINISH) {
    showStatus();
    return;
  }
  try {
    homeCutEl.currentTime = Math.max(0, fromTime || 0);
  } catch (error) {}
  homeCutEl.play().catch((error) => {
    if (error && error.name === "AbortError") return;
    if (playRefused(error) && !homeCutRetry) {
      // The end of this same touch may start it; see allowVideos.
      state.homeCutting = false;
      homeCutRetry = window.setTimeout(() => {
        homeCutRetry = 0;
        if (state.screen !== "home" || !homeCutEl.paused || state.homeScrubbing) return;
        if (!homeCutPrimed) {
          showStatus();
          return;
        }
        // Still refused: show the motion frame by frame instead.
        state.homeScrubbing = true;
        scrubHomeCut(1);
      }, 120);
      return;
    }
    showStatus();
  });
  watchHomeCut();
}

function finishHomeCut() {
  if (state.screen !== "home") return;
  if (!screens.home.classList.contains("is-cutting") && !state.homeScrubbing) return;
  if (homeCutLatched()) return;
  playHomeCutThrough(homeCutEl.currentTime || 0);
}

function watchHomeCut() {
  const finish = () => {
    if (!state.homeCutting || state.screen !== "home") return;
    homeCutEl.pause();
    showStatus();
  };
  const nearEnd = () => {
    const duration = homeCutDuration();
    return homeCutEl.ended || (duration > 0 && homeCutEl.currentTime >= duration - 1 / 24);
  };
  const step = () => {
    if (!state.homeCutting || state.screen !== "home") return;
    if (nearEnd()) {
      finish();
      return;
    }
    requestAnimationFrame(step);
  };
  homeCutEl.addEventListener("ended", finish, { once: true });
  requestAnimationFrame(step);
}

function scrubHomeCut(progress) {
  homeCutTarget = Math.min(1, Math.max(0, progress));
  if (!homeCutFrame) homeCutFrame = requestAnimationFrame(followSwipe);
}

// Moves the clip toward the finger, one finished jump at a time, so quick
// swipes still show the motion instead of skipping to the end.
function followSwipe() {
  homeCutFrame = 0;
  if (!state.homeScrubbing || state.screen !== "home") return;
  const duration = homeCutDuration();
  const ready = homeCutPrimed && duration && homeCutEl.readyState >= 2;
  if (homeCutEl.error && homeCutLatched()) {
    showStatus();
    return;
  }
  const stuck = homeCutEl.seeking && performance.now() - homeCutJumped > 400;
  if (ready && (!homeCutEl.seeking || stuck)) {
    const at = homeCutEl.currentTime / duration;
    if (homeCutLatched() && at >= HOME_DRAG_FINISH - 0.01) {
      showStatus();
      return;
    }
    const gap = homeCutTarget - at;
    if (Math.abs(gap) > 0.003) {
      const eased = Math.abs(gap) < 0.02 ? gap : gap * 0.5;
      const step = Math.max(-HOME_SCRUB_STEP, Math.min(HOME_SCRUB_STEP, eased));
      homeCutJumped = performance.now();
      homeCutEl.currentTime = (at + step) * duration;
    }
  }
  homeCutFrame = requestAnimationFrame(followSwipe);
}

function rewindHomeCut() {
  if (state.homeRewinding || state.screen !== "home") return;
  state.homeRewinding = true;
  state.homeScrubbing = false;
  homeCutEl.pause();
  const from = homeCutEl.currentTime;
  if (from <= 0.04) {
    state.homeRewinding = false;
    restoreHomeLoop();
    return;
  }
  const started = performance.now();
  const ms = Math.max(220, (from / HOME_CUT_RATE) * 1000);
  const step = (now) => {
    if (state.screen !== "home" || state.homeCutting) {
      state.homeRewinding = false;
      return;
    }
    const t = Math.min(1, (now - started) / ms);
    const ease = 1 - (1 - t) * (1 - t);
    homeCutEl.currentTime = from * (1 - ease);
    if (t < 1) {
      requestAnimationFrame(step);
      return;
    }
    state.homeRewinding = false;
    restoreHomeLoop();
  };
  requestAnimationFrame(step);
}

const STATUS_STAGGER = 280;
const STATUS_MOVE = 550;
const STATUS_HOLD = 3000;
let statusTimer = 0;

function showStatus() {
  if (state.screen === "intro-1-2") return;
  runMemo = blankMemo();
  pickTea("oolong");
  dropLogged = false;
  showScreen("intro-1-2");
  const cards = [...screens["intro-1-2"].querySelectorAll(".status-card")];
  cards.forEach((card) => card.classList.remove("is-in"));
  void screens["intro-1-2"].offsetWidth;
  [2, 1, 0].forEach((index, step) => {
    window.setTimeout(() => {
      if (state.screen !== "intro-1-2") return;
      cards[index].classList.add("is-in");
    }, step * STATUS_STAGGER);
  });
  const wait = (cards.length - 1) * STATUS_STAGGER + STATUS_MOVE + STATUS_HOLD;
  window.clearTimeout(statusTimer);
  statusTimer = window.setTimeout(() => {
    if (state.screen !== "intro-1-2") return;
    showIntroTwo();
  }, wait);
}

function skipStatus() {
  if (state.screen !== "intro-1-2") return;
  window.clearTimeout(statusTimer);
  statusTimer = 0;
  showIntroTwo();
}

function showIntroTwo() {
  if (state.screen === "intro-2") return;
  introVideo.dataset.holdEnd = "";
  introVideo.currentTime = 0;
  showScreen("intro-2");
}

screens["intro-1-2"].addEventListener("pointerup", skipStatus);

function setCopy(lines) {
  bodyEl.textContent = lines.join(" ");
}

const ORBIT_HINTS = [
  "다포를 잡고 돌려주세요",
  "테이블을 잡고 돌려주세요",
  "다기를 잡고 돌려주세요",
  "찻잎을 잡고 돌려주세요",
];

function chapterSliderStart(index) {
  if (index === 1 || index === 2) return MIX_START;
  return SLIDER_START;
}

function showOrbitHint(index) {
  if (!orbitHintEl) return;
  if (state.orbitHintDismissed) return;
  if (state.screen !== "chapter" || state.chapter !== index) return;
  if (state.phase === "color") return;
  const copy = ORBIT_HINTS[index];
  if (!copy) return;
  orbitHintEl.textContent = copy;
  orbitHintEl.classList.remove("is-on", "is-blink");
  void orbitHintEl.offsetWidth;
  orbitHintEl.classList.add("is-on", "is-blink");
}

function dismissOrbitHint() {
  state.orbitHintDismissed = true;
  hideOrbitHint();
}

function hideOrbitHint() {
  if (!orbitHintEl) return;
  orbitHintEl.classList.remove("is-on", "is-blink");
}

const STORY_SPIN_SPEED = "-8deg";

function shouldStorySpin() {
  return (
    state.screen === "chapter" &&
    state.phase === "story" &&
    state.chapter != null &&
    state.chapter <= SIGHT_CHAPTER
  );
}

function syncStorySpin(forceOff) {
  const on = !forceOff && shouldStorySpin();
  modelEl.autoRotate = on;
  modelEl.autoRotateDelay = 0;
  modelEl.rotationPerSecond = on ? STORY_SPIN_SPEED : "0deg";
  livelyEl.autoRotate = false;
}

// Every answer that decides the tower is in by the last step, so its picture
// is fetched there and stands ready when the record opens.
const towerPhoto = new Image();

function warmTower() {
  towerPhoto.src = matchedCategory().src;
  towerPhoto.decode().catch(() => {});
}

function showStory(index) {
  if (index === 0) resetFinishSnaps();
  const chapter = guideChapter(index);
  state.chapter = index;
  state.phase = "story";
  state.orbitHintDismissed = false;
  hideOrbitHint();
  state.sliderTouched = false;
  state.colorPicked = false;
  modelEl.cameraControls = true;
  clearSight();
  screens.chapter.dataset.tone = chapter.tone;
  screens.chapter.dataset.taste = "";
  titleEl.textContent = chapter.title;
  if (indexEl) indexEl.textContent = String(index + 1).padStart(2, "0");
  showChapterModel(index);
  setCopy(chapter.story);
  sliderEl.hidden = true;
  continueEl.classList.remove("is-idle", "is-ready");
  continueEl.setAttribute("aria-disabled", "false");
  if (index < TASTE_CHAPTER) hideSheetForDrop();
  else showSheetAfterDrop();
  const motion = index < TASTE_CHAPTER ? dropModelIn() : Promise.resolve();
  showScreen("chapter");
  if (index === 0) prefetchChapterModels();
  if (index === 1) prefetchCupModels();
  if (index === 2) prefetchSightModel();
  if (index === TASTE_CHAPTER) {
    warmTaste();
    warmSmell();
  }
  if (index === SMELL_CHAPTER) warmTower();
  syncStorySpin(true);
  return motion.then(() => {
    resetTurntable(modelEl);
    frameChapterCamera(index);
    syncStorySpin();
  });
}

function prefetchChapterModels() {
  if (prefetchChapterModels.started) return;
  prefetchChapterModels.started = true;
  fetch(CHAPTER_MODELS[1]).catch(() => {});
  fetch(ROCK_LIVELY).catch(() => {});
}

function prefetchSightModel() {
  if (prefetchSightModel.started) return;
  prefetchSightModel.started = true;
  fetch(CHAPTER_MODELS[3]).catch(() => {});
}

function prefetchCupModels() {
  if (prefetchCupModels.started) return;
  prefetchCupModels.started = true;
  fetch(CHAPTER_MODELS[2]).catch(() => {});
  fetch(CUP_LIGHT).catch(() => {});
}

function hideSheetForDrop() {
  screens.chapter.classList.add("is-dropping");
}

function showSheetAfterDrop() {
  screens.chapter.classList.remove("is-dropping");
}

function revealModel() {
  showSheetAfterDrop();
  if (!CHAPTER_MODELS[state.chapter]) {
    modelEl.hidden = true;
    livelyEl.hidden = true;
    return Promise.resolve();
  }
  clearModelMotion();
  modelEl.style.visibility = "";
  modelEl.style.opacity = "0";
  const show = () => {
    if (modelEl.dataset.pending === "1") return;
    modelEl.style.opacity = "";
    syncRockLook();
  };
  if (modelEl.dataset.pending === "1" || !modelEl.loaded) {
    modelEl.addEventListener("load", () => requestAnimationFrame(show), { once: true });
  } else {
    show();
  }
  return Promise.resolve();
}

function showAsk() {
  const chapter = guideChapter(state.chapter);
  state.phase = "ask";
  state.sliderTouched = false;
  state.colorPicked = false;
  titleEl.textContent = chapter.title;
  setCopy(chapter.question);
  clearSight();
  if (state.chapter === SIGHT_CHAPTER) {
    showColorPick();
    return;
  }
  leftEl.textContent = chapter.left;
  rightEl.textContent = chapter.right;
  rangeEl.value = String(SLIDER_START);
  rangeEl.setAttribute(
    "aria-label",
    `${chapter.left}에서 ${chapter.right} 사이`
  );
  sliderEl.hidden = false;
  continueEl.classList.remove("is-ready");
  continueEl.classList.add("is-idle");
  continueEl.setAttribute("aria-disabled", "true");
  stopTasteLoop();
  stopSmellLoop();
  syncChapterObject();
  syncStorySpin();
  showOrbitHint(state.chapter);
}

function clearSight() {
  screens.chapter.dataset.sight = "";
  colorPickEl.hidden = true;
  sliderEl.classList.remove("is-brightness");
  rangeEl.style.removeProperty("--bright-light");
  rangeEl.style.removeProperty("--bright-dark");
}

function showColorPick() {
  state.phase = "color";
  screens.chapter.dataset.sight = "color";
  sliderEl.hidden = true;
  colorPickEl.hidden = false;
  drawColorWheel();
  const [hue, sat, value] = rgbToHsv(...colorAtAngle(hueToWheelAngle(sight.hue), 1, WHEEL_RING_VALUE));
  sight.hue = hue;
  sight.sat = sat;
  sight.pickValue = value;
  placeColorMarker(sight.hue);
  showSelectedColor();
  syncSightColor();
  continueEl.classList.remove("is-ready");
  continueEl.classList.add("is-idle");
  continueEl.setAttribute("aria-disabled", "true");
  hideOrbitHint();
  lockSightColorFrame();
}

function showBrightness() {
  state.phase = "brightness";
  state.sliderTouched = false;
  state.orbitHintDismissed = false;
  screens.chapter.dataset.sight = "brightness";
  colorPickEl.hidden = true;
  sliderEl.hidden = false;
  sliderEl.classList.add("is-brightness");
  rangeEl.value = "23";
  rangeEl.setAttribute("aria-label", "찻잎 색의 밝기");
  syncBrightness();
  continueEl.classList.remove("is-ready");
  continueEl.classList.add("is-idle");
  continueEl.setAttribute("aria-disabled", "true");
  syncStorySpin();
  modelEl.cameraControls = true;
  frameChapterCamera(SIGHT_CHAPTER);
  showOrbitHint(SIGHT_CHAPTER);
}

function hsvToRgb(hue, sat, value) {
  const chroma = value * sat;
  const section = ((hue % 360) + 360) % 360 / 60;
  const x = chroma * (1 - Math.abs((section % 2) - 1));
  const tone = [
    [chroma, x, 0],
    [x, chroma, 0],
    [0, chroma, x],
    [0, x, chroma],
    [x, 0, chroma],
    [chroma, 0, x],
  ][Math.min(5, Math.floor(section))];
  const match = value - chroma;
  return tone.map((channel) => Math.round((channel + match) * 255));
}

const WHEEL_GAP_START = 140;
const WHEEL_GAP_END = 350;
const WHEEL_KEPT = 360 - (WHEEL_GAP_END - WHEEL_GAP_START);
const WHEEL_RING_INNER = 0.7;
const WHEEL_RING_VALUE = 0.82;
const BRIGHT_VALUE_MAX = 0.82;
const BRIGHT_VALUE_MIN = 0.4;
const WHEEL_BLEND = 22;

function wheelSeam() {
  return (WHEEL_GAP_START / WHEEL_KEPT) * 360;
}

const WHEEL_HUE_STOPS = [0, 15, 45, 60, 100, WHEEL_GAP_START];
const WHEEL_SPAN_STOPS = [0, 0.17, 0.38, 0.58, 0.79, 1];

function spanToHue(span) {
  for (let i = 1; i < WHEEL_SPAN_STOPS.length; i += 1) {
    if (span <= WHEEL_SPAN_STOPS[i]) {
      const part = (span - WHEEL_SPAN_STOPS[i - 1]) / (WHEEL_SPAN_STOPS[i] - WHEEL_SPAN_STOPS[i - 1]);
      return WHEEL_HUE_STOPS[i - 1] + part * (WHEEL_HUE_STOPS[i] - WHEEL_HUE_STOPS[i - 1]);
    }
  }
  return WHEEL_GAP_START;
}

function hueToSpan(hue) {
  for (let i = 1; i < WHEEL_HUE_STOPS.length; i += 1) {
    if (hue <= WHEEL_HUE_STOPS[i]) {
      const part = (hue - WHEEL_HUE_STOPS[i - 1]) / (WHEEL_HUE_STOPS[i] - WHEEL_HUE_STOPS[i - 1]);
      return WHEEL_SPAN_STOPS[i - 1] + part * (WHEEL_SPAN_STOPS[i] - WHEEL_SPAN_STOPS[i - 1]);
    }
  }
  return 1;
}

function wheelAngleToHue(angle) {
  const turn = ((angle % 360) + 360) % 360;
  const warm = wheelSeam();
  if (turn <= warm) return spanToHue(turn / warm);
  return WHEEL_GAP_END + ((turn - warm) / (360 - warm)) * (360 - WHEEL_GAP_END);
}

function hsvUnit(hue, sat, value) {
  return hsvToRgb(hue, sat, value).map((channel) => channel / 255);
}

function rgbToHsv(red, green, blue) {
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  let hue = 0;
  if (delta !== 0) {
    if (max === red) hue = ((green - blue) / delta) % 6;
    else if (max === green) hue = (blue - red) / delta + 2;
    else hue = (red - green) / delta + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  return [hue, max === 0 ? 0 : delta / max, max];
}

function srgbToLinear(channel) {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function linearToSrgb(channel) {
  const value = Math.min(1, Math.max(0, channel));
  return value <= 0.0031308 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055;
}

function rgbToOklab(red, green, blue) {
  const lr = srgbToLinear(red);
  const lg = srgbToLinear(green);
  const lb = srgbToLinear(blue);
  const l = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb;
  const m = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb;
  const s = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb;
  const lRoot = Math.cbrt(l);
  const mRoot = Math.cbrt(m);
  const sRoot = Math.cbrt(s);
  return [
    0.2104542553 * lRoot + 0.793617785 * mRoot - 0.0040720468 * sRoot,
    1.9779984951 * lRoot - 2.428592205 * mRoot + 0.4505937099 * sRoot,
    0.0259040371 * lRoot + 0.7827717662 * mRoot - 0.808675766 * sRoot,
  ];
}

function oklabToRgb(light, a, b) {
  const lRoot = light + 0.3963377774 * a + 0.2158037573 * b;
  const mRoot = light - 0.1055613458 * a - 0.0638541728 * b;
  const sRoot = light - 0.0894841775 * a - 1.291485548 * b;
  const l = lRoot ** 3;
  const m = mRoot ** 3;
  const s = sRoot ** 3;
  return [
    linearToSrgb(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    linearToSrgb(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    linearToSrgb(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

function hardWheelColor(angle, sat, value) {
  return hsvUnit(wheelAngleToHue(angle), sat, value);
}

function colorAtAngle(angle, sat, value) {
  const turn = ((angle % 360) + 360) % 360;
  const tone = value == null ? 1 : value;
  const seam = wheelSeam();
  const delta = ((turn - seam + 540) % 360) - 180;
  if (Math.abs(delta) >= WHEEL_BLEND) return hardWheelColor(turn, sat, tone);
  const sigma = WHEEL_BLEND * 0.5;
  let light = 0;
  let a = 0;
  let b = 0;
  let weightSum = 0;
  for (let offset = -WHEEL_BLEND; offset <= WHEEL_BLEND; offset += 1) {
    const weight = Math.exp(-(offset * offset) / (2 * sigma * sigma));
    const [red, green, blue] = hardWheelColor(turn + offset, sat, tone);
    const [sampleLight, sampleA, sampleB] = rgbToOklab(red, green, blue);
    light += sampleLight * weight;
    a += sampleA * weight;
    b += sampleB * weight;
    weightSum += weight;
  }
  return oklabToRgb(light / weightSum, a / weightSum, b / weightSum);
}

function hueToWheelAngle(hue) {
  const turn = ((hue % 360) + 360) % 360;
  const warm = (WHEEL_GAP_START / WHEEL_KEPT) * 360;
  if (turn <= WHEEL_GAP_START) return hueToSpan(turn) * warm;
  if (turn >= WHEEL_GAP_END) {
    return warm + ((turn - WHEEL_GAP_END) / (360 - WHEEL_GAP_END)) * (360 - warm);
  }
  return warm;
}

function keptHue(hue) {
  const turn = ((hue % 360) + 360) % 360;
  if (turn > WHEEL_GAP_START && turn < WHEEL_GAP_END) {
    return turn - WHEEL_GAP_START < WHEEL_GAP_END - turn ? WHEEL_GAP_START : WHEEL_GAP_END;
  }
  return turn;
}

function drawColorWheel() {
  if (colorWheelEl.dataset.drawn === "1") return;
  const size = colorWheelEl.width;
  const context = colorWheelEl.getContext("2d", { willReadFrequently: false });
  const image = context.createImageData(size, size);
  const center = size / 2;
  const outer = center - 1;
  const inner = outer * WHEEL_RING_INNER;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const dx = x - center;
      const dy = y - center;
      const dist = Math.hypot(dx, dy);
      if (dist < inner || dist > outer) continue;
      const index = (y * size + x) * 4;
      const [red, green, blue] = colorAtAngle((Math.atan2(dy, dx) * 180) / Math.PI, 1, WHEEL_RING_VALUE)
        .map((channel) => Math.round(channel * 255));
      image.data[index] = red;
      image.data[index + 1] = green;
      image.data[index + 2] = blue;
      image.data[index + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  colorWheelEl.dataset.drawn = "1";
}

function ringMarkerRadius(size) {
  return ((1 + WHEEL_RING_INNER) / 2) * (size / 2);
}

function showSelectedColor() {
  const [red, green, blue] = hsvToRgb(sight.hue, sight.sat, sight.pickValue || 1);
  colorSelectedEl.style.background = `rgb(${red}, ${green}, ${blue})`;
}

function placeColorMarker(hue, angle) {
  const size = colorWheelEl.clientWidth || 371;
  const markerAngle = angle == null ? (hueToWheelAngle(hue) * Math.PI) / 180 : angle;
  const radius = ringMarkerRadius(size);
  colorMarkerEl.style.left = `${size / 2 + Math.cos(markerAngle) * radius}px`;
  colorMarkerEl.style.top = `${size / 2 + Math.sin(markerAngle) * radius}px`;
}

function unblendedAngle(angle) {
  const turn = ((angle % 360) + 360) % 360;
  const seam = wheelSeam();
  const delta = ((turn - seam + 540) % 360) - 180;
  if (Math.abs(delta) >= WHEEL_BLEND) return turn;
  return delta < 0 ? seam - WHEEL_BLEND : (seam + WHEEL_BLEND) % 360;
}

function pickSightColor(event) {
  const rect = colorWheelEl.getBoundingClientRect();
  const size = colorWheelEl.clientWidth || 371;
  const scale = size / rect.width;
  const dx = (event.clientX - rect.left) * scale - size / 2;
  const dy = (event.clientY - rect.top) * scale - size / 2;
  const angle = (unblendedAngle((Math.atan2(dy, dx) * 180) / Math.PI) * Math.PI) / 180;
  const [hue, sat, value] = rgbToHsv(...colorAtAngle((angle * 180) / Math.PI, 1, WHEEL_RING_VALUE));
  sight.hue = hue;
  sight.sat = sat;
  sight.pickValue = value;
  placeColorMarker(sight.hue, angle);
  showSelectedColor();
  syncSightColor();
  state.colorPicked = true;
  continueEl.classList.remove("is-idle");
  continueEl.classList.add("is-ready");
  continueEl.setAttribute("aria-disabled", "false");
}

function syncBrightness() {
  const amount = Number(rangeEl.value) / 100;
  sight.value = BRIGHT_VALUE_MAX - amount * (BRIGHT_VALUE_MAX - BRIGHT_VALUE_MIN);
  const light = hsvToRgb(sight.hue, sight.sat, BRIGHT_VALUE_MAX);
  const dark = hsvToRgb(sight.hue, sight.sat, BRIGHT_VALUE_MIN);
  rangeEl.style.setProperty("--bright-light", `rgb(${light.join(",")})`);
  rangeEl.style.setProperty("--bright-dark", `rgb(${dark.join(",")})`);
  syncSightColor();
}

const SIGHT_BROWN = [0.85, 0.28, 0.1];
const sightHueUniforms = {
  shift: { value: 0 },
  hue: { value: 0 },
  sat: { value: 0 },
  value: { value: 1 },
};

function syncSightColor() {
  if (state.chapter !== SIGHT_CHAPTER || !modelEl.model) return;
  ensureSightHue();
  const material = modelEl.model.materials[0];
  if (!material) return;
  const pbr = material.pbrMetallicRoughness;
  const tinting = state.phase === "color" || state.phase === "brightness";
  sightHueUniforms.shift.value = tinting ? 1 : 0;
  if (!tinting) {
    pbr.setBaseColorFactor([...SIGHT_BROWN, 1]);
  } else {
    pbr.setBaseColorFactor([1, 1, 1, 1]);
    sightHueUniforms.hue.value = keptHue(sight.hue) / 360;
    sightHueUniforms.sat.value = sight.sat;
    sightHueUniforms.value.value = state.phase === "brightness" ? sight.value : (sight.pickValue || WHEEL_RING_VALUE);
  }
  const scene = viewerScene(modelEl);
  if (scene && typeof scene.queueRender === "function") scene.queueRender();
}

const SIGHT_HUE_SHADER = `
vec3 sightRgbToHsv(vec3 c) {
  vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  float e = 1.0e-10;
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}
vec3 sightHsvToRgb(vec3 c) {
  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}
`;

function installSightHue(material) {
  if (!material || String(material.onBeforeCompile).includes("uLeafHue")) {
    if (material) material.userData.sightHue = true;
    return;
  }
  material.userData.sightHue = true;
  const previous = material.onBeforeCompile;
  material.onBeforeCompile = (shader) => {
    if (typeof previous === "function") previous(shader);
    shader.uniforms.uLeafShift = sightHueUniforms.shift;
    shader.uniforms.uLeafHue = sightHueUniforms.hue;
    shader.uniforms.uLeafSat = sightHueUniforms.sat;
    shader.uniforms.uLeafValue = sightHueUniforms.value;
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uLeafShift;
        uniform float uLeafHue;
        uniform float uLeafSat;
        uniform float uLeafValue;
        ${SIGHT_HUE_SHADER}`
      )
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        if (uLeafShift > 0.5) {
          vec3 sightSrgb = pow(max(diffuseColor.rgb, vec3(0.0)), vec3(0.454545));
          vec3 sightHsv = sightRgbToHsv(sightSrgb);
          sightHsv.x = uLeafHue;
          sightHsv.y = uLeafSat;
          sightHsv.z = clamp(sightHsv.z * uLeafValue, 0.0, 1.0);
          diffuseColor.rgb = pow(sightHsvToRgb(sightHsv), vec3(2.2));
        }`
      );
  };
  const previousKey = material.customProgramCacheKey;
  material.customProgramCacheKey = function sightHueCacheKey() {
    const base = typeof previousKey === "function" ? previousKey.call(this) : "sight";
    return `${base}-hue`;
  };
  material.needsUpdate = true;
}

function ensureSightHue() {
  const material = sightLeafMaterial();
  if (!material) return;
  installSightHue(material);
}

const SIGHT_HEIGHT = "asset/image/04-height.png?v=curl";
let sightHeight = null;

function sightLeafMaterial() {
  const scene = viewerScene(modelEl);
  let material = null;
  if (!scene || typeof scene.traverse !== "function") return null;
  scene.traverse((node) => {
    if (node.isMesh && node.material && node.material.name === "Forest Plant Leaves") {
      material = node.material;
    }
  });
  return material;
}

function applySightSurface() {
  if (state.chapter !== SIGHT_CHAPTER) return;
  const material = sightLeafMaterial();
  if (!material) return;
  if (material.normalMap) {
    material.normalMap.channel = 1;
    material.normalMap.colorSpace = "";
    material.normalMap.needsUpdate = true;
  }
  if (material.normalScale) material.normalScale.set(2.4, -2.4);
  installSightHue(material);
  syncSightColor();
  if (!sightHeight) sightHeight = modelEl.createTexture(SIGHT_HEIGHT);
  sightHeight.then((texture) => {
    if (state.chapter !== SIGHT_CHAPTER) return;
    const symbols = Object.getOwnPropertySymbols(texture);
    const set = texture[symbols.find((symbol) => String(symbol) === "Symbol(correlatedObjects)")];
    const map = set ? [...set][0] : null;
    const current = sightLeafMaterial();
    if (!map || !current) return;
    map.channel = 1;
    map.colorSpace = "";
    map.flipY = false;
    map.needsUpdate = true;
    current.displacementMap = map;
    current.displacementScale = 0.07;
    current.displacementBias = -0.02;
    current.roughnessMap = null;
    current.roughness = 0.72;
    current.metalness = 0;
    current.specularIntensity = 0.2;
    current.envMapIntensity = 0.55;
    current.needsUpdate = true;
    const scene = viewerScene(modelEl);
    if (scene && typeof scene.queueRender === "function") scene.queueRender();
  }).catch(() => {});
}

const tasteStageEl = document.querySelector("#taste-stage");
const tasteDropEl = document.querySelector("#taste-drop");
const tasteFrameEl = document.querySelector("#taste-frame");
const TASTE_FRAMES = 101;
const tasteImages = [];

function tasteFrameSrc(index) {
  return `asset/video/taste/${String(index).padStart(3, "0")}.jpg?v=fab`;
}

function tastePickIndex(value) {
  const ratio = Math.min(Math.max(Number(value) / 100, 0), 1);
  return Math.round(ratio * (TASTE_FRAMES - 1));
}

function tasteCutSrc(index) {
  return `asset/video/taste-cut/${String(index).padStart(3, "0")}.png?v=nuki`;
}

function tastePickSrc(value) {
  return tasteCutSrc(tastePickIndex(value));
}

const SMELL_CUT_FRAMES = 101;

function smellCutSrc(index) {
  return `asset/video/smell-cut/${String(index).padStart(3, "0")}.png?v=nuki`;
}

function smellPickIndex(value) {
  const ratio = Math.min(Math.max(Number(value) / 100, 0), 1);
  return Math.round(ratio * (SMELL_CUT_FRAMES - 1));
}

function smellPickSrc(value) {
  return smellCutSrc(smellPickIndex(value));
}

function setFinishSmell(src) {
  if (finishSmellEl && src) finishSmellEl.src = src;
}

function tasteFrameIndex() {
  return tastePickIndex(rangeEl.value);
}

function showTasteFrame(index) {
  if (!tasteFrameEl) return;
  const frame = Math.min(Math.max(index, 0), TASTE_FRAMES - 1);
  if (tasteFrameEl.dataset.frame === String(frame) && tasteFrameEl.getAttribute("src")) return;
  tasteFrameEl.dataset.frame = String(frame);
  const ready = tasteImages[frame];
  tasteFrameEl.src = ready && ready.complete && ready.naturalWidth ? ready.src : tasteFrameSrc(frame);
}

function syncTasteVideo() {
  if (state.chapter !== TASTE_CHAPTER || !tasteFrameEl) return;
  if (tasteLoopTimer) return;
  showTasteFrame(tasteFrameIndex());
}

let tasteLoopTimer = 0;
let tasteLoopFrame = 0;
const TASTE_LOOP_MS = 71;

function shouldTasteLoop() {
  return state.screen === "chapter" && state.chapter === TASTE_CHAPTER && state.phase === "story";
}

function stopTasteLoop() {
  window.clearInterval(tasteLoopTimer);
  tasteLoopTimer = 0;
}

function startTasteLoop() {
  stopTasteLoop();
  if (!shouldTasteLoop()) return;
  tasteLoopFrame = 0;
  showTasteFrame(tasteLoopFrame);
  tasteLoopTimer = window.setInterval(() => {
    if (!shouldTasteLoop()) {
      stopTasteLoop();
      return;
    }
    tasteLoopFrame = (tasteLoopFrame + 1) % TASTE_FRAMES;
    showTasteFrame(tasteLoopFrame);
  }, TASTE_LOOP_MS);
}

function warmTaste() {
  if (tasteImages.length === TASTE_FRAMES) return;
  for (let index = 0; index < TASTE_FRAMES; index += 1) {
    const image = new Image();
    image.src = tasteFrameSrc(index);
    tasteImages[index] = image;
  }
}

function clearTasteMotion() {
  if (!tasteDropEl) return;
  tasteDropEl.classList.remove("is-above", "is-drop-in", "is-drop-out");
}

function enterTaste() {
  modelEl.hidden = true;
  livelyEl.hidden = true;
  tasteStageEl.hidden = false;
  tasteStageEl.classList.add("is-on");
  tasteStageEl.style.opacity = "";
  clearTasteMotion();
  rangeEl.value = String(SLIDER_START);
  warmTaste();
  if (state.phase === "story") startTasteLoop();
  else syncTasteVideo();
}

function leaveTaste() {
  stopTasteLoop();
  clearTasteMotion();
  tasteStageEl.classList.remove("is-on");
  tasteStageEl.style.opacity = "";
  tasteStageEl.hidden = true;
}

function dropTasteOut() {
  stopTasteLoop();
  hideSheetForDrop();
  clearTasteMotion();
  if (tasteDropEl) void tasteDropEl.offsetWidth;
  if (tasteDropEl) tasteDropEl.classList.add("is-drop-out");
  return new Promise((resolve) => {
    if (!tasteDropEl) {
      resolve();
      return;
    }
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      tasteDropEl.removeEventListener("animationend", done);
      window.clearTimeout(timer);
      resolve();
    };
    const done = (event) => {
      if (event.animationName !== "taste-drop-out") return;
      finish();
    };
    const timer = window.setTimeout(finish, 1000);
    tasteDropEl.addEventListener("animationend", done);
  });
}

const smokeStageEl = document.querySelector("#smoke-stage");
const smellVideoEl = document.querySelector("#smell-video");
const smellCanvasEl = document.querySelector("#smell-canvas");
const SMELL_SRC = "asset/video/aaa.mp4?v=1";
const SMELL_LOOP_END = 2;
const SMELL_LOOP_FPS = 30;
let smellPaintFrame = 0;
let smellCtx = null;
let smellFrames = [];
let smellFrameIndex = 0;
let smellFrameDir = 1;
let smellLastTick = 0;
let smellLastCapture = -1;
let smellCapturing = false;

function shouldSmellLoop() {
  return state.chapter === SMELL_CHAPTER && state.phase === "story";
}

function smellLoopEnd() {
  const duration = smellVideoEl && smellVideoEl.duration;
  if (!duration || !Number.isFinite(duration) || duration <= 0) return SMELL_LOOP_END;
  return Math.min(SMELL_LOOP_END, Math.max(duration - 0.04, 0));
}

let smellSeekToken = 0;

function smellSourceCrop() {
  const width = smellVideoEl.videoWidth || 834;
  const height = smellVideoEl.videoHeight || 1194;
  const side = Math.min(width, height);
  return {
    sx: Math.round((width - side) / 2),
    sy: Math.round((height - side) / 2),
    side,
  };
}

function ensureSmellCtx() {
  if (smellCtx) return smellCtx;
  if (!smellCanvasEl) return null;
  smellCtx = smellCanvasEl.getContext("2d", { alpha: false }) || smellCanvasEl.getContext("2d");
  return smellCtx;
}

function paintSmellFrame() {
  if (!smellCanvasEl || !smellVideoEl || smellVideoEl.readyState < 2) return;
  const ctx = ensureSmellCtx();
  if (!ctx) return;
  const { sx, sy, side } = smellSourceCrop();
  ctx.drawImage(smellVideoEl, sx, sy, side, side, 0, 0, 834, 834);
}

function drawSmellBuffer() {
  const frame = smellFrames[smellFrameIndex];
  const ctx = ensureSmellCtx();
  if (!ctx || !frame) return;
  ctx.putImageData(frame, 0, 0);
}

function captureSmellFrame() {
  if (!smellVideoEl || smellVideoEl.readyState < 2) return false;
  const ctx = ensureSmellCtx();
  if (!ctx) return false;
  const { sx, sy, side } = smellSourceCrop();
  ctx.drawImage(smellVideoEl, sx, sy, side, side, 0, 0, 834, 834);
  smellFrames.push(ctx.getImageData(0, 0, 834, 834));
  return true;
}

function trimSmellFrames() {
  if (smellFrames.length < 10) return;
  smellFrames = smellFrames.slice(3, -1);
}

function stopSmellPaint() {
  if (smellPaintFrame) cancelAnimationFrame(smellPaintFrame);
  smellPaintFrame = 0;
  smellCapturing = false;
}

function smellFrameMs() {
  return (smellLoopEnd() * 1000) / Math.max(smellFrames.length - 1, 1);
}

function stepSmellBuffer() {
  const last = smellFrames.length - 1;
  smellFrameIndex += smellFrameDir;
  if (smellFrameIndex >= last) {
    smellFrameIndex = last;
    smellFrameDir = -1;
  } else if (smellFrameIndex <= 0) {
    smellFrameIndex = 0;
    smellFrameDir = 1;
  }
}

function tickSmellBuffer(now) {
  if (!shouldSmellLoop()) {
    smellPaintFrame = 0;
    return;
  }
  if (!smellLastTick) smellLastTick = now;
  const step = smellFrameMs();
  if (now - smellLastTick >= step) {
    smellLastTick = now;
    stepSmellBuffer();
    drawSmellBuffer();
  }
  smellPaintFrame = requestAnimationFrame(tickSmellBuffer);
}

function startSmellBufferLoop(fromEnd) {
  if (!shouldSmellLoop() || smellFrames.length < 2) return;
  stopSmellPaint();
  if (smellVideoEl) smellVideoEl.pause();
  smellFrameIndex = fromEnd ? smellFrames.length - 1 : 0;
  smellFrameDir = fromEnd ? -1 : 1;
  smellLastTick = 0;
  drawSmellBuffer();
  smellPaintFrame = requestAnimationFrame(tickSmellBuffer);
}

function watchSmellCapture(token) {
  if (token !== smellSeekToken || !shouldSmellLoop() || !smellCapturing) return;
  const time = smellVideoEl.currentTime;
  const end = smellLoopEnd();
  if (time >= 0.12 && (time - smellLastCapture >= 1 / SMELL_LOOP_FPS - 0.004 || smellLastCapture < 0)) {
    smellLastCapture = time;
    captureSmellFrame();
  }
  paintSmellFrame();
  if (time >= end) {
    smellVideoEl.pause();
    smellCapturing = false;
    trimSmellFrames();
    startSmellBufferLoop(true);
    return;
  }
  if (typeof smellVideoEl.requestVideoFrameCallback === "function") {
    smellVideoEl.requestVideoFrameCallback(() => watchSmellCapture(token));
    return;
  }
  smellPaintFrame = requestAnimationFrame(() => watchSmellCapture(token));
}

function stopSmellLoop() {
  smellSeekToken += 1;
  stopSmellPaint();
  smellLastTick = 0;
  if (!smellVideoEl) return;
  smellVideoEl.loop = false;
  smellVideoEl.autoplay = false;
  smellVideoEl.pause();
  if (state.chapter === SMELL_CHAPTER) {
    if (smellFrames.length) drawSmellBuffer();
    else paintSmellFrame();
  }
}

function startSmellLoop() {
  if (!smellVideoEl || !shouldSmellLoop()) return;
  const token = ++smellSeekToken;
  smellVideoEl.loop = false;
  smellVideoEl.autoplay = false;
  if (smellFrames.length >= 2) {
    startSmellBufferLoop(false);
    return;
  }
  const begin = () => {
    if (token !== smellSeekToken || !shouldSmellLoop()) return;
    smellFrames = [];
    smellLastCapture = -1;
    smellCapturing = true;
    smellVideoEl.pause();
    const play = () => {
      if (token !== smellSeekToken || !shouldSmellLoop()) return;
      smellVideoEl.play().then(() => watchSmellCapture(token)).catch(() => {
        smellCapturing = false;
        paintSmellFrame();
      });
    };
    if (Math.abs(smellVideoEl.currentTime) > 0.02) {
      smellVideoEl.addEventListener("seeked", play, { once: true });
      smellVideoEl.currentTime = 0;
      return;
    }
    play();
  };
  if (smellVideoEl.readyState >= 1) begin();
  else smellVideoEl.addEventListener("loadedmetadata", begin, { once: true });
}

const SMELL_FRAMES = 101;
const smellImages = [];

function smellFrameSrc(index) {
  return `asset/video/smell/${String(index).padStart(3, "0")}.jpg?v=1`;
}

function warmSmellFrames() {
  if (smellImages.length === SMELL_FRAMES) return;
  for (let index = 0; index < SMELL_FRAMES; index += 1) {
    const image = new Image();
    image.src = smellFrameSrc(index);
    smellImages[index] = image;
  }
}

function smellSlideIndex(value) {
  const ratio = Math.min(Math.max(Number(value) / 100, 0), 1);
  return Math.round(ratio * (SMELL_FRAMES - 1));
}

function syncSmellVideo() {
  if (state.chapter !== SMELL_CHAPTER) return;
  if (shouldSmellLoop()) return;
  const token = ++smellSeekToken;
  stopSmellPaint();
  if (smellVideoEl) {
    smellVideoEl.loop = false;
    smellVideoEl.pause();
  }
  warmSmellFrames();
  const image = smellImages[smellSlideIndex(rangeEl.value)];
  const draw = () => {
    if (token !== smellSeekToken || !image.naturalWidth) return;
    const ctx = ensureSmellCtx();
    if (ctx) ctx.drawImage(image, 0, 0, 834, 834);
  };
  if (image.complete && image.naturalWidth) draw();
  else image.addEventListener("load", draw, { once: true });
}

function warmSmell() {
  warmSmellFrames();
  if (!smellVideoEl) return;
  if (!smellVideoEl.getAttribute("src")) smellVideoEl.src = SMELL_SRC;
  smellVideoEl.preload = "auto";
  if (smellVideoEl.readyState >= 1) return;
  try {
    smellVideoEl.load();
  } catch (error) {}
}

function enterSmell() {
  modelEl.hidden = true;
  livelyEl.hidden = true;
  smokeStageEl.hidden = false;
  smokeStageEl.classList.remove("is-above", "is-drop-in", "is-drop-out");
  smokeStageEl.classList.add("is-on");
  smokeStageEl.style.height = "";
  smokeStageEl.style.opacity = "";
  rangeEl.value = String(SLIDER_START);
  warmSmell();
  if (state.phase === "story") startSmellLoop();
  else syncSmellVideo();
}

function leaveSmell() {
  stopSmellLoop();
  if (!smokeStageEl) return;
  smokeStageEl.classList.remove("is-on", "is-above", "is-drop-in", "is-drop-out");
  smokeStageEl.style.opacity = "";
  smokeStageEl.hidden = true;
}

if (smellVideoEl) {
  smellVideoEl.addEventListener("loadedmetadata", () => {
    if (state.chapter === SMELL_CHAPTER && !shouldSmellLoop()) syncSmellVideo();
  });
}

function showChapterModel(index) {
  if (index === TASTE_CHAPTER) {
    leaveSmell();
    enterTaste();
    return;
  }
  if (index === SMELL_CHAPTER) {
    leaveTaste();
    enterSmell();
    return;
  }
  leaveTaste();
  leaveSmell();
  const src = CHAPTER_MODELS[index];
  modelEl.exposure = index === SIGHT_CHAPTER ? 1.35 : 1.05;
  modelEl.hidden = !src;
  if (!src) return;
  const current = modelEl.src.split("/").pop();
  const next = src.split("/").pop();
  if (current !== next) {
    modelEl.dataset.pending = "1";
    modelEl.src = src;
    modelEl.alt = index === 0 ? "다포" : index === 1 ? "돌" : index === 2 ? "백자" : "찻잎";
  } else if (modelEl.loaded) {
    frameChapterCamera(index);
    applySightSurface();
  }
  if (index <= 2) rangeEl.value = String(chapterSliderStart(index));
  syncChapterObject();
}

function orbitRadius(orbit) {
  const match = String(orbit).match(/([\d.]+)\s*m/);
  return match ? Number(match[1]) : 3.1;
}

function chapterOrbit(index) {
  if (index === 0) return CLOTH_ORBIT;
  if (index === 2) return CUP_ORBIT;
  if (index === 3) {
    if (state.phase === "color") return SIGHT_COLOR_ORBIT;
    return SIGHT_ORBIT;
  }
  if (index === TASTE_CHAPTER) return TASTE_ORBIT;
  return ROCK_ORBIT;
}

function chapterClosest(index) {
  if (index === 0) return CLOTH_MIN_RADIUS;
  if (index === 2) return CUP_MIN_RADIUS;
  if (index === 3) {
    if (state.phase === "color") return SIGHT_COLOR_MIN_RADIUS;
    return SIGHT_MIN_RADIUS;
  }
  if (index === TASTE_CHAPTER) return TASTE_MIN_RADIUS;
  return ROCK_MIN_RADIUS;
}

function farthestRadius(orbit) {
  return Math.round((orbitRadius(orbit) / 0.7) * 100) / 100;
}

function resetTurntable(viewer) {
  const scene = viewerScene(viewer);
  if (!scene) return;
  if ("turntableRotation" in scene) scene.turntableRotation = 0;
  if ("yaw" in scene) scene.yaw = 0;
  if (scene.rotation) scene.rotation.y = 0;
  if (scene.pivot && scene.pivot.rotation) scene.pivot.rotation.y = 0;
  if (typeof scene.jumpToGoal === "function") scene.jumpToGoal();
  if (typeof scene.queueRender === "function") scene.queueRender();
}

function lockSightColorFrame() {
  syncStorySpin(true);
  modelEl.autoRotate = false;
  modelEl.rotationPerSecond = "0deg";
  modelEl.cameraControls = false;
  modelEl.interpolationDecay = 1;
  resetTurntable(modelEl);
  setZoomLimits(modelEl, SIGHT_COLOR_MIN_RADIUS, farthestRadius(SIGHT_COLOR_ORBIT));
  modelEl.cameraTarget = SIGHT_COLOR_TARGET;
  setOrbit(modelEl, SIGHT_COLOR_ORBIT, true);
  requestAnimationFrame(() => {
    if (state.phase !== "color") return;
    resetTurntable(modelEl);
    modelEl.cameraTarget = SIGHT_COLOR_TARGET;
    setOrbit(modelEl, SIGHT_COLOR_ORBIT, true);
  });
}

function frameChapterCamera(index) {
  if (index === SIGHT_CHAPTER && state.phase === "color") {
    lockSightColorFrame();
    return;
  }
  modelEl.interpolationDecay = 1;
  resetTurntable(modelEl);
  resetTurntable(livelyEl);
  const orbit = chapterOrbit(index);
  const closest = chapterClosest(index);
  setZoomLimits(modelEl, closest, farthestRadius(orbit));
  setZoomLimits(livelyEl, closest, farthestRadius(orbit));
  modelEl.cameraTarget = "auto";
  livelyEl.cameraTarget = "auto";
  setOrbit(modelEl, orbit, true);
  syncRockCamera(true);
  refreshClothShadow();
  requestAnimationFrame(() => {
    if (state.chapter !== index) return;
    modelEl.interpolationDecay = 50;
  });
}

function setZoomLimits(viewer, closest, farthest) {
  viewer.minCameraOrbit = `auto auto ${closest}m`;
  viewer.maxCameraOrbit = `auto auto ${farthest}m`;
}

function clearModelMotion() {
  modelEl.classList.remove("is-above", "is-drop-in", "is-drop-out");
  livelyEl.classList.remove("is-above", "is-drop-in", "is-drop-out");
  modelEl.style.opacity = "";
}

function playModelMotion(className) {
  modelEl.classList.remove("is-above", "is-drop-in", "is-drop-out");
  livelyEl.classList.remove("is-above", "is-drop-in", "is-drop-out");
  void modelEl.offsetWidth;
  modelEl.classList.add(className);
  livelyEl.classList.add(className);
}

function dropModelIn() {
  if (state.chapter === TASTE_CHAPTER) {
    showSheetAfterDrop();
    return Promise.resolve();
  }
  if (state.chapter === SMELL_CHAPTER) {
    showSheetAfterDrop();
    return Promise.resolve();
  }
  const chapter = state.chapter;
  const file = CHAPTER_MODELS[chapter].split("/").pop();
  hideSheetForDrop();
  clearModelMotion();
  modelEl.style.visibility = "";
  modelEl.style.opacity = "0";
  syncRockLook();
  return new Promise((resolve) => {
    const start = () => {
      if (state.chapter !== chapter || state.phase !== "story" || modelEl.src.split("/").pop() !== file) {
        modelEl.style.opacity = "";
        showSheetAfterDrop();
        resolve();
        return;
      }
      playModelMotion("is-above");
      modelEl.style.opacity = "1";
      syncRockLook();
      requestAnimationFrame(() => {
        playModelMotion("is-drop-in");
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          modelEl.removeEventListener("animationend", done);
          window.clearTimeout(timer);
          modelEl.classList.remove("is-drop-in");
          livelyEl.classList.remove("is-drop-in");
          showSheetAfterDrop();
          resolve();
        };
        const done = (event) => {
          if (event.animationName !== "model-drop-in") return;
          finish();
        };
        const timer = window.setTimeout(finish, 1200);
        modelEl.addEventListener("animationend", done);
      });
    };
    const needsLoad = modelEl.dataset.pending === "1" || !modelEl.loaded || modelEl.src.split("/").pop() !== file;
    if (!needsLoad) requestAnimationFrame(start);
    else {
      const loaded = () => {
        modelEl.removeEventListener("error", failed);
        modelEl.dataset.pending = "";
        requestAnimationFrame(start);
      };
      const failed = () => {
        modelEl.removeEventListener("load", loaded);
        modelEl.style.opacity = "";
        showSheetAfterDrop();
        resolve();
      };
      modelEl.addEventListener("load", loaded, { once: true });
      modelEl.addEventListener("error", failed, { once: true });
    }
  });
}

function dropModelOut() {
  if (state.chapter === TASTE_CHAPTER) return dropTasteOut();
  if (state.chapter === SMELL_CHAPTER) {
    return Promise.resolve();
  }
  syncStorySpin(true);
  hideSheetForDrop();
  clearModelMotion();
  void modelEl.offsetWidth;
  modelEl.classList.add("is-drop-out");
  livelyEl.classList.add("is-drop-out");
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      modelEl.removeEventListener("animationend", done);
      window.clearTimeout(timer);
      modelEl.style.visibility = "hidden";
      syncRockLook();
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    };
    const done = (event) => {
      if (event.animationName !== "model-drop-out") return;
      finish();
    };
    const timer = window.setTimeout(finish, 1200);
    modelEl.addEventListener("animationend", done);
  });
}

function markSliderTouched() {
  if ((state.phase !== "ask" && state.phase !== "brightness") || state.sliderTouched) return;
  state.sliderTouched = true;
  continueEl.classList.remove("is-idle");
  continueEl.classList.add("is-ready");
  continueEl.setAttribute("aria-disabled", "false");
}

let shadowTimer = 0;

function refreshClothShadow() {
  window.clearTimeout(shadowTimer);
  shadowTimer = window.setTimeout(() => {
    const scene = clothScene();
    if (!scene || typeof scene.updateShadow !== "function") return;
    scene.updateShadow();
    if (typeof scene.queueRender === "function") scene.queueRender();
  }, 200);
}

function setOrbit(viewer, orbit, settle) {
  const snap = () => {
    viewer.cameraOrbit = orbit;
    if (typeof viewer.jumpCameraToGoal === "function") viewer.jumpCameraToGoal();
  };
  snap();
  requestAnimationFrame(() => {
    snap();
    if (settle) requestAnimationFrame(snap);
  });
}
function resetClothCamera() {
  frameChapterCamera(state.chapter);
}

let clampingCamera = false;

function clampZoom() {
  if (clampingCamera || !modelEl.loaded || state.chapter == null) return;
  if (state.phase === "color") return;
  const orbit = modelEl.getCameraOrbit();
  const closest = chapterClosest(state.chapter);
  const farthest = farthestRadius(chapterOrbit(state.chapter));
  let radius = orbit.radius;
  if (radius > farthest) radius = farthest;
  else if (radius < closest) radius = closest;
  else return;
  clampingCamera = true;
  setOrbit(modelEl, `${orbit.theta}rad ${orbit.phi}rad ${radius}m`);
  requestAnimationFrame(() => {
    clampingCamera = false;
  });
}

function clothScene() {
  return viewerScene(modelEl);
}

function viewerScene(viewer) {
  const symbols = Object.getOwnPropertySymbols(viewer);
  const sceneSymbol = symbols.find((symbol) => String(symbol) === "Symbol(scene)");
  return sceneSymbol ? viewer[sceneSymbol] : null;
}

function overlaySrc() {
  if (state.chapter === 1) return ROCK_LIVELY;
  if (state.chapter === 2) return CUP_LIGHT;
  return "";
}

function meshMaterial(viewer) {
  const scene = viewerScene(viewer);
  let material = null;
  const visit = (root) => {
    if (!root || typeof root.traverse !== "function") return;
    root.traverse((node) => {
      if (node.isMesh && node.material) {
        material = Array.isArray(node.material) ? node.material[0] : node.material;
      }
    });
  };
  visit(scene);
  if (!material && scene) visit(scene.model);
  return material;
}

function queueViewerRender(viewer) {
  const scene = viewerScene(viewer);
  if (scene && typeof scene.queueRender === "function") scene.queueRender();
}

function copyMixUv(baseMat, otherMat) {
  const dest = baseMat.userData.mixUv && baseMat.userData.mixUv.value;
  const baseMap = baseMat.map;
  const mixMap = otherMat.map;
  if (!dest || !baseMap || !mixMap || !baseMap.matrix || !mixMap.matrix) return;
  if (typeof baseMap.updateMatrix === "function") baseMap.updateMatrix();
  if (typeof mixMap.updateMatrix === "function") mixMap.updateMatrix();
  dest.copy(mixMap.matrix);
  const inverse = baseMap.matrix.clone();
  if (typeof inverse.invert === "function") {
    inverse.invert();
    dest.multiply(inverse);
  }
}

function installMaterialMix(baseMat, otherMat) {
  if (!baseMat || !otherMat || !otherMat.map) return false;
  if (!baseMat.userData.mixAmount) baseMat.userData.mixAmount = { value: 0 };
  if (!baseMat.userData.mixMap) baseMat.userData.mixMap = { value: otherMat.map };
  else baseMat.userData.mixMap.value = otherMat.map;
  if (!baseMat.userData.mixRough) {
    baseMat.userData.mixRough = { value: otherMat.roughnessMap || otherMat.map };
  } else {
    baseMat.userData.mixRough.value = otherMat.roughnessMap || otherMat.map;
  }
  if (!baseMat.userData.mixUv) {
    const matrix = (otherMat.map && otherMat.map.matrix) || (baseMat.map && baseMat.map.matrix);
    if (!matrix || typeof matrix.clone !== "function") return false;
    const uv = matrix.clone();
    if (typeof uv.identity === "function") uv.identity();
    baseMat.userData.mixUv = { value: uv };
  }
  copyMixUv(baseMat, otherMat);
  if (baseMat.userData.materialMix) return true;
  baseMat.userData.materialMix = true;
  const previous = baseMat.onBeforeCompile;
  baseMat.onBeforeCompile = (shader) => {
    if (typeof previous === "function") previous(shader);
    shader.uniforms.uMix = baseMat.userData.mixAmount;
    shader.uniforms.uMixMap = baseMat.userData.mixMap;
    shader.uniforms.uMixRough = baseMat.userData.mixRough;
    shader.uniforms.uMixUv = baseMat.userData.mixUv;
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uMix;
        uniform sampler2D uMixMap;
        uniform sampler2D uMixRough;
        uniform mat3 uMixUv;`
      )
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        vec2 mixUv = (uMixUv * vec3(vMapUv, 1.0)).xy;
        vec4 mixColor = texture2D(uMixMap, mixUv);
        diffuseColor.rgb = mix(diffuseColor.rgb, mixColor.rgb, uMix);`
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
        float mixRough = texture2D(uMixRough, mixUv).g;
        roughnessFactor = mix(roughnessFactor, mixRough, uMix);`
      );
  };
  const previousKey = baseMat.customProgramCacheKey;
  baseMat.customProgramCacheKey = function materialMixCacheKey() {
    const base = typeof previousKey === "function" ? previousKey.call(this) : "std";
    return `${base}-matmix`;
  };
  baseMat.needsUpdate = true;
  return true;
}

function applyViewerMix(baseViewer, overlayViewer, amount) {
  if (!baseViewer || !overlayViewer || !baseViewer.loaded || !overlayViewer.loaded) return false;
  const baseMat = meshMaterial(baseViewer);
  const otherMat = meshMaterial(overlayViewer);
  if (!installMaterialMix(baseMat, otherMat)) return false;
  baseMat.userData.mixAmount.value = Math.min(Math.max(Number(amount) / 100, 0), 1);
  overlayViewer.style.opacity = "0";
  overlayViewer.setAttribute("aria-hidden", "true");
  queueViewerRender(baseViewer);
  return true;
}

function syncRockCamera(snap) {
  if (!overlaySrc() || livelyEl.hidden || !livelyEl.loaded || !modelEl.loaded) return;
  const orbit = modelEl.getCameraOrbit();
  setOrbit(livelyEl, `${orbit.theta}rad ${orbit.phi}rad ${orbit.radius}m`);
}

function modelFile(viewer) {
  return String(viewer.src || "").split("/").pop().split("?")[0];
}

function syncRockLook() {
  const src = overlaySrc();
  const mix = Number(rangeEl.value);
  const canShow =
    Boolean(src) && !modelEl.hidden && modelEl.style.visibility !== "hidden";
  if (!canShow) {
    livelyEl.hidden = true;
    livelyEl.style.opacity = "0";
    return;
  }
  livelyEl.hidden = false;
  livelyEl.style.opacity = "0";
  if (modelFile(livelyEl) !== src.split("/").pop()) {
    livelyEl.dataset.pending = "1";
    livelyEl.src = src;
  } else if (livelyEl.loaded) {
    livelyEl.dataset.pending = "";
  }
  const amount = state.phase === "story" ? 0 : mix;
  applyViewerMix(modelEl, livelyEl, amount);
}

function syncChapterObject() {
  syncClothFrame();
  syncRockLook();
  syncTasteVideo();
  syncSmellVideo();
}

function applyClothFrame(viewer, amount) {
  if (!viewer || !viewer.loaded) return;
  const scene = viewerScene(viewer);
  const clip = scene && scene.animations && scene.animations[0];
  if (!scene || !clip) return;

  const frame = (Number(amount) / 100) * CLOTH_LAST_FRAME;
  const time = frame / CLOTH_FPS;

  viewer.pause();
  if (!scene.currentAnimationAction) scene.playAnimation(clip.name);
  const action = scene.currentAnimationAction;
  if (!action) return;

  action.enabled = true;
  action.paused = true;
  action.time = time;
  scene.mixer.update(0);
  scene.queueRender();
}

function syncClothFrame() {
  if (state.chapter !== 0) return;
  applyClothFrame(modelEl, rangeEl.value);
}

function rememberPick() {
  const value = Number(rangeEl.value);
  if (state.chapter === 0) picks.cloth = value;
  if (state.chapter === 1) picks.rock = value;
  if (state.chapter === 2) picks.cup = value;
  if (state.chapter === SIGHT_CHAPTER && state.phase === "brightness") picks.brightness = value;
  if (state.chapter === TASTE_CHAPTER) picks.taste = value;
  if (state.chapter === SMELL_CHAPTER) picks.smell = value;
}

function parkChapterModels() {
  syncStorySpin(true);
  modelEl.autoRotate = false;
  livelyEl.autoRotate = false;
  modelEl.hidden = true;
  livelyEl.hidden = true;
  try {
    modelEl.src = "";
  } catch (error) {}
  try {
    livelyEl.src = "";
  } catch (error) {}
}

const FINISH_SNAP_KEYS = ["cloth", "rock", "cup", "leaf"];
const finishSnaps = { cloth: "", rock: "", cup: "", leaf: "" };

function resetFinishSnaps() {
  finishSnaps.cloth = "";
  finishSnaps.rock = "";
  finishSnaps.cup = "";
  finishSnaps.leaf = "";
}

function waitFrames(count) {
  return new Promise((resolve) => {
    const tick = () => {
      if (count <= 1) {
        resolve();
        return;
      }
      count -= 1;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function chapterToneBg(index) {
  const chapter = chapters[index];
  return (chapter && CHAPTER_CANVAS[chapter.tone]) || "#000000";
}

function paintSnapCanvas(source, bg) {
  const width = source.width || 700;
  const height = source.height || 640;
  if (!width || !height) return "";
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(source, 0, 0, width, height);
  try {
    return canvas.toDataURL("image/jpeg", 0.9);
  } catch (error) {
    return "";
  }
}

function blobToImage(blob) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("snap"));
    };
    img.src = url;
  });
}

async function snapshotViewer(viewer, bg) {
  if (!viewer) return "";
  try {
    if (typeof viewer.toBlob === "function") {
      const blob = await viewer.toBlob({ mimeType: "image/png" });
      if (blob) {
        if (typeof createImageBitmap === "function") {
          try {
            const bitmap = await createImageBitmap(blob);
            const url = paintSnapCanvas(bitmap, bg);
            if (typeof bitmap.close === "function") bitmap.close();
            if (url) return url;
          } catch (error) {}
        }
        const image = await blobToImage(blob);
        const url = paintSnapCanvas(image, bg);
        if (url) return url;
      }
    }
  } catch (error) {}
  try {
    const canvas = viewer.shadowRoot && viewer.shadowRoot.querySelector("canvas");
    if (canvas) return paintSnapCanvas(canvas, bg);
  } catch (error) {}
  return "";
}

async function snapshotChapterObject() {
  const key = FINISH_SNAP_KEYS[state.chapter];
  if (!key || !modelEl || modelEl.hidden || !modelEl.loaded) return;
  const scene = viewerScene(modelEl);
  if (scene && typeof scene.queueRender === "function") scene.queueRender();
  await waitFrames(2);
  const capture = snapshotViewer(modelEl, chapterToneBg(state.chapter));
  capture.then((url) => {
    if (url) finishSnaps[key] = url;
  });
  const url = await Promise.race([
    capture,
    new Promise((resolve) => window.setTimeout(() => resolve(""), 1800)),
  ]);
  if (url) finishSnaps[key] = url;
}

function setFinishImg(el, src) {
  if (!el) return;
  el.src = src || "";
  el.hidden = !src;
}

function fillFinishBoard(saved) {
  const live = !state.finishFromArchive;
  setFinishImg(finishClothEl, (saved && saved.snapCloth) || (live ? finishSnaps.cloth : ""));
  setFinishImg(finishRockEl, (saved && saved.snapRock) || (live ? finishSnaps.rock : ""));
  setFinishImg(finishCupEl, (saved && saved.snapCup) || (live ? finishSnaps.cup : ""));
  setFinishImg(finishLeafEl, (saved && saved.snapLeaf) || (live ? finishSnaps.leaf : ""));
  // The prepared archive photos frame the leaf higher than a live capture does.
  if (finishLeafEl) finishLeafEl.classList.toggle("is-prepared", finishLeafEl.src.includes("/image/board/"));
  if (finishTasteEl) {
    finishTasteEl.src = (saved && saved.tasteSrc) || (live ? tastePickSrc(picks.taste) : "") || "";
  }
  if (finishSmellEl) {
    const smell = (saved && saved.smellSrc) || (live ? smellPickSrc(picks.smell) : "");
    if (smell) setFinishSmell(smell);
  }
}

function guardFinishClicks() {
  if (!screens.finish) return;
  screens.finish.style.pointerEvents = "none";
  window.setTimeout(() => {
    if (state.screen === "finish") screens.finish.style.pointerEvents = "";
  }, 500);
}

function bindFinishViewer(viewer, src, onReady) {
  if (!viewer) return;
  const file = src.split("/").pop().split("?")[0];
  const apply = () => {
    if (typeof onReady === "function") onReady(viewer);
  };
  viewer.addEventListener("load", apply, { once: true });
  if (modelFile(viewer) !== file) viewer.src = src;
  if (modelFile(viewer) === file && viewer.loaded) apply();
}

function setFinishMix(baseViewer, overlayViewer, amount) {
  applyViewerMix(baseViewer, overlayViewer, amount);
}

function leafMaterialOf(viewer) {
  const scene = viewerScene(viewer);
  let material = null;
  if (!scene || typeof scene.traverse !== "function") return null;
  scene.traverse((node) => {
    if (node.isMesh && node.material && node.material.name === "Forest Plant Leaves") {
      material = node.material;
    }
  });
  return material;
}

function applyFinishLeaf(viewer, saved) {
  if (!viewer) return;
  const leaf = saved || sight;
  const material = leafMaterialOf(viewer);
  if (!material) return;
  if (material.normalMap) {
    material.normalMap.channel = 1;
    material.normalMap.colorSpace = "";
    material.normalMap.needsUpdate = true;
  }
  if (material.normalScale) material.normalScale.set(2.4, -2.4);
  installSightHue(material);
  const pbr = viewer.model && viewer.model.materials[0] && viewer.model.materials[0].pbrMetallicRoughness;
  if (pbr) pbr.setBaseColorFactor([1, 1, 1, 1]);
  sightHueUniforms.shift.value = 1;
  sightHueUniforms.hue.value = keptHue(leaf.hue) / 360;
  sightHueUniforms.sat.value = leaf.sat;
  sightHueUniforms.value.value = leaf.value;
  viewer.createTexture(SIGHT_HEIGHT).then((texture) => {
    const symbols = Object.getOwnPropertySymbols(texture);
    const set = texture[symbols.find((symbol) => String(symbol) === "Symbol(correlatedObjects)")];
    const map = set ? [...set][0] : null;
    const current = leafMaterialOf(viewer);
    if (!map || !current) return;
    map.channel = 1;
    map.colorSpace = "";
    map.flipY = false;
    map.needsUpdate = true;
    current.displacementMap = map;
    current.displacementScale = 0.07;
    current.displacementBias = -0.02;
    current.roughnessMap = null;
    current.roughness = 0.72;
    current.metalness = 0;
    current.specularIntensity = 0.2;
    current.envMapIntensity = 0.55;
    current.needsUpdate = true;
    const scene = viewerScene(viewer);
    if (scene && typeof scene.queueRender === "function") scene.queueRender();
  }).catch(() => {});
  const scene = viewerScene(viewer);
  if (scene && typeof scene.queueRender === "function") scene.queueRender();
}

function formatFinishDate(now = new Date()) {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return {
    label: `${year}. ${month}. ${day}`,
    stamp: `${year}-${month}-${day}`,
  };
}

function syncFinishDate(item) {
  if (!finishDateEl) return;
  const date = formatFinishDate(new Date((item && (item.day || (item.at > 0 && item.at))) || Date.now()));
  finishDateEl.dateTime = date.stamp;
  finishDateEl.textContent = date.label;
}

function syncFinishView() {
  const board = state.finishView === "board";
  screens.finish.dataset.view = board ? "board" : "tower";
  if (finishSaveEl) finishSaveEl.textContent = board ? "내 경험 차곡차곡 보기" : "내 경험 단계별로 보기";
}

function restartFinishReveal() {
  const incoming = state.finishView === "board" ? finishBoardEl : finishTowerEl;
  const outgoing = state.finishView === "board" ? finishTowerEl : finishBoardEl;
  if (outgoing) outgoing.classList.remove("is-in");
  if (!incoming) return;
  incoming.classList.remove("is-in");
  void incoming.offsetWidth;
  incoming.classList.add("is-in");
}

function showFinish(item) {
  closeMemo();
  syncStorySpin(true);
  leaveSmell();
  leaveTaste();
  try {
    parkChapterModels();
  } catch (error) {}
  syncFinishDate(item);
  finishTeaEl.textContent = item ? recordTea(item) : TEAS[state.tea];
  state.finishFromArchive = Boolean(item);
  state.finishView = "tower";
  state.finishSaved = item && item.saved ? item.saved : null;
  state.finishItem = item || null;
  if (item) {
    if (finishTowerEl) finishTowerEl.src = item.src;
  } else {
    const match = matchedCategory();
    state.finishMatch = match;
    if (finishTowerEl) finishTowerEl.src = match.src;
    logRun(match);
    saveFinishToArchive(match);
  }
  fillFinishBoard(state.finishSaved);
  syncFinishView();
  restartFinishReveal();
  screens.finish.dataset.from = state.finishFromArchive ? "archive" : "";
  showScreen("finish");
  guardFinishClicks();
  scheduleFinishLift();
}

function syncMemoToggles(open) {
  [memoToggleEl, finishMemoToggleEl].forEach((button) => {
    if (!button) return;
    button.classList.toggle("is-open", open);
    button.setAttribute("aria-label", open ? "메모 닫기" : "메모");
  });
}

// Each run keeps its own memo. The sheet edits a draft; only 저장 writes it back.
function blankMemo() {
  return { text: "", photos: ["", "", ""] };
}

let runMemo = blankMemo();
let memoTarget = runMemo;
let memoDraftPhotos = ["", "", ""];
const memoPhotoEls = [...document.querySelectorAll(".memo-photo")];

const MEMO_PHOTO_MAX = 1400;
let memoPhotoJobs = 0;
let memoPhotoWork = Promise.resolve();
let memoOpening = 0;

// Photos are kept as plain image data: an object URL would not survive a reload.
async function memoPhotoData(file) {
  const image = await blobToImage(file);
  const scale = Math.min(1, MEMO_PHOTO_MAX / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.85);
}

async function addMemoPhoto(index, file) {
  const opening = memoOpening;
  memoPhotoJobs += 1;
  try {
    const data = await memoPhotoData(file);
    if (opening !== memoOpening || !state.memoOpen) return;
    memoDraftPhotos[index] = data;
    drawMemoPhotos();
  } catch (error) {
    console.warn("photo not read", error);
  } finally {
    memoPhotoJobs -= 1;
  }
}

function drawMemoPhotos() {
  memoPhotoEls.forEach((slot, index) => {
    const preview = slot.querySelector(".memo-photo-preview");
    const src = memoDraftPhotos[index];
    if (src) preview.src = src;
    else preview.removeAttribute("src");
    preview.hidden = !src;
    slot.querySelector(".memo-photo-icon").hidden = Boolean(src);
    slot.querySelector("input").value = "";
  });
}

function loadMemo() {
  memoOpening += 1;
  memoTarget = state.finishFromArchive && state.finishItem ? state.finishItem.memo : runMemo;
  memoTextEl.value = memoTarget.text;
  memoDraftPhotos = [...memoTarget.photos];
  drawMemoPhotos();
}

function memoIsDirty() {
  if (!state.memoOpen) return false;
  return (
    memoPhotoJobs > 0 ||
    memoTextEl.value !== memoTarget.text ||
    memoDraftPhotos.some((src, index) => src !== memoTarget.photos[index])
  );
}

function openMemo() {
  window.clearTimeout(finishLiftTimer);
  finishLiftTimer = 0;
  screens.finish.classList.remove("is-lifted");
  loadMemo();
  state.memoOpen = true;
  frame.dataset.memo = "open";
  screens.chapter.dataset.memo = "open";
  screens.finish.dataset.memo = "open";
  memoSheetEl.hidden = false;
  syncMemoToggles(true);
}

function closeMemo() {
  hideMemoWarning();
  state.memoOpen = false;
  frame.dataset.memo = "";
  screens.chapter.dataset.memo = "";
  screens.finish.dataset.memo = "";
  memoSheetEl.hidden = true;
  syncMemoToggles(false);
  if (state.screen === "finish") armFinishLift();
}

async function saveMemo() {
  const opening = memoOpening;
  if (memoPhotoJobs) await memoPhotoWork;
  if (!state.memoOpen || opening !== memoOpening) return;
  memoTarget.text = memoTextEl.value;
  memoTarget.photos = [...memoDraftPhotos];
  storeSession(library.find((item) => item.memo === memoTarget));
  closeMemo();
}

function setMemoInert(on) {
  [memoSheetEl, screens.chapter, screens.finish].forEach((el) => {
    el.inert = on;
  });
}

function showMemoWarning() {
  memoWarnEl.hidden = false;
  setMemoInert(true);
  memoKeepEl.focus({ preventScroll: true });
}

function hideMemoWarning() {
  memoWarnEl.hidden = true;
  setMemoInert(false);
}

function toggleMemo() {
  if (!state.memoOpen) openMemo();
  else if (memoIsDirty()) showMemoWarning();
  else closeMemo();
}

memoToggleEl.addEventListener("click", toggleMemo);
finishMemoToggleEl.addEventListener("click", toggleMemo);
memoSaveEl.addEventListener("click", saveMemo);
memoKeepEl.addEventListener("click", hideMemoWarning);
memoDiscardEl.addEventListener("click", closeMemo);
memoWarnEl.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hideMemoWarning();
});

function goHome() {
  cancelLeaving();
  if (state.finishFromArchive && state.screen === "finish") {
    closeLibraryBoard();
    return;
  }
  logDrop("home");
  closeMemo();
  leaveTaste();
  leaveSmell();
  showScreen("home");
  syncStorySpin(true);
}

document.querySelectorAll('[data-action="home"]').forEach((button) => {
  button.addEventListener("click", goHome);
});

memoPhotoEls.forEach((slot, index) => {
  slot.querySelector("input").addEventListener("change", (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    memoPhotoWork = Promise.all([memoPhotoWork, addMemoPhoto(index, file)]);
  });
});

document.querySelector(".home-bar-archive").addEventListener("click", () => {
  renderLibrary();
  showScreen("archive");
});

document.querySelector(".home-bar-contact").addEventListener("click", () => {
  showScreen("contact");
});

document.querySelectorAll(".home-bar-close").forEach((button) => {
  button.addEventListener("click", goHome);
});

homeObjectEl.addEventListener("click", (event) => {
  event.preventDefault();
});

let debugKeys = "";
let debugTaps = 0;
let debugTapTimer = 0;
const debugCatchEl = document.querySelector("#debug-catch");

function jumpDebug() {
  debugKeys = "";
  debugTaps = 0;
  state.debugRun = true;
  runMemo = blankMemo();
  if (debugCatchEl) debugCatchEl.value = "";
  if (DEBUG_JUMP === "intro-3-2") {
    showScreen("intro-3-2");
    return;
  }
  if (DEBUG_JUMP === "finish") {
    showFinish();
    return;
  }
  if (DEBUG_JUMP === "smell") {
    showStory(SMELL_CHAPTER);
    return;
  }
  showStory(TASTE_CHAPTER);
}

function armDebugCatch() {
  if (!debugCatchEl || state.screen !== "home") return;
  debugCatchEl.value = "";
  try {
    debugCatchEl.focus({ preventScroll: true });
  } catch (error) {
    debugCatchEl.focus();
  }
}

function noteDebugText(text) {
  const next = String(text || "").toLowerCase().replace(/\s/g, "");
  if (next.includes("qwer") || next.includes("ㅂㅈㄷㄱ")) jumpDebug();
}

function onDebugKey(event) {
  if (state.screen !== "home") return;
  if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
  const letter = String(event.code || "").startsWith("Key")
    ? event.code.slice(3).toLowerCase()
    : String(event.key || "").toLowerCase();
  if (!letter || letter.length !== 1) return;
  debugKeys = (debugKeys + letter).slice(-DEBUG_SKIP.length);
  if (debugKeys !== DEBUG_SKIP && debugKeys !== "ㅂㅈㄷㄱ") return;
  event.preventDefault();
  jumpDebug();
}

window.addEventListener("keydown", onDebugKey, true);
document.addEventListener("keydown", onDebugKey, true);

if (debugCatchEl) {
  debugCatchEl.addEventListener("input", () => noteDebugText(debugCatchEl.value));
}

const homeMarkEl = document.querySelector(".home-bar-mark");
if (homeMarkEl) {
  homeMarkEl.addEventListener("click", (event) => {
    if (state.screen !== "home") return;
    event.preventDefault();
    event.stopPropagation();
    window.clearTimeout(debugTapTimer);
    debugTaps += 1;
    if (debugTaps >= 3) {
      jumpDebug();
      return;
    }
    debugTapTimer = window.setTimeout(() => {
      debugTaps = 0;
    }, 800);
  });
}

if (/qwer|taste|smell/i.test(`${location.hash}${location.search}`)) {
  requestAnimationFrame(jumpDebug);
}

let homePointer = null;
let homeWheelLift = 0;
let homeWheelTimer = 0;

function startHomeTouchPlay() {
  if (state.homeRewinding || state.homeScrubbing || state.screen !== "home") return;
  if (!screens.home.classList.contains("is-cutting")) {
    revealHomeCut();
    try {
      homeCutEl.currentTime = 0;
    } catch (error) {}
  }
  state.homeScrubbed = true;
  homeCutEl.muted = true;
  homeCutEl.playbackRate = HOME_TAP_RATE;
  if (!state.homeCutting) {
    state.homeCutting = true;
    homeCutEl.play().catch((error) => {
      if (error && error.name === "AbortError") return;
      playRefused(error);
      state.homeCutting = false;
    });
    watchHomeCut();
    return;
  }
  if (homeCutEl.paused) homeCutEl.play().catch(() => {});
}

function beginHomeScrub() {
  if (state.homeRewinding) return;
  state.homeCutting = false;
  homeCutEl.pause();
  if (state.homeScrubbing) return;
  state.homeScrubbing = true;
  state.homeScrubbed = true;
  revealHomeCut();
}

function applyHomeLift(lifted) {
  if (state.homeRewinding || homeCutLatched()) return;
  const slop = HOME_SCRUB_SLOP * frameScale();
  const range = HOME_DRAG_RANGE * frameScale();
  if (!state.homeScrubbing && lifted < slop) return;
  beginHomeScrub();
  const progress = Math.min(1, Math.max(0, lifted / range));
  scrubHomeCut(progress);
}

screens.home.addEventListener("pointerdown", (event) => {
  if (state.screen !== "home") return;
  if (state.homeRewinding) return;
  if (event.target.closest(".home-bar-link")) return;
  if (state.homeCutting || homeCutLatched()) return;
  window.clearTimeout(homeWheelTimer);
  homeWheelLift = 0;
  homePointer = {
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    scrubbing: false,
  };
  startHomeTouchPlay();
});

screens.home.addEventListener("pointermove", (event) => {
  if (!homePointer || event.pointerId !== homePointer.id) return;
  const lifted = homePointer.y - event.clientY;
  if (!homePointer.scrubbing) {
    if (lifted < HOME_SCRUB_SLOP * frameScale()) return;
    homePointer.scrubbing = true;
    screens.home.setPointerCapture(event.pointerId);
  }
  applyHomeLift(lifted);
});

screens.home.addEventListener("pointerup", (event) => {
  if (!homePointer || event.pointerId !== homePointer.id) return;
  const wasScrubbing = homePointer.scrubbing;
  homePointer = null;
  if (wasScrubbing || (videosRefused && !state.homeCutting)) finishHomeCut();
});

screens.home.addEventListener("pointercancel", () => {
  if (!homePointer) return;
  const wasScrubbing = homePointer.scrubbing;
  homePointer = null;
  if (wasScrubbing || (videosRefused && !state.homeCutting)) finishHomeCut();
});

window.addEventListener("wheel", (event) => {
  if (state.screen !== "home") return;
  if (state.homeRewinding) return;
  if (event.target.closest(".home-bar-link")) return;
  if (homePointer) return;
  event.preventDefault();
  startHomeTouchPlay();
  const dy = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? HOME_DRAG_RANGE : 1);
  homeWheelLift = Math.max(0, homeWheelLift - dy);
  applyHomeLift(homeWheelLift);
  window.clearTimeout(homeWheelTimer);
  if (state.homeScrubbing && state.screen === "home") {
    homeWheelTimer = window.setTimeout(() => {
      homeWheelLift = 0;
      finishHomeCut();
    }, 180);
  }
}, { passive: false });

document.querySelectorAll('[data-action="next"]').forEach((button) => {
  button.addEventListener("click", () => {
    if (state.screen === "intro-2") {
      showScreen("intro-3");
      return;
    }
    if (state.screen === "intro-3") {
      showScreen("intro-3-2");
      return;
    }
    showStory(0);
  });
});

function startGuide() {
  if (state.screen !== "intro-3-2") return;
  cancelLeaving();
  state.debugRun = false;
  showStory(0);
}

startTeaEl.addEventListener("click", startGuide);

function pickTea(tea) {
  state.tea = tea;
  teaPicksEl.dataset.tea = tea;
  startTeaEl.textContent = `${TEAS[tea]}로 시작`;
  teaPicksEl.querySelectorAll("[data-pick]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.pick === tea));
  });
  teaPicksEl.querySelectorAll(".tea-swap p").forEach((line) => {
    line.setAttribute("aria-hidden", String(line.dataset.tea !== tea));
  });
}

teaPicksEl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-pick]");
  if (button) pickTea(button.dataset.pick);
});

const sheetEl = document.querySelector(".sheet");
const calmMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// The sheet is pinned to the bottom, so a taller step opens upward and a
// shorter one settles down, instead of jumping to its new height.
function morphSheet(update) {
  const before = sheetEl.offsetHeight;
  update();
  if (calmMotion.matches || typeof sheetEl.animate !== "function") return;
  const grow = sheetEl.offsetHeight - before;
  const radius = getComputedStyle(sheetEl).borderTopLeftRadius;
  const easing = "cubic-bezier(0.22, 1, 0.36, 1)";
  sheetEl.animate(
    [
      {
        clipPath: `inset(${Math.max(0, grow)}px 0 0 0 round ${radius})`,
        transform: `translateY(${Math.min(0, grow)}px)`,
      },
      { clipPath: `inset(0 0 0 0 round ${radius})`, transform: "none" },
    ],
    { duration: 420, easing }
  );
  [bodyEl, sliderEl, colorPickEl].forEach((part, index) => {
    if (part.hidden) return;
    part.animate(
      [
        { opacity: 0, transform: "translateY(10px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 320, delay: 60 + index * 40, easing, fill: "backwards" }
    );
  });
}

let modelLeaving = false;
let leaveToken = 0;

function cancelLeaving() {
  leaveToken += 1;
  modelLeaving = false;
}

continueEl.addEventListener("click", async () => {
  if (modelLeaving || state.memoOpen) return;
  if (state.phase === "story") {
    morphSheet(showAsk);
    return;
  }
  if (state.phase === "color") {
    if (!state.colorPicked) return;
    morphSheet(showBrightness);
    return;
  }
  if (!state.sliderTouched) return;
  rememberPick();
  const token = ++leaveToken;
  modelLeaving = true;
  if (state.chapter <= SIGHT_CHAPTER) await snapshotChapterObject();
  if (token !== leaveToken) return;
  if (state.chapter <= TASTE_CHAPTER) {
    const nextIndex = state.chapter + 1;
    await dropModelOut();
    if (token !== leaveToken) return;
    await showStory(nextIndex);
    if (token === leaveToken) modelLeaving = false;
    return;
  }
  if (state.chapter === SMELL_CHAPTER) {
    showFinish();
    modelLeaving = false;
  } else {
    modelLeaving = false;
  }
});

rangeEl.addEventListener("pointerdown", markSliderTouched);
rangeEl.addEventListener("keydown", markSliderTouched);

rangeEl.addEventListener("input", () => {
  if (state.phase === "brightness") syncBrightness();
  rememberPick();
  syncChapterObject();
});

function captureFinishState() {
  return {
    cloth: picks.cloth,
    rock: picks.rock,
    cup: picks.cup,
    hue: sight.hue,
    sat: sight.sat,
    value: sight.value,
    tasteSrc: tastePickSrc(picks.taste),
    smellSrc: smellPickSrc(picks.smell),
    snapCloth: finishSnaps.cloth,
    snapRock: finishSnaps.rock,
    snapCup: finishSnaps.cup,
    snapLeaf: finishSnaps.leaf,
  };
}

// Finished sessions, their memos and photos live in IndexedDB on this device,
// so a reload brings the archive back as it was.
const ARCHIVE_KIND = "pad";
const ARCHIVE_OPEN_MS = 3000;
let archiveDb = null;

function openArchiveDb() {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => reject(new Error("archive open timeout")), ARCHIVE_OPEN_MS);
    const request = indexedDB.open(`chagok-archive-${ARCHIVE_KIND}`, 1);
    request.onupgradeneeded = () => request.result.createObjectStore("sessions", { keyPath: "id" });
    request.onsuccess = () => {
      window.clearTimeout(timer);
      resolve(request.result);
    };
    request.onerror = () => {
      window.clearTimeout(timer);
      reject(request.error);
    };
  });
}

function readArchive() {
  return new Promise((resolve, reject) => {
    const request = archiveDb.transaction("sessions").objectStore("sessions").getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function storeSession(item) {
  if (!archiveDb || !item) return Promise.resolve(false);
  return new Promise((resolve) => {
    const fail = (error) => {
      console.warn("session not stored", error);
      resolve(false);
    };
    try {
      const work = archiveDb.transaction("sessions", "readwrite");
      work.oncomplete = () => resolve(true);
      work.onabort = () => fail(work.error);
      work.objectStore("sessions").put(item);
    } catch (error) {
      fail(error);
    }
  });
}

function sessionId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

async function restoreLibrary() {
  try {
    archiveDb = await openArchiveDb();
    const stored = await readArchive();
    const fresh = library.filter((item) => item.at > 0);
    if (stored.length) {
      const known = new Set(fresh.map((item) => item.id));
      library = [...fresh, ...stored.filter((item) => !known.has(item.id))].sort((a, b) => b.at - a.at);
      dateExamples().forEach(storeSession);
      renderLibrary();
      fresh.forEach(storeSession);
    } else {
      library.forEach(storeSession);
    }
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  } catch (error) {
    console.warn("archive not available", error);
  }
}

let library = [];

function shuffle(list) {
  const next = [...list];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function librarySlotCount() {
  return Math.max(4, Math.ceil(library.length / 2) * 2);
}

function fillArchiveCard(card, item, index) {
  if (!card || !item) return;
  const photo = document.createElement("img");
  photo.className = "archive-card-photo";
  photo.loading = laterLoading;
  photo.src = item.src;
  photo.alt = "";
  card.dataset.filled = "1";
  card.dataset.index = String(index);
  card.replaceChildren(photo);
}

function emptyArchiveCard(card) {
  if (!card) return;
  delete card.dataset.filled;
  delete card.dataset.index;
  card.replaceChildren();
}

function renderLibrary() {
  if (!archiveGridEl) return;
  const slots = librarySlotCount();
  while (archiveGridEl.children.length < slots) {
    const card = document.createElement("article");
    card.className = "archive-card";
    archiveGridEl.append(card);
  }
  while (archiveGridEl.children.length > slots) {
    archiveGridEl.lastElementChild.remove();
  }
  [...archiveGridEl.children].forEach((card, index) => {
    if (library[index]) fillArchiveCard(card, library[index], index);
    else emptyArchiveCard(card);
  });
}

function boardSnap(name) {
  return `asset/image/board/${name}`;
}

function seededBoard(item) {
  const cloths = ["cloth-20.jpg", "cloth-50.jpg", "cloth-80.jpg"];
  return {
    snapCloth: boardSnap(cloths[Math.floor(Math.random() * cloths.length)]),
    snapRock: boardSnap(item.rock === "dark" ? "rock-dark.jpg" : "rock-light.jpg"),
    snapCup: boardSnap(item.cup === "matte" ? "cup-matte.jpg" : "cup-gloss.jpg"),
    snapLeaf: boardSnap(`leaf-${item.leaf}.jpg`),
    tasteSrc: tasteCutSrc(item.drop === "small" ? 20 : 80),
    smellSrc: smellCutSrc(Math.floor(Math.random() * SMELL_CUT_FRAMES)),
  };
}

// Examples keep one past day each, all before the first record of one's own.
const EXAMPLE_DAYS_AGO = [3, 8, 12, 19];

function dateExamples() {
  const first = Math.min(Date.now(), ...library.filter((item) => item.at > 0).map((item) => item.at));
  const undated = library.filter((item) => isExample(item) && !item.day);
  undated.forEach((item) => {
    const day = new Date(first);
    day.setDate(day.getDate() - EXAMPLE_DAYS_AGO[-item.at]);
    item.day = day.getTime();
  });
  return undated;
}

function seedLibrary() {
  const byLeaf = { red: [], yellow: [], light: [], deep: [], orange: [] };
  CATEGORY.forEach((item) => byLeaf[item.leaf].push(item));
  library = shuffle(
    shuffle(LEAF_KEYS).slice(0, 4).map((leaf) => {
      const group = byLeaf[leaf];
      const pick = group[Math.floor(Math.random() * group.length)];
      return { src: pick.src, view: "tower", saved: seededBoard(pick), memo: blankMemo() };
    })
  ).map((item, index) => ({ ...item, id: `example-${index}`, at: -index }));
  dateExamples();
  renderLibrary();
}

const LOG_URL =
  "https://script.google.com/macros/s/AKfycbzHW3gPOsVm-Jsw68YTdWnfty30L2LOBbmlTT80cBPhkcnABcIzsNVXgXXjKg17NII/exec";
const LOG_QUEUE_KEY = "chagok-log-queue";
const LOG_HISTORY_KEY = "chagok-log-history";
let logFlushing = false;

function readLog(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(list) ? list : [];
  } catch (error) {
    return [];
  }
}

function writeLog(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (error) {}
}

function pad2(number) {
  return String(number).padStart(2, "0");
}

function localStamp(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(
    date.getMinutes()
  )}:${pad2(date.getSeconds())}`;
}

let dropLogged = false;

function dropScreenLabel() {
  if (state.screen.startsWith("intro")) return "인트로";
  if (state.screen === "chapter") return "가이드";
  if (state.screen === "finish") return "결과";
  if (state.screen === "archive") return "ARCHIVE";
  if (state.screen === "contact") return "CONTACT";
  return state.screen;
}

function dropStep() {
  if (state.screen === "chapter") {
    const chapter = chapters[state.chapter];
    return `${String(state.chapter + 1).padStart(2, "0")} ${chapter ? chapter.title : ""}`.trim();
  }
  const names = {
    "intro-1-2": "상태",
    "intro-2": "맥락",
    "intro-3": "기록",
    "intro-3-2": "차 고르기",
    finish: "결과",
  };
  return names[state.screen] || "";
}

function dropPhase() {
  if (state.screen !== "chapter") return "";
  if (state.phase === "story") return "설명";
  if (state.phase === "ask") return "슬라이더";
  if (state.phase === "color") return "색";
  if (state.phase === "brightness") return "밝기";
  return state.phase || "";
}

function shouldLogDrop() {
  if (dropLogged) return false;
  if (state.screen === "home" || state.screen === "archive" || state.screen === "contact") return false;
  if (state.finishFromArchive) return false;
  if (state.screen === "finish" && state.guideComplete) return false;
  return true;
}

function logDrop(reason) {
  if (!shouldLogDrop()) return;
  dropLogged = true;
  const record = {
    kind: "drop",
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    time: localStamp(new Date()),
    test: Boolean(state.debugRun),
    screen: dropScreenLabel(),
    step: dropStep(),
    phase: dropPhase(),
    reason: reason === "idle" ? "20초 방치" : "홈 버튼",
  };
  writeLog(LOG_HISTORY_KEY, [...readLog(LOG_HISTORY_KEY), record]);
  writeLog(LOG_QUEUE_KEY, [...readLog(LOG_QUEUE_KEY), record]);
  flushLog();
}

function logRun(match) {
  const rgb = hsvToRgb(sight.hue, sight.sat, sight.value);
  const record = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    time: localStamp(new Date()),
    test: Boolean(state.debugRun),
    tower: match.id,
    rock: match.rock,
    cup: match.cup,
    drop: match.drop,
    leaf: match.leaf,
    leafColor: `#${rgb.map((part) => pad2(Math.round(part).toString(16))).join("")}`,
    cloth: Math.round(picks.cloth),
    rockValue: Math.round(picks.rock),
    cupValue: Math.round(picks.cup),
    hue: Math.round(keptHue(sight.hue)),
    brightness: Math.round(picks.brightness),
    taste: Math.round(picks.taste),
    smell: Math.round(picks.smell),
  };
  writeLog(LOG_HISTORY_KEY, [...readLog(LOG_HISTORY_KEY), record]);
  writeLog(LOG_QUEUE_KEY, [...readLog(LOG_QUEUE_KEY), record]);
  flushLog();
}

async function flushLog() {
  if (!LOG_URL || logFlushing || !navigator.onLine) return;
  logFlushing = true;
  try {
    while (true) {
      const queue = readLog(LOG_QUEUE_KEY);
      if (!queue.length) break;
      await fetch(LOG_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(queue[0]),
      });
      writeLog(
        LOG_QUEUE_KEY,
        readLog(LOG_QUEUE_KEY).filter((record) => record.id !== queue[0].id)
      );
    }
  } catch (error) {
  } finally {
    logFlushing = false;
  }
}

window.addEventListener("online", flushLog);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) flushLog();
});
window.setInterval(flushLog, 60000);
flushLog();

function saveFinishToArchive(match) {
  library.unshift({
    src: match.src,
    tea: state.tea,
    saved: captureFinishState(),
    memo: runMemo,
    view: "tower",
    id: sessionId(),
    at: Date.now(),
  });
  storeSession(library[0]);
  state.guideComplete = true;
  renderLibrary();
}

function closeLibraryBoard() {
  state.finishFromArchive = false;
  screens.finish.dataset.from = "";
  showScreen("archive");
}

if (archiveGridEl) {
  archiveGridEl.addEventListener("click", (event) => {
    const card = event.target.closest(".archive-card");
    if (!card || card.dataset.index == null) return;
    const item = library[Number(card.dataset.index)];
    if (!item) return;
    showFinish(item);
  });
}

if (finishArchiveEl) {
  finishArchiveEl.addEventListener("click", () => {
    clearFinishLift();
    state.finishFromArchive = false;
    screens.finish.dataset.from = "";
    renderLibrary();
    showScreen("archive");
  });
}

["pointermove", "pointerdown", "wheel", "keydown", "touchstart"].forEach((type) => {
  document.addEventListener(type, noteFinishActivity, { capture: true, passive: true });
});

finishSaveEl.addEventListener("click", () => {
  if (state.memoOpen) return;
  const next = state.finishView === "board" ? "tower" : "board";
  if (next === "board") fillFinishBoard(state.finishSaved);
  state.finishView = next;
  syncFinishView();
  restartFinishReveal();
});
colorWheelEl.addEventListener("pointerdown", (event) => {
  colorWheelEl.setPointerCapture(event.pointerId);
  pickSightColor(event);
});
colorWheelEl.addEventListener("pointermove", (event) => {
  if (!colorWheelEl.hasPointerCapture(event.pointerId)) return;
  pickSightColor(event);
});
modelEl.addEventListener("load", () => {
  modelEl.dataset.pending = "";
  frameChapterCamera(state.chapter);
  syncChapterObject();
  syncSightColor();
  applySightSurface();
  refreshClothShadow();
});
modelEl.addEventListener("camera-change", (event) => {
  clampZoom();
  if (overlaySrc()) syncRockCamera(true);
  refreshClothShadow();
  if (
    event.detail &&
    event.detail.source === "user-interaction" &&
    modelEl.cameraControls
  ) {
    dismissOrbitHint();
  }
});
modelEl.addEventListener("pointerdown", () => {
  modelEl.dataset.orbitPress = "1";
});
modelEl.addEventListener("pointermove", (event) => {
  if (modelEl.dataset.orbitPress !== "1") return;
  if (Math.abs(event.movementX) + Math.abs(event.movementY) < 3) return;
  dismissOrbitHint();
});
modelEl.addEventListener("pointerup", () => {
  modelEl.dataset.orbitPress = "";
});
modelEl.addEventListener("pointercancel", () => {
  modelEl.dataset.orbitPress = "";
});
livelyEl.addEventListener("load", () => {
  livelyEl.dataset.pending = "";
  syncRockLook();
  syncRockCamera(true);
});

const MODEL_LOADING_DELAY = 1500;
const modelLoadingEl = document.querySelector("#model-loading");
let modelWaitSince = 0;

function viewerWaiting(viewer) {
  return Boolean(viewer && !viewer.hidden && viewer.getAttribute("src") && (viewer.dataset.pending === "1" || !viewer.loaded));
}

function syncModelLoading() {
  if (!modelLoadingEl) return;
  const waiting = state.screen === "chapter" && (viewerWaiting(modelEl) || viewerWaiting(livelyEl));
  if (!waiting) {
    modelWaitSince = 0;
    modelLoadingEl.hidden = true;
    return;
  }
  if (!modelWaitSince) modelWaitSince = performance.now();
  modelLoadingEl.hidden = performance.now() - modelWaitSince < MODEL_LOADING_DELAY;
}

window.setInterval(syncModelLoading, 200);
modelEl.addEventListener("load", syncModelLoading);
livelyEl.addEventListener("load", syncModelLoading);

document.addEventListener("touchstart", () => {}, { passive: true });

function resumeHomeLoop() {
  if (document.hidden || state.screen !== "home" || state.homeCutting) return;
  if (homeLoopEl.paused) homeLoopEl.play().catch(() => {});
}

const powerNoteEl = document.querySelector("#power-note");

function hidePowerNote() {
  if (powerNoteEl) powerNoteEl.hidden = true;
}

// In low power mode Safari refuses to start videos on their own, and keeps
// refusing them until the page is opened again with the mode off.
let videosRefused = false;

function playRefused(error) {
  if (!error || error.name !== "NotAllowedError") return false;
  videosRefused = true;
  return true;
}

function checkAutoplay() {
  if (!powerNoteEl || state.screen !== "home" || !homeLoopEl.paused) return;
  const attempt = homeLoopEl.play();
  if (!attempt) return;
  attempt.catch((error) => {
    if (!playRefused(error) || state.screen !== "home" || !homeLoopEl.paused) return;
    powerNoteEl.hidden = false;
    // A jump draws the film's picture behind the notice without playing it.
    if (homeLoopEl.currentTime === 0) homeLoopEl.currentTime = 0.01;
  });
}

if (powerNoteEl) {
  powerNoteEl.addEventListener("click", () => {
    hidePowerNote();
    resumeHomeLoop();
  });
  document.addEventListener(
    "pointerdown",
    (event) => {
      if (!powerNoteEl.hidden && !powerNoteEl.contains(event.target)) hidePowerNote();
    },
    true
  );
}
homeLoopEl.addEventListener("playing", hidePowerNote);

// A finished touch may start the swipe clip even then.
function allowVideos() {
  if (!videosRefused) return;
  videosRefused = false;
  if (!homeCutPrimed) {
    primeHomeCut();
  } else {
    homeCutEl.play().catch(() => {});
    if (!homeCutRetry && !state.homeCutting) homeCutEl.pause();
  }
  if (homeCutRetry) {
    window.clearTimeout(homeCutRetry);
    playHomeCutThrough(homeCutEl.currentTime || 0);
    homeCutRetry = 0;
  }
}

window.setTimeout(checkAutoplay, 600);

document.addEventListener("touchend", allowVideos, { passive: true, capture: true });
["touchend", "touchcancel"].forEach((type) => {
  document.addEventListener(type, (event) => {
    if (!homePointer || event.touches.length) return;
    const wasScrubbing = homePointer.scrubbing;
    homePointer = null;
    if (wasScrubbing) finishHomeCut();
  }, { passive: true });
});
document.addEventListener("click", allowVideos, true);
document.addEventListener("touchend", resumeHomeLoop, { passive: true });
document.addEventListener("visibilitychange", resumeHomeLoop);
window.addEventListener("pageshow", resumeHomeLoop);

["gesturestart", "gesturechange", "gestureend"].forEach((type) => {
  document.addEventListener(type, (event) => event.preventDefault());
});

// Hidden from visitors: hold the logo on the contact screen to empty the archive.
const RESET_HOLD_MS = 3000;
const RESET_HOLD_SLOP = 24;
const RESET_COPY = "이 기기에 저장된 세션과 메모, 사진이 모두 사라져요. 되돌릴 수 없어요.";
const RESET_FAILED = "지우지 못했어요. 다시 시도해 주세요.";
const resetMarkEl = screens.contact.querySelector(".home-bar-mark");
const resetWarnEl = document.querySelector("#reset-warn");
const resetBodyEl = document.querySelector("#reset-warn-body");
const resetCancelEl = document.querySelector("#reset-cancel");
const resetConfirmEl = document.querySelector("#reset-confirm");
let resetHold = null;

function endResetHold() {
  if (resetHold) window.clearTimeout(resetHold.timer);
  resetHold = null;
}

function showResetWarning() {
  endResetHold();
  if (state.screen !== "contact") return;
  resetBodyEl.textContent = RESET_COPY;
  resetWarnEl.hidden = false;
  screens.contact.inert = true;
  resetCancelEl.focus({ preventScroll: true });
}

function hideResetWarning() {
  endResetHold();
  resetWarnEl.hidden = true;
  screens.contact.inert = false;
}

function clearStoredSessions() {
  if (!archiveDb) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const work = archiveDb.transaction("sessions", "readwrite");
    work.oncomplete = resolve;
    work.onabort = () => reject(work.error);
    work.objectStore("sessions").clear();
  });
}

async function resetArchive() {
  resetConfirmEl.disabled = true;
  try {
    await clearStoredSessions();
    runMemo = blankMemo();
    state.finishItem = null;
    state.finishSaved = null;
    seedLibrary();
    library.forEach(storeSession);
    hideResetWarning();
    showScreen("archive");
  } catch (error) {
    console.warn("archive not cleared", error);
    resetBodyEl.textContent = RESET_FAILED;
  } finally {
    resetConfirmEl.disabled = false;
  }
}

resetMarkEl.addEventListener("pointerdown", (event) => {
  endResetHold();
  resetHold = {
    x: event.clientX,
    y: event.clientY,
    timer: window.setTimeout(showResetWarning, RESET_HOLD_MS),
  };
});
resetMarkEl.addEventListener("pointermove", (event) => {
  if (!resetHold) return;
  if (Math.hypot(event.clientX - resetHold.x, event.clientY - resetHold.y) > RESET_HOLD_SLOP) endResetHold();
});
["pointerup", "pointercancel", "pointerleave"].forEach((type) => {
  resetMarkEl.addEventListener(type, endResetHold);
});
resetMarkEl.addEventListener("contextmenu", (event) => event.preventDefault());
resetCancelEl.addEventListener("click", hideResetWarning);
resetConfirmEl.addEventListener("click", resetArchive);
resetWarnEl.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hideResetWarning();
});

seedLibrary();
restoreLibrary();
setCanvas(screenCanvas(state.screen));
fitFrame();
window.addEventListener("resize", fitFrame);
window.addEventListener("orientationchange", () => setTimeout(fitFrame, 50));
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", fitFrame);
}
homeLoopEl.play().catch(() => {});
warmHomeCut();

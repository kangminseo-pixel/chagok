const FRAME_WIDTH = 834;
const FRAME_HEIGHT = 1194;
const SLIDER_START = 50;
const CLOTH_ORBIT = "400deg 76deg 3.1m";
const ROCK_ORBIT = "400deg 76deg 3.1m";
const CUP_ORBIT = "400deg 76deg 2.8m";
const CLOTH_MIN_RADIUS = 2.52;
const ROCK_MIN_RADIUS = 2.8;
const CUP_MIN_RADIUS = 2.5;
const SIGHT_ORBIT = "400deg 90deg 3.05m";
const SIGHT_MIN_RADIUS = 2.5;
const TASTE_ORBIT = "400deg 76deg 3.1m";
const TASTE_MIN_RADIUS = 2.5;
const CLOTH_LAST_FRAME = 48;
const CLOTH_FPS = 24;
const CHAPTER_MODELS = ["asset/glb/01.glb?v=2", "asset/glb/02_2.glb", "asset/glb/03.glb", "asset/glb/04.glb", "asset/glb/05_5.glb"];
const ROCK_LIVELY = "asset/glb/02_1.glb";
const CUP_LIGHT = "asset/glb/03_2.glb";
const SIGHT_CHAPTER = 3;
const TASTE_CHAPTER = 4;
const SMELL_CHAPTER = 5;
const HOME_CUT_RATE = 2;
const HOME_DRAG_RANGE = 580;
const HOME_DRAG_FINISH = 0.96;
const HOME_SCRUB_SLOP = 36;
const CANVAS_IDLE = "#a2a0a0";
const CANVAS_CUT = "#a09d9d";
const CANVAS_ARCHIVE = "#989696";
const TASTE_CANVAS = "#b19062";
const SMELL_CANVAS = "#e8ebe3";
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

const viewportEl = document.querySelector(".viewport");
const stage = document.querySelector("#stage");
const frame = document.querySelector("#frame");
const bottomInkEl = document.querySelector("#bottom-ink");
const HOME_BAR_Y = 1124;
const screens = {
  home: document.querySelector('[data-screen="home"]'),
  archive: document.querySelector('[data-screen="archive"]'),
  "intro-1-2": document.querySelector('[data-screen="intro-1-2"]'),
  "intro-2": document.querySelector('[data-screen="intro-2"]'),
  "intro-3": document.querySelector('[data-screen="intro-3"]'),
  "intro-3-2": document.querySelector('[data-screen="intro-3-2"]'),
  chapter: document.querySelector('[data-screen="chapter"]'),
  finish: document.querySelector('[data-screen="finish"]'),
};

const titleEl = document.querySelector("#chapter-title");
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
const finishClothEl = document.querySelector("#finish-cloth");
const finishRockEl = document.querySelector("#finish-rock");
const finishRockLivelyEl = document.querySelector("#finish-rock-lively");
const finishCupEl = document.querySelector("#finish-cup");
const finishCupLivelyEl = document.querySelector("#finish-cup-lively");
const finishLeafEl = document.querySelector("#finish-leaf");
const finishTasteEl = document.querySelector("#finish-taste");
const finishSaveEl = document.querySelector("#finish-save");
const finishChips = [...document.querySelectorAll(".finish-chip")];
const orbitHintEl = document.querySelector("#orbit-hint");

const state = {
  screen: "home",
  chapter: 0,
  phase: "story",
  sliderTouched: false,
  colorPicked: false,
  memoOpen: false,
  mood: "",
  homeCutting: false,
  homeScrubbing: false,
  homeRewinding: false,
  homeScrubbed: false,
  homeIgnoreClick: 0,
  orbitHintDismissed: false,
};

const homeLoopEl = screens.home.querySelector(".home-loop");
const homeCutEl = screens.home.querySelector(".home-cut");
const homeObjectEl = screens.home.querySelector(".home-object");

const sight = { hue: 40, sat: 0.62, value: 0.8, pickValue: 1 };
const picks = {
  cloth: SLIDER_START,
  rock: SLIDER_START,
  cup: SLIDER_START,
  taste: SLIDER_START,
  smell: SLIDER_START,
  brightness: 23,
};

function visibleBox() {
  const view = window.visualViewport;
  if (view) {
    return {
      width: view.width,
      height: view.height,
      left: view.offsetLeft,
      top: view.offsetTop,
    };
  }
  return {
    width: document.documentElement.clientWidth || window.innerWidth,
    height: document.documentElement.clientHeight || window.innerHeight,
    left: 0,
    top: 0,
  };
}

function fitFrame() {
  const box = visibleBox();
  viewportEl.style.inset = "0px";
  viewportEl.style.width = "100%";
  viewportEl.style.height = "100%";
  viewportEl.style.transform = "none";
  const scale = Math.min(box.width / FRAME_WIDTH, box.height / FRAME_HEIGHT) || 1;
  const stageW = FRAME_WIDTH * scale;
  const stageH = FRAME_HEIGHT * scale;
  const coverW = Math.max(window.innerWidth, document.documentElement.clientWidth, box.left + box.width);
  const coverH = Math.max(window.innerHeight, document.documentElement.clientHeight, box.top + box.height);
  const pinBottom = state.screen === "home" || state.screen === "archive";
  const stageLeft = box.left + (box.width - stageW) / 2;
  const stageTop = pinBottom ? Math.max(0, coverH - stageH) : box.top + (box.height - stageH) / 2;
  stage.style.width = `${stageW}px`;
  stage.style.height = `${stageH}px`;
  stage.style.left = `${stageLeft}px`;
  stage.style.top = `${stageTop}px`;
  frame.style.transform = `scale(${scale})`;
  frame.style.setProperty("--bleed-left", `${-stageLeft / scale}px`);
  frame.style.setProperty("--bleed-top", `${-stageTop / scale}px`);
  frame.style.setProperty("--bleed-width", `${coverW / scale}px`);
  frame.style.setProperty("--bleed-height", `${coverH / scale}px`);
  if (!bottomInkEl) return;
  if (!pinBottom) {
    bottomInkEl.hidden = true;
    return;
  }
  const inkTop = stageTop + HOME_BAR_Y * scale;
  bottomInkEl.hidden = false;
  bottomInkEl.style.top = `${inkTop}px`;
  bottomInkEl.style.height = `${Math.max(0, coverH - inkTop)}px`;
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
      if (video.classList.contains("taste-video")) {
        if (!active) video.pause();
        return;
      }
      if (!active) {
        video.pause();
        return;
      }
      if (video.dataset.holdEnd === "1") return;
      video.play().catch(() => {});
    });
    if (active) armPingPong(panel);
  });
}

function armPingPong(panel) {
  const main = panel.querySelector("video.bg-video:not(.ping-loop)");
  const loop = panel.querySelector("video.ping-loop");
  if (!main || !loop || loop.dataset.armed === "1") return;
  loop.dataset.armed = "1";

  const warm = () => {
    loop.play().then(() => {
      loop.pause();
      loop.currentTime = 0;
    }).catch(() => {});
  };
  if (loop.readyState >= 2) warm();
  else loop.addEventListener("canplay", warm, { once: true });

  main.addEventListener("ended", () => {
    if (main.closest(".screen").hidden) return;
    const startLoop = () => {
      loop.classList.add("is-on");
      loop.play().catch(() => {});
    };
    if (loop.paused && loop.currentTime === 0) {
      startLoop();
      return;
    }
    loop.addEventListener("seeked", startLoop, { once: true });
    loop.pause();
    loop.currentTime = 0;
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
  document.documentElement.style.setProperty("--color-canvas", color);
  document.documentElement.style.background = color;
  document.documentElement.style.backgroundColor = color;
  document.body.style.background = color;
  document.body.style.backgroundColor = color;
  viewportEl.style.background = color;
  viewportEl.style.backgroundColor = color;
  frame.style.background = color;
  frame.style.backgroundColor = color;
  setThemeColor(color);
}

function screenCanvas(name) {
  if (name === "archive" || name === "intro-1-2" || name === "intro-3-2") return CANVAS_ARCHIVE;
  if (name === "chapter") {
    const tone = chapters[state.chapter] && chapters[state.chapter].tone;
    return CHAPTER_CANVAS[tone] || CANVAS_IDLE;
  }
  return CANVAS_IDLE;
}

function showScreen(name) {
  if (statusTimer && name !== "intro-1-2") {
    window.clearTimeout(statusTimer);
    statusTimer = 0;
  }
  if (name !== "home") {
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
  playVideos(screens[name]);
  fitFrame();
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
  homeCutEl.preload = "auto";
  introVideo.preload = "auto";
}

function revealHomeCut() {
  homeLoopEl.pause();
  homeLoopEl.classList.add("is-off");
  homeCutEl.classList.add("is-on");
  screens.home.classList.add("is-cutting");
  setCanvas(CANVAS_CUT);
}

function restoreHomeLoop() {
  homeCutEl.pause();
  homeCutEl.currentTime = 0;
  homeCutEl.classList.remove("is-on");
  homeLoopEl.classList.remove("is-off");
  screens.home.classList.remove("is-cutting");
  state.homeCutting = false;
  state.homeScrubbing = false;
  state.homeScrubbed = false;
  setCanvas(CANVAS_IDLE);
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
    showStatus();
  });
  watchHomeCut();
}

function finishHomeCut() {
  if (state.screen !== "home") return;
  if (!screens.home.classList.contains("is-cutting") && !state.homeScrubbing) return;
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
  const duration = homeCutDuration();
  if (!duration) return 0;
  const time = Math.min(duration, Math.max(0, progress) * duration);
  homeCutEl.pause();
  homeCutEl.currentTime = time;
  return time / duration;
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
  bodyEl.replaceChildren();
  lines.forEach((line, index) => {
    bodyEl.append(line);
    if (index < lines.length - 1) {
      bodyEl.append(document.createElement("br"));
    }
  });
}

const ORBIT_HINTS = [
  "다포를 잡고 돌려보세요",
  "테이블을 잡고 돌려보세요",
  "다기를 잡고 돌려보세요",
  "찻잎을 잡고 돌려보세요",
  "물방울을 잡고 돌려보세요",
];

function showOrbitHint(index) {
  if (!orbitHintEl) return;
  if (state.orbitHintDismissed) return;
  if (state.screen !== "chapter" || state.chapter !== index) return;
  const copy = ORBIT_HINTS[index];
  if (!copy) return;
  orbitHintEl.textContent = copy;
  orbitHintEl.classList.add("is-on");
}

function dismissOrbitHint() {
  state.orbitHintDismissed = true;
  hideOrbitHint();
}

function hideOrbitHint() {
  if (orbitHintEl) orbitHintEl.classList.remove("is-on");
}

function showStory(index) {
  const chapter = chapters[index];
  state.chapter = index;
  state.phase = "story";
  state.orbitHintDismissed = false;
  hideOrbitHint();
  state.sliderTouched = false;
  state.colorPicked = false;
  clearSight();
  screens.chapter.dataset.tone = chapter.tone;
  titleEl.textContent = chapter.title;
  showChapterModel(index);
  setCopy(chapter.story);
  sliderEl.hidden = true;
  continueEl.classList.remove("is-idle", "is-ready");
  continueEl.setAttribute("aria-disabled", "false");
  if (index <= SMELL_CHAPTER) hideSheetForDrop();
  else showSheetAfterDrop();
  const motion = index <= SMELL_CHAPTER ? dropModelIn() : revealModel();
  showScreen("chapter");
  if (ORBIT_HINTS[index]) {
    motion.then(() => showOrbitHint(index));
    window.setTimeout(() => showOrbitHint(index), 900);
  }
  if (index === 0) prefetchChapterModels();
  if (index === 1) prefetchCupModels();
  if (index === 2) prefetchSightModel();
  if (index === SIGHT_CHAPTER) warmTasteVideos();
  if (index === TASTE_CHAPTER) {
    warmSmoke();
    warmFinishTower();
  }
  return motion;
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
  const chapter = chapters[state.chapter];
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
  syncChapterObject();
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
}

function showBrightness() {
  state.phase = "brightness";
  state.sliderTouched = false;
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

const WHEEL_GAP_START = 168;
const WHEEL_GAP_END = 350;
const WHEEL_KEPT = 360 - (WHEEL_GAP_END - WHEEL_GAP_START);
const WHEEL_RING_INNER = 0.7;
const WHEEL_RING_VALUE = 0.82;
const WHEEL_BLEND = 58;

function wheelSeam() {
  return (WHEEL_GAP_START / WHEEL_KEPT) * 360;
}

function wheelAngleToHue(angle) {
  const turn = ((angle % 360) + 360) % 360;
  const warm = wheelSeam();
  if (turn <= warm) return (turn / warm) * WHEEL_GAP_START;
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

function colorAtAngle(angle, sat, value) {
  const turn = ((angle % 360) + 360) % 360;
  const tone = value == null ? 1 : value;
  const seam = wheelSeam();
  const delta = ((turn - seam + 540) % 360) - 180;
  if (Math.abs(delta) >= WHEEL_BLEND) return hsvUnit(wheelAngleToHue(turn), sat, tone);
  const left = hsvUnit(wheelAngleToHue(seam - WHEEL_BLEND), sat, tone);
  const right = hsvUnit(wheelAngleToHue((seam + WHEEL_BLEND) % 360), sat, tone);
  const mix = (delta + WHEEL_BLEND) / (WHEEL_BLEND * 2);
  const smooth = mix * mix * (3 - 2 * mix);
  return left.map((channel, index) => channel + (right[index] - channel) * smooth);
}

function hueToWheelAngle(hue) {
  const turn = ((hue % 360) + 360) % 360;
  const warm = (WHEEL_GAP_START / WHEEL_KEPT) * 360;
  if (turn <= WHEEL_GAP_START) return (turn / WHEEL_GAP_START) * warm;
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

function pickSightColor(event) {
  const rect = colorWheelEl.getBoundingClientRect();
  const size = colorWheelEl.clientWidth || 371;
  const scale = size / rect.width;
  const dx = (event.clientX - rect.left) * scale - size / 2;
  const dy = (event.clientY - rect.top) * scale - size / 2;
  const angle = Math.atan2(dy, dx);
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
  sight.value = 1 - amount * 0.88;
  const light = hsvToRgb(sight.hue, sight.sat, 0.72);
  const dark = hsvToRgb(sight.hue, sight.sat, 0.14);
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
const tasteFrameEl = document.querySelector("#taste-frame");
const tasteCtx =
  tasteFrameEl.getContext("2d", { alpha: false, colorSpace: "srgb" }) ||
  tasteFrameEl.getContext("2d", { alpha: false });
const tasteVideos = {
  light: tasteStageEl.querySelector('[data-band="light"]'),
  medium: tasteStageEl.querySelector('[data-band="medium"]'),
  heavy: tasteStageEl.querySelector('[data-band="heavy"]'),
};
const taste = {
  shown: "medium",
  desired: "medium",
  holding: false,
  token: 0,
  dir: 1,
  ping: 0,
  pingAt: 0,
};

if (tasteCtx) {
  tasteCtx.fillStyle = TASTE_CANVAS;
  tasteCtx.fillRect(0, 0, tasteFrameEl.width, tasteFrameEl.height);
}

Object.values(tasteVideos).forEach((video) => {
  video.muted = true;
  video.loop = false;
  video.playsInline = true;
  video.preload = "auto";
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
  video.addEventListener("seeked", () => {
    if (video === tasteVideos[taste.shown]) blitTaste();
  });
});

function tasteBand(value) {
  const amount = Number(value);
  if (amount <= 33) return "light";
  if (amount <= 66) return "medium";
  return "heavy";
}

function tasteProgress(video) {
  const duration = video.duration;
  if (!duration || !Number.isFinite(duration)) return 0;
  return video.currentTime / duration;
}

function seekTasteRatio(video, ratio) {
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      video.removeEventListener("seeked", onSeeked);
      resolve();
    };
    const onSeeked = () => finish();
    const apply = () => {
      const duration = video.duration;
      if (!duration || !Number.isFinite(duration)) {
        finish();
        return;
      }
      let time = Math.min(Math.max(ratio, 0), 1) * duration;
      if (time >= duration) time = 0;
      if (Math.abs(video.currentTime - time) < 0.04) {
        finish();
        return;
      }
      video.addEventListener("seeked", onSeeked);
      try {
        video.currentTime = time;
      } catch (error) {
        finish();
      }
    };
    if (video.readyState >= 1 && Number.isFinite(video.duration)) apply();
    else video.addEventListener("loadedmetadata", apply, { once: true });
    window.setTimeout(finish, 700);
  });
}

function blitTaste() {
  const video = tasteVideos[taste.shown];
  if (!tasteCtx || !video || video.readyState < 2) return;
  try {
    tasteCtx.drawImage(video, 0, 0, tasteFrameEl.width, tasteFrameEl.height);
  } catch (error) {}
}

function paintTasteBand(band) {
  Object.entries(tasteVideos).forEach(([name, video]) => {
    const active = name === band;
    video.classList.toggle("is-active", active);
    if (!active) video.pause();
  });
  blitTaste();
}

function stopTastePing() {
  if (taste.ping) {
    cancelAnimationFrame(taste.ping);
    taste.ping = 0;
  }
}

function startTastePing() {
  stopTastePing();
  taste.pingAt = performance.now();
  const step = (now) => {
    if (!taste.holding) {
      taste.ping = 0;
      return;
    }
    const video = tasteVideos[taste.shown];
    const duration = video && video.duration;
    const dt = Math.min(0.05, (now - taste.pingAt) / 1000);
    taste.pingAt = now;
    if (!video || !duration || !Number.isFinite(duration)) {
      taste.ping = requestAnimationFrame(step);
      return;
    }
    if (taste.dir >= 0) {
      if (video.paused) {
        const pending = video.play();
        if (pending && typeof pending.catch === "function") pending.catch(() => {});
      }
      if (video.currentTime >= duration - Math.max(1 / 24, dt)) {
        taste.dir = -1;
        video.pause();
        try { video.currentTime = Math.max(0, duration - dt); } catch (error) {}
      }
    } else {
      if (!video.paused) video.pause();
      const next = video.currentTime - dt;
      if (next <= 0.02) {
        taste.dir = 1;
        try { video.currentTime = 0; } catch (error) {}
        const pending = video.play();
        if (pending && typeof pending.catch === "function") pending.catch(() => {});
      } else {
        try { video.currentTime = next; } catch (error) {}
      }
    }
    blitTaste();
    taste.ping = requestAnimationFrame(step);
  };
  taste.ping = requestAnimationFrame(step);
}

function playTaste() {
  const video = tasteVideos[taste.shown];
  if (!video) return;
  startTastePing();
}

function pauseTaste() {
  stopTastePing();
  Object.values(tasteVideos).forEach((video) => video.pause());
  blitTaste();
}

function switchTasteBand(band) {
  taste.desired = band;
  if (band === taste.shown) {
    taste.token += 1;
    if (taste.holding) playTaste();
    else pauseTaste();
    return;
  }
  const token = ++taste.token;
  const from = tasteVideos[taste.shown];
  const to = tasteVideos[band];
  const ratio = tasteProgress(from);
  if (taste.holding) {
    const pending = to.play();
    if (pending && typeof pending.catch === "function") pending.catch(() => {});
  }
  seekTasteRatio(to, ratio).then(() => {
    if (token !== taste.token || state.chapter !== TASTE_CHAPTER || taste.desired !== band) {
      if (!taste.holding) to.pause();
      return;
    }
    const reveal = () => {
      if (token !== taste.token || state.chapter !== TASTE_CHAPTER || taste.desired !== band) return;
      taste.shown = band;
      paintTasteBand(band);
      if (taste.holding) playTaste();
      else to.pause();
    };
    const latest = tasteProgress(from);
    if (Math.abs(latest - ratio) > 0.015 || Math.abs(tasteProgress(to) - latest) > 0.02) {
      seekTasteRatio(to, latest).then(reveal);
      return;
    }
    reveal();
  });
}

function syncTasteVideo() {
  if (state.chapter !== TASTE_CHAPTER) return;
  const band = tasteBand(rangeEl.value);
  if (band === taste.desired && band === taste.shown) return;
  switchTasteBand(band);
}

function parkTasteStart(video, entry) {
  const park = () => {
    if (taste.entry !== entry || video.dataset.engaged === "1") return;
    if (taste.holding && video === tasteVideos[taste.shown]) return;
    video.pause();
    if (video.currentTime > 0.05) return;
    if (video.readyState >= 2 && video.currentTime < 0.001) {
      try { video.currentTime = 0.001; } catch (error) {}
    }
    if (video === tasteVideos[taste.shown]) blitTaste();
  };
  if (video.readyState >= 2) park();
  else video.addEventListener("loadeddata", park, { once: true });
}

function warmTasteVideos() {
  Object.values(tasteVideos).forEach((video) => {
    if (video.dataset.warmed === "1") return;
    const warm = () => {
      if (video.dataset.warmed === "1" || state.chapter === TASTE_CHAPTER) return;
      const pending = video.play();
      if (!pending || typeof pending.then !== "function") return;
      pending.then(() => {
        video.dataset.warmed = "1";
        if (state.chapter === TASTE_CHAPTER || video.dataset.engaged === "1") {
          if (!(taste.holding && video === tasteVideos[taste.shown])) video.pause();
          return;
        }
        video.pause();
        try { video.currentTime = 0; } catch (error) {}
      }).catch(() => {});
    };
    if (video.readyState >= 2) warm();
    else video.addEventListener("canplay", warm, { once: true });
  });
}

function enterTaste() {
  modelEl.hidden = true;
  livelyEl.hidden = true;
  taste.holding = false;
  taste.dir = 1;
  stopTastePing();
  taste.token += 1;
  taste.entry = (taste.entry || 0) + 1;
  rangeEl.value = String(SLIDER_START);
  const band = tasteBand(rangeEl.value);
  taste.shown = band;
  taste.desired = band;
  Object.values(tasteVideos).forEach((video) => {
    video.dataset.engaged = "";
    video.pause();
    parkTasteStart(video, taste.entry);
  });
  paintTasteBand(band);
  const shown = tasteVideos[band];
  if (shown) {
    if (shown.readyState >= 2) blitTaste();
    else shown.addEventListener("loadeddata", blitTaste, { once: true });
  }
  warmTasteVideos();
}

function leaveTaste() {
  taste.holding = false;
  taste.dir = 1;
  taste.token += 1;
  pauseTaste();
  tasteStageEl.classList.remove("is-on", "is-above", "is-drop-in", "is-drop-out");
  tasteStageEl.style.opacity = "";
}

function showTasteStage() {
  tasteStageEl.classList.remove("is-above", "is-drop-in", "is-drop-out");
  tasteStageEl.classList.add("is-on");
  tasteStageEl.style.opacity = "";
}

const smokeStageEl = document.querySelector("#smoke-stage");
const smokeFrameEl = document.querySelector("#smoke-frame");
const SMOKE_FRAMES = 49;
const smokeImages = [];

function smokeFrameSrc(index) {
  return `asset/video/smoke/${String(index).padStart(2, "0")}.jpg?v=floral`;
}

function smokeFrameIndex() {
  const ratio = Math.min(Math.max(Number(rangeEl.value) / 100, 0), 1);
  return Math.round(ratio * (SMOKE_FRAMES - 1));
}

function syncSmoke() {
  if (state.chapter !== SMELL_CHAPTER || !smokeFrameEl) return;
  const index = smokeFrameIndex();
  if (smokeFrameEl.dataset.frame === String(index)) return;
  smokeFrameEl.dataset.frame = String(index);
  const ready = smokeImages[index];
  smokeFrameEl.src = ready && ready.complete && ready.naturalWidth ? ready.src : smokeFrameSrc(index);
}

function warmSmoke() {
  if (smokeImages.length === SMOKE_FRAMES) return;
  for (let index = 0; index < SMOKE_FRAMES; index += 1) {
    const image = new Image();
    image.src = smokeFrameSrc(index);
    smokeImages[index] = image;
  }
}

function enterSmell() {
  modelEl.hidden = true;
  livelyEl.hidden = true;
  rangeEl.value = String(SLIDER_START);
  syncSmoke();
  warmSmoke();
  warmFinishTower();
}

function leaveSmell() {
  smokeStageEl.classList.remove("is-on", "is-above", "is-drop-in", "is-drop-out");
  smokeStageEl.style.opacity = "";
}

function showSmokeStage() {
  smokeStageEl.classList.remove("is-above", "is-drop-in", "is-drop-out");
  smokeStageEl.classList.add("is-on");
  smokeStageEl.style.opacity = "";
}

function dropSmokeIn() {
  const chapter = state.chapter;
  hideSheetForDrop();
  smokeStageEl.classList.remove("is-above", "is-drop-in", "is-drop-out");
  smokeStageEl.style.opacity = "0";
  syncSmoke();
  return new Promise((resolve) => {
    const start = () => {
      if (state.chapter !== chapter || state.phase !== "story") {
        if (state.chapter === chapter) showSmokeStage();
        showSheetAfterDrop();
        resolve();
        return;
      }
      smokeStageEl.classList.add("is-on", "is-above");
      smokeStageEl.style.opacity = "1";
      requestAnimationFrame(() => {
        smokeStageEl.classList.remove("is-above");
        smokeStageEl.classList.add("is-drop-in");
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          smokeStageEl.removeEventListener("animationend", done);
          window.clearTimeout(timer);
          smokeStageEl.classList.remove("is-drop-in");
          smokeStageEl.style.opacity = "";
          showSheetAfterDrop();
          resolve();
        };
        const done = (event) => {
          if (event.animationName !== "smoke-drop-in") return;
          finish();
        };
        const timer = window.setTimeout(finish, 1200);
        smokeStageEl.addEventListener("animationend", done);
      });
    };
    requestAnimationFrame(start);
  });
}

function dropSmokeOut() {
  hideSheetForDrop();
  smokeStageEl.classList.remove("is-above", "is-drop-in", "is-drop-out");
  void smokeStageEl.offsetWidth;
  smokeStageEl.classList.add("is-on", "is-drop-out");
  smokeStageEl.style.opacity = "";
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      smokeStageEl.removeEventListener("animationend", done);
      window.clearTimeout(timer);
      smokeStageEl.classList.remove("is-drop-out", "is-on");
      smokeStageEl.style.opacity = "";
      resolve();
    };
    const done = (event) => {
      if (event.animationName !== "smoke-drop-out") return;
      finish();
    };
    const timer = window.setTimeout(finish, 1000);
    smokeStageEl.addEventListener("animationend", done);
  });
}

function dropTasteIn() {
  const chapter = state.chapter;
  hideSheetForDrop();
  tasteStageEl.classList.remove("is-above", "is-drop-in", "is-drop-out");
  tasteStageEl.style.opacity = "0";
  return new Promise((resolve) => {
    const start = () => {
      if (state.chapter !== chapter || state.phase !== "story") {
        if (state.chapter === chapter) showTasteStage();
        showSheetAfterDrop();
        resolve();
        return;
      }
      tasteStageEl.classList.add("is-on", "is-above");
      tasteStageEl.style.opacity = "1";
      requestAnimationFrame(() => {
        tasteStageEl.classList.remove("is-above");
        tasteStageEl.classList.add("is-drop-in");
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          tasteStageEl.removeEventListener("animationend", done);
          window.clearTimeout(timer);
          tasteStageEl.classList.remove("is-drop-in");
          tasteStageEl.style.opacity = "";
          showSheetAfterDrop();
          resolve();
        };
        const done = (event) => {
          if (event.animationName !== "taste-drop-in") return;
          finish();
        };
        const timer = window.setTimeout(finish, 1200);
        tasteStageEl.addEventListener("animationend", done);
      });
    };
    requestAnimationFrame(start);
  });
}

function dropTasteOut() {
  taste.holding = false;
  taste.token += 1;
  pauseTaste();
  hideSheetForDrop();
  tasteStageEl.classList.remove("is-above", "is-drop-in", "is-drop-out");
  void tasteStageEl.offsetWidth;
  tasteStageEl.classList.add("is-on", "is-drop-out");
  tasteStageEl.style.opacity = "";
  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      tasteStageEl.removeEventListener("animationend", done);
      window.clearTimeout(timer);
      tasteStageEl.classList.remove("is-drop-out", "is-on");
      tasteStageEl.style.opacity = "";
      resolve();
    };
    const done = (event) => {
      if (event.animationName !== "taste-drop-out") return;
      finish();
    };
    const timer = window.setTimeout(finish, 1000);
    tasteStageEl.addEventListener("animationend", done);
  });
}

function holdTaste(event) {
  if (state.chapter !== TASTE_CHAPTER || !tasteStageEl.classList.contains("is-on")) return;
  if (tasteStageEl.classList.contains("is-drop-in") || tasteStageEl.classList.contains("is-drop-out") || tasteStageEl.classList.contains("is-above")) return;
  if (event.pointerType === "mouse" && event.button !== 0) return;
  dismissOrbitHint();
  taste.holding = true;
  const video = tasteVideos[taste.shown];
  if (video) video.dataset.engaged = "1";
  playTaste();
}

function releaseTaste() {
  if (!taste.holding && Object.values(tasteVideos).every((video) => video.paused)) return;
  taste.holding = false;
  pauseTaste();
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
  if (index <= 2) rangeEl.value = String(SLIDER_START);
  syncChapterObject();
}

function orbitRadius(orbit) {
  const match = String(orbit).match(/([\d.]+)\s*m/);
  return match ? Number(match[1]) : 3.1;
}

function chapterOrbit(index) {
  if (index === 0) return CLOTH_ORBIT;
  if (index === 2) return CUP_ORBIT;
  if (index === 3) return SIGHT_ORBIT;
  if (index === TASTE_CHAPTER) return TASTE_ORBIT;
  return ROCK_ORBIT;
}

function chapterClosest(index) {
  if (index === 0) return CLOTH_MIN_RADIUS;
  if (index === 2) return CUP_MIN_RADIUS;
  if (index === 3) return SIGHT_MIN_RADIUS;
  if (index === TASTE_CHAPTER) return TASTE_MIN_RADIUS;
  return ROCK_MIN_RADIUS;
}

function farthestRadius(orbit) {
  return Math.round((orbitRadius(orbit) / 0.7) * 100) / 100;
}

function frameChapterCamera(index) {
  const orbit = chapterOrbit(index);
  const closest = chapterClosest(index);
  setZoomLimits(modelEl, closest, farthestRadius(orbit));
  setZoomLimits(livelyEl, closest, farthestRadius(orbit));
  modelEl.cameraTarget = "auto";
  livelyEl.cameraTarget = "auto";
  setOrbit(modelEl, orbit, true);
  syncRockCamera(true);
  refreshClothShadow();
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
  if (state.chapter === TASTE_CHAPTER) return dropTasteIn();
  if (state.chapter === SMELL_CHAPTER) return dropSmokeIn();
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
      modelEl.addEventListener("load", () => {
        modelEl.dataset.pending = "";
        requestAnimationFrame(start);
      }, { once: true });
    }
  });
}

function dropModelOut() {
  if (state.chapter === TASTE_CHAPTER) return dropTasteOut();
  if (state.chapter === SMELL_CHAPTER) return dropSmokeOut();
  hideSheetForDrop();
  clearModelMotion();
  void modelEl.offsetWidth;
  modelEl.classList.add("is-drop-out");
  livelyEl.classList.add("is-drop-out");
  return new Promise((resolve) => {
    const finish = (event) => {
      if (event.animationName !== "model-drop-out") return;
      modelEl.removeEventListener("animationend", finish);
      modelEl.style.visibility = "hidden";
      syncRockLook();
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    };
    modelEl.addEventListener("animationend", finish);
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

function syncRockCamera(snap) {
  if (!overlaySrc() || livelyEl.hidden || !modelEl.loaded) return;
  const orbit = modelEl.getCameraOrbit();
  setOrbit(livelyEl, `${orbit.theta}rad ${orbit.phi}rad ${orbit.radius}m`);
}

function modelFile(viewer) {
  return String(viewer.src || "").split("/").pop().split("?")[0];
}

function syncRockLook() {
  const src = overlaySrc();
  const show = Boolean(src) && !modelEl.hidden && modelEl.style.visibility !== "hidden";
  livelyEl.hidden = !show;
  if (!show) return;
  const mix = Number(rangeEl.value) / 100;
  if (modelFile(livelyEl) !== src.split("/").pop()) {
    livelyEl.dataset.pending = "1";
    livelyEl.src = src;
    livelyEl.style.opacity = "0";
  } else {
    if (livelyEl.loaded) livelyEl.dataset.pending = "";
    livelyEl.style.opacity = livelyEl.loaded ? String(mix) : "0";
  }
  syncRockCamera(true);
}

function syncChapterObject() {
  syncClothFrame();
  syncRockLook();
  syncTasteVideo();
  syncSmoke();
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

function warmFinishTower() {
  if (warmFinishTower.started) return;
  warmFinishTower.started = true;
  finishClothEl.src = CHAPTER_MODELS[0];
  finishRockEl.src = CHAPTER_MODELS[1];
  finishRockLivelyEl.src = ROCK_LIVELY;
  finishCupEl.src = CHAPTER_MODELS[2];
  finishCupLivelyEl.src = CUP_LIGHT;
  finishLeafEl.src = CHAPTER_MODELS[3];
}

function bindFinishViewer(viewer, src, onReady) {
  const file = src.split("/").pop().split("?")[0];
  const apply = () => {
    if (typeof onReady === "function") onReady(viewer);
  };
  if (modelFile(viewer) === file && viewer.loaded) {
    apply();
    return;
  }
  viewer.addEventListener("load", apply, { once: true });
  if (modelFile(viewer) !== file) viewer.src = src;
}

function setFinishMix(overlay, amount) {
  overlay.style.opacity = String(Math.min(Math.max(Number(amount) / 100, 0), 1));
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

function applyFinishLeaf() {
  const material = leafMaterialOf(finishLeafEl);
  if (!material) return;
  if (material.normalMap) {
    material.normalMap.channel = 1;
    material.normalMap.colorSpace = "";
    material.normalMap.needsUpdate = true;
  }
  if (material.normalScale) material.normalScale.set(2.4, -2.4);
  installSightHue(material);
  const pbr = finishLeafEl.model && finishLeafEl.model.materials[0] && finishLeafEl.model.materials[0].pbrMetallicRoughness;
  if (pbr) pbr.setBaseColorFactor([1, 1, 1, 1]);
  sightHueUniforms.shift.value = 1;
  sightHueUniforms.hue.value = keptHue(sight.hue) / 360;
  sightHueUniforms.sat.value = sight.sat;
  sightHueUniforms.value.value = sight.value;
  finishLeafEl.createTexture(SIGHT_HEIGHT).then((texture) => {
    const symbols = Object.getOwnPropertySymbols(texture);
    const set = texture[symbols.find((symbol) => String(symbol) === "Symbol(correlatedObjects)")];
    const map = set ? [...set][0] : null;
    const current = leafMaterialOf(finishLeafEl);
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
    const scene = viewerScene(finishLeafEl);
    if (scene && typeof scene.queueRender === "function") scene.queueRender();
  }).catch(() => {});
  const scene = viewerScene(finishLeafEl);
  if (scene && typeof scene.queueRender === "function") scene.queueRender();
}

function resetFinishMood() {
  state.mood = "";
  finishChips.forEach((chip) => chip.classList.remove("is-on"));
  finishSaveEl.classList.remove("is-ready");
  finishSaveEl.classList.add("is-idle");
  finishSaveEl.setAttribute("aria-disabled", "true");
}

function showFinish() {
  closeMemo();
  leaveSmell();
  leaveTaste();
  warmFinishTower();
  bindFinishViewer(finishClothEl, CHAPTER_MODELS[0], () => applyClothFrame(finishClothEl, picks.cloth));
  bindFinishViewer(finishRockEl, CHAPTER_MODELS[1]);
  bindFinishViewer(finishRockLivelyEl, ROCK_LIVELY, () => setFinishMix(finishRockLivelyEl, picks.rock));
  bindFinishViewer(finishCupEl, CHAPTER_MODELS[2]);
  bindFinishViewer(finishCupLivelyEl, CUP_LIGHT, () => setFinishMix(finishCupLivelyEl, picks.cup));
  bindFinishViewer(finishLeafEl, CHAPTER_MODELS[3], applyFinishLeaf);
  setFinishMix(finishRockLivelyEl, picks.rock);
  setFinishMix(finishCupLivelyEl, picks.cup);
  resetFinishMood();
  const tower = document.querySelector("#finish-tower");
  tower.classList.remove("is-in");
  void tower.offsetWidth;
  tower.classList.add("is-in");
  showScreen("finish");
}

function syncMemoToggles(open) {
  [memoToggleEl, finishMemoToggleEl].forEach((button) => {
    if (!button) return;
    button.classList.toggle("is-open", open);
    button.setAttribute("aria-label", open ? "메모 닫기" : "메모");
  });
}

function openMemo() {
  state.memoOpen = true;
  frame.dataset.memo = "open";
  screens.chapter.dataset.memo = "open";
  screens.finish.dataset.memo = "open";
  memoSheetEl.hidden = false;
  syncMemoToggles(true);
}

function closeMemo() {
  state.memoOpen = false;
  frame.dataset.memo = "";
  screens.chapter.dataset.memo = "";
  screens.finish.dataset.memo = "";
  memoSheetEl.hidden = true;
  syncMemoToggles(false);
}

memoToggleEl.addEventListener("click", () => {
  if (state.memoOpen) closeMemo();
  else openMemo();
});

finishMemoToggleEl.addEventListener("click", () => {
  if (state.memoOpen) closeMemo();
  else openMemo();
});

memoSaveEl.addEventListener("click", closeMemo);

function goHome() {
  closeMemo();
  restoreHomeLoop();
  showScreen("home");
}

document.querySelectorAll('[data-action="home"]').forEach((button) => {
  button.addEventListener("click", goHome);
});

document.querySelectorAll(".memo-photo input").forEach((input) => {
  input.addEventListener("change", () => {
    const file = input.files && input.files[0];
    if (!file) return;
    const slot = input.closest(".memo-photo");
    const preview = slot.querySelector(".memo-photo-preview");
    const icon = slot.querySelector(".memo-photo-icon");
    preview.src = URL.createObjectURL(file);
    preview.hidden = false;
    icon.hidden = true;
  });
});

document.querySelector(".home-bar-archive").addEventListener("click", () => {
  showScreen("archive");
});

document.querySelector(".home-bar-close").addEventListener("click", () => {
  showScreen("home");
});

homeObjectEl.addEventListener("click", (event) => {
  event.preventDefault();
});

let homePointer = null;
let homeWheelLift = 0;
let homeWheelTimer = 0;

function startHomeTouchPlay() {
  if (state.homeRewinding || state.screen !== "home") return;
  if (!screens.home.classList.contains("is-cutting")) {
    revealHomeCut();
    try {
      homeCutEl.currentTime = 0;
    } catch (error) {}
  }
  state.homeScrubbed = true;
  homeCutEl.muted = true;
  homeCutEl.playbackRate = 1;
  if (!state.homeCutting) {
    state.homeCutting = true;
    homeCutEl.play().catch(() => {});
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
  if (state.homeRewinding) return;
  const slop = HOME_SCRUB_SLOP * frameScale();
  const range = HOME_DRAG_RANGE * frameScale();
  if (!state.homeScrubbing && lifted < slop) return;
  beginHomeScrub();
  const progress = Math.min(1, Math.max(0, lifted / range));
  const played = scrubHomeCut(progress);
  if (played >= HOME_DRAG_FINISH) {
    window.clearTimeout(homeWheelTimer);
    homePointer = null;
    showStatus();
  }
}

screens.home.addEventListener("pointerdown", (event) => {
  if (state.screen !== "home") return;
  if (state.homeRewinding) return;
  if (event.target.closest(".home-bar-link")) return;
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
  if (wasScrubbing) finishHomeCut();
});

screens.home.addEventListener("pointercancel", () => {
  if (!homePointer) return;
  const wasScrubbing = homePointer.scrubbing;
  homePointer = null;
  if (wasScrubbing) finishHomeCut();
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

document.querySelector("#start-tea").addEventListener("click", () => {
  showStory(0);
});

let modelLeaving = false;

continueEl.addEventListener("click", async () => {
  if (modelLeaving || state.memoOpen) return;
  if (state.phase === "story") {
    showAsk();
    return;
  }
  if (state.phase === "color") {
    if (!state.colorPicked) return;
    showBrightness();
    return;
  }
  if (!state.sliderTouched) return;
  rememberPick();
  if (state.chapter <= TASTE_CHAPTER) {
    modelLeaving = true;
    const nextIndex = state.chapter + 1;
    await dropModelOut();
    await showStory(nextIndex);
    modelLeaving = false;
    return;
  }
  if (state.chapter === SMELL_CHAPTER) {
    modelLeaving = true;
    await dropSmokeOut();
    showFinish();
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

finishChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    state.mood = chip.dataset.mood;
    finishChips.forEach((item) => item.classList.toggle("is-on", item === chip));
    finishSaveEl.classList.remove("is-idle");
    finishSaveEl.classList.add("is-ready");
    finishSaveEl.setAttribute("aria-disabled", "false");
  });
});

const ARCHIVE_CARD_WIDTH = 230;
const ARCHIVE_CARD_HEIGHT = 409;
const FINISH_SHOT_SCALE = 2;
const FINISH_LAYER_BOX = {
  cloth: { x: 220, y: 530, w: 394, h: 300 },
  rock: { x: 236, y: 428, w: 362, h: 250 },
  cup: { x: 244, y: 350, w: 346, h: 230 },
  leaf: { x: 244, y: 248, w: 346, h: 230 },
  taste: { x: 232, y: 118, w: 370, h: 310 },
};
const ARCHIVE_STACK_CROP = { x: 220, y: 108, w: 394, h: 700 };

function loadFinishImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function finishLayerShot(viewer) {
  if (!viewer || viewer.hidden) return "";
  const opacity = Number(getComputedStyle(viewer).opacity);
  if (opacity <= 0) return "";
  try {
    if (typeof viewer.toDataURL === "function") return viewer.toDataURL("image/png");
  } catch (error) {}
  const canvas = viewer.shadowRoot && viewer.shadowRoot.querySelector("canvas");
  try {
    return canvas ? canvas.toDataURL("image/png") : "";
  } catch (error) {
    return "";
  }
}

function drawContainedImage(context, image, x, y, width, height) {
  const natW = image.naturalWidth || image.width;
  const natH = image.naturalHeight || image.height;
  if (!natW || !natH) return;
  const scale = Math.min(width / natW, height / natH);
  const dw = natW * scale;
  const dh = natH * scale;
  context.drawImage(image, x + (width - dw) / 2, y + (height - dh) / 2, dw, dh);
}

function punchBackdrop(ctx, width, height) {
  const image = ctx.getImageData(0, 0, width, height);
  const pixels = image.data;
  const at = (x, y) => (y * width + x) * 4;
  const corners = [at(0, 0), at(width - 1, 0), at(0, height - 1), at(width - 1, height - 1)];
  if (corners.every((i) => pixels[i + 3] < 24)) return;
  const r = corners.reduce((sum, i) => sum + pixels[i], 0) / 4;
  const g = corners.reduce((sum, i) => sum + pixels[i + 1], 0) / 4;
  const b = corners.reduce((sum, i) => sum + pixels[i + 2], 0) / 4;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max === 0 ? 0 : (max - min) / max;
  if (sat > 0.12 && min > 40) return;
  const thresh = 22;
  for (let i = 0; i < pixels.length; i += 4) {
    if (
      Math.abs(pixels[i] - r) <= thresh &&
      Math.abs(pixels[i + 1] - g) <= thresh &&
      Math.abs(pixels[i + 2] - b) <= thresh
    ) {
      pixels[i + 3] = 0;
    }
  }
  ctx.putImageData(image, 0, 0);
}

function layerSourceCanvas(source) {
  const canvas = document.createElement("canvas");
  canvas.width = source.width || source.naturalWidth;
  canvas.height = source.height || source.naturalHeight;
  if (!canvas.width || !canvas.height) return null;
  const ctx = canvas.getContext("2d", { alpha: true });
  ctx.drawImage(source, 0, 0);
  punchBackdrop(ctx, canvas.width, canvas.height);
  return canvas;
}

async function captureViewer(viewer) {
  if (!viewer || viewer.hidden) return null;
  const opacity = Number(getComputedStyle(viewer).opacity);
  if (opacity <= 0) return null;
  const glCanvas = viewer.shadowRoot && viewer.shadowRoot.querySelector("canvas");
  try {
    if (glCanvas && glCanvas.width) {
      const source = layerSourceCanvas(glCanvas);
      if (source) return { source, opacity };
    }
  } catch (error) {}
  const shot = finishLayerShot(viewer);
  if (!shot || shot.length < 32) return null;
  try {
    const source = layerSourceCanvas(await loadFinishImage(shot));
    return source ? { source, opacity } : null;
  } catch (error) {
    return null;
  }
}

function drawLayerBox(context, source, box, scale, opacity) {
  context.globalAlpha = opacity;
  context.drawImage(source, box.x * scale, box.y * scale, box.w * scale, box.h * scale);
  context.globalAlpha = 1;
}

function hexRgb(hex) {
  return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
}

function stackPixelBounds(context, width, height, fill) {
  const pixels = context.getImageData(0, 0, width, height).data;
  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < height; y += 2) {
    for (let x = 0; x < width; x += 2) {
      const i = (y * width + x) * 4;
      if (pixels[i + 3] < 12) continue;
      if (
        Math.abs(pixels[i] - fill[0]) < 12 &&
        Math.abs(pixels[i + 1] - fill[1]) < 12 &&
        Math.abs(pixels[i + 2] - fill[2]) < 12
      ) {
        continue;
      }
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }
  if (maxX < minX) {
    return {
      x: ARCHIVE_STACK_CROP.x,
      y: ARCHIVE_STACK_CROP.y,
      w: ARCHIVE_STACK_CROP.w,
      h: ARCHIVE_STACK_CROP.h,
    };
  }
  return { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 };
}

function cardCrop(bounds, width, height) {
  const aspect = ARCHIVE_CARD_WIDTH / ARCHIVE_CARD_HEIGHT;
  const pad = Math.round(Math.max(bounds.w, bounds.h) * 0.06);
  let x = bounds.x - pad;
  let y = bounds.y - pad;
  let w = bounds.w + pad * 2;
  let h = bounds.h + pad * 2;
  if (w / h > aspect) {
    h = w / aspect;
    y = bounds.y + bounds.h / 2 - h / 2;
  } else {
    w = h * aspect;
    x = bounds.x + bounds.w / 2 - w / 2;
  }
  if (w > width || h > height) {
    const fit = Math.min(width / w, height / h);
    w *= fit;
    h *= fit;
    x = bounds.x + bounds.w / 2 - w / 2;
    y = bounds.y + bounds.h / 2 - h / 2;
  }
  x = Math.min(Math.max(0, x), width - w);
  y = Math.min(Math.max(0, y), height - h);
  return { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) };
}

async function snapshotFinishTower() {
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const scale = FINISH_SHOT_SCALE;
  const width = 834 * scale;
  const height = 830 * scale;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { alpha: true, colorSpace: "srgb" }) || canvas.getContext("2d");
  context.fillStyle = CANVAS_ARCHIVE;
  context.fillRect(0, 0, width, height);

  const layers = [
    [finishClothEl, FINISH_LAYER_BOX.cloth],
    [finishRockEl, FINISH_LAYER_BOX.rock],
    [finishRockLivelyEl, FINISH_LAYER_BOX.rock],
    [finishCupEl, FINISH_LAYER_BOX.cup],
    [finishCupLivelyEl, FINISH_LAYER_BOX.cup],
    [finishLeafEl, FINISH_LAYER_BOX.leaf],
  ];
  for (const [viewer, box] of layers) {
    const captured = await captureViewer(viewer);
    if (!captured) continue;
    drawLayerBox(context, captured.source, box, scale, captured.opacity);
  }

  try {
    const tasteSrc = (finishTasteEl && (finishTasteEl.currentSrc || finishTasteEl.src)) || "asset/image/0002.png";
    const tasteImage = await loadFinishImage(tasteSrc);
    drawContainedImage(
      context,
      tasteImage,
      FINISH_LAYER_BOX.taste.x * scale,
      FINISH_LAYER_BOX.taste.y * scale,
      FINISH_LAYER_BOX.taste.w * scale,
      FINISH_LAYER_BOX.taste.h * scale
    );
  } catch (error) {}

  const crop = cardCrop(stackPixelBounds(context, width, height, hexRgb(CANVAS_ARCHIVE)), width, height);
  const output = document.createElement("canvas");
  output.width = ARCHIVE_CARD_WIDTH * scale;
  output.height = ARCHIVE_CARD_HEIGHT * scale;
  const out = output.getContext("2d", { colorSpace: "srgb" }) || output.getContext("2d");
  out.fillStyle = CANVAS_ARCHIVE;
  out.fillRect(0, 0, output.width, output.height);
  out.drawImage(canvas, crop.x, crop.y, crop.w, crop.h, 0, 0, output.width, output.height);
  return output.toDataURL("image/png");
}

function placeArchivePhoto(dataUrl) {
  const cards = [...document.querySelectorAll(".archive-card")];
  const card = cards.find((item) => !item.querySelector(".archive-card-photo")) || cards[0];
  if (!card) return;
  card.replaceChildren();
  const photo = document.createElement("img");
  photo.className = "archive-card-photo";
  photo.src = dataUrl;
  photo.alt = "우롱차";
  const heart = document.createElement("span");
  heart.className = "archive-heart";
  const icon = document.createElement("img");
  icon.src = "asset/icon/archive-heart.svg";
  icon.alt = "";
  icon.width = 30;
  icon.height = 30;
  heart.append(icon);
  card.append(photo, heart);
}

finishSaveEl.addEventListener("click", async () => {
  if (!state.mood || state.memoOpen || finishSaveEl.dataset.saving === "1") return;
  finishSaveEl.dataset.saving = "1";
  try {
    const photo = await snapshotFinishTower();
    if (photo) placeArchivePhoto(photo);
  } finally {
    finishSaveEl.dataset.saving = "";
    showScreen("archive");
  }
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
  if (event.detail && event.detail.source === "user-interaction") dismissOrbitHint();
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

tasteStageEl.addEventListener("pointerdown", holdTaste);
tasteStageEl.addEventListener("pointerup", releaseTaste);
tasteStageEl.addEventListener("pointercancel", releaseTaste);
tasteStageEl.addEventListener("pointerleave", (event) => {
  if (event.relatedTarget && tasteStageEl.contains(event.relatedTarget)) return;
  releaseTaste();
});
tasteStageEl.addEventListener("touchstart", (event) => {
  holdTaste(event);
  if (event.cancelable) event.preventDefault();
}, { passive: false });
tasteStageEl.addEventListener("touchend", releaseTaste);
tasteStageEl.addEventListener("touchcancel", releaseTaste);
tasteStageEl.addEventListener("touchmove", (event) => {
  if (state.chapter !== TASTE_CHAPTER) return;
  event.preventDefault();
}, { passive: false });
tasteStageEl.addEventListener("dragstart", (event) => event.preventDefault());
tasteStageEl.addEventListener("contextmenu", (event) => event.preventDefault());
warmTasteVideos();
warmSmoke();

setCanvas(screenCanvas(state.screen));
fitFrame();
window.addEventListener("resize", fitFrame);
window.addEventListener("orientationchange", () => setTimeout(fitFrame, 50));
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", fitFrame);
  window.visualViewport.addEventListener("scroll", fitFrame);
}
homeLoopEl.play().catch(() => {});
warmHomeCut();

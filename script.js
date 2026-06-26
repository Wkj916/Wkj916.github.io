const translations = {
  zh: {
    heroEyebrow: "實踐者 × 沉著思考者 × 先行者",
    heroName: "吳奎縉",
    heroTag: "音樂與運動是我的節奏來源",
    heroIntro: "我畢業於建國中學，目前是一位台北醫學大學的學生，就讀藥學系臨床藥學組。我的興趣是音樂和運動，假日有時間的時候也喜歡追劇。",
    heroPrimary: "探索我的故事",
    heroSecondary: "聯繫我",
    stat1: "跨國概念案",
    stat2: "客戶回訪率",
    stat3: "咖啡與靈感",
    floatingLabel: "",
    floatingTitle: "把節奏與熱血帶進生活每一刻",
    marquee1: "星際動畫 × 互動品牌 × 量子咖啡 × 夜間工作流",
    marquee2: "光影研究 × UI 魔法 × 低調鋼琴 × 霧氣城市",
    aboutEyebrow: "關於我",
    aboutTitle: "我把日常變成可被記住的現象。",
    aboutText: "從 2018 年起，我在品牌、產品與空間設計之間穿梭，打造出兼具情緒與功能的感官層級。我的作品常常像一段有節奏的旅程，能從第一眼吸引人，進而讓人想停留更久。",
    milestone1Title: "在海邊工作室啟程",
    milestone1Text: "創造了第一個以光影為核心的品牌故事系統，讓一間小型甜點店在短短三週內爆紅。",
    milestone2Title: "跨界加入 AI 產品設計",
    milestone2Text: "協助啟動一支會說話的數位助手，讓複雜流程變成像聊天一樣自然的介面。",
    milestone3Title: "打造城市中的夢境節點",
    milestone3Text: "將展覽、空間與互動裝置串成一個能讓人停下腳步的沉浸場景。",
    showcaseEyebrow: "作品集",
    showcaseTitle: "一點點未來感，一點點俐落手感。",
    project1Title: "月光行動品牌",
    project1Text: "為夜間出行品牌打造出一套像流星劃過天空的可視化系統。",
    project2Title: "雲端夢境展",
    project2Text: "把投影、聲音與數據變成一場可互動的迷霧城市漫遊。",
    project3Title: "星際工作室網站",
    project3Text: "以混合式動畫讓頁面像一台全新發表的筆電一樣，帶著光澤與節奏。",
    contactEyebrow: "聯絡我",
    contactTitle: "若你也喜歡把平凡的日子變得有點不可思議，歡迎聯絡。",
    contactText: "我常在夜晚整理靈感，白天把想法落成可被看見的東西。你可以透過以下社群或電子郵件找到我。",
    themeLabel: "深色模式"
  },
  en: {
    heroEyebrow: "Creator × Product Thinker × Night Walker",
    heroName: "Kui-Jin Wu",
    heroTag: "Music and sports are the rhythm behind me",
    heroIntro: "I graduated from Jianguo High School and am currently a student at Taipei Medical University, studying Clinical Pharmacy in the Department of Pharmacy. My interests are music and sports, and on weekends when I have time, I also enjoy binge-watching dramas.",
    heroPrimary: "Explore my story",
    heroSecondary: "Contact me",
    stat1: "Cross-border concepts",
    stat2: "Client return rate",
    stat3: "Coffee and inspiration",
    floatingLabel: "",
    floatingTitle: "Bringing rhythm and energy into every moment life",
    marquee1: "Stellar motion × interactive branding × quantum coffee × nocturnal workflow",
    marquee2: "Light studies × UI magic × soft piano × misty cityscapes",
    aboutEyebrow: "About me",
    aboutTitle: "I turn everyday moments into something memorable.",
    aboutText: "Since 2018, I have moved between brand, product, and spatial design, crafting sensory experiences that are both emotional and functional. My work often feels like a rhythm-driven journey that draws people in at first glance and invites them to stay longer.",
    milestone1Title: "Launching from a seaside studio",
    milestone1Text: "I built the first light-led brand narrative system for a small dessert shop, helping it become a local sensation within three weeks.",
    milestone2Title: "Entering AI product design",
    milestone2Text: "I helped launch a conversational digital assistant whose experience felt as natural as chatting with a thoughtful friend.",
    milestone3Title: "Creating dream nodes across the city",
    milestone3Text: "I connected exhibitions, spaces, and interactive installations into immersive scenes that encourage people to pause and wander.",
    showcaseEyebrow: "Showcase",
    showcaseTitle: "A touch of future, a touch of precision.",
    project1Title: "Moonlight Mobility",
    project1Text: "I crafted a visual language for a night-time mobility brand that feels like a meteor streaking across the sky.",
    project2Title: "Cloud Dream Exhibition",
    project2Text: "I blended projection, sound, and data into an interactive foggy-city walk that feels cinematic.",
    project3Title: "Stellar Studio Website",
    project3Text: "I used layered motion to make the page feel like a newly launched laptop, polished, bright, and rhythmically alive.",
    contactEyebrow: "Contact",
    contactTitle: "If you also love turning ordinary days into something slightly magical, let’s talk.",
    contactText: "I usually collect ideas at night and turn them into something tangible by day. You can find me through the links below or by email.",
    themeLabel: "Light mode"
  }
};

const langToggle = document.getElementById("langToggle");
const themeToggle = document.getElementById("themeToggle");
const roleText = document.getElementById("roleText");

let currentLang = localStorage.getItem("persona-lang") || "zh";
let currentTheme = localStorage.getItem("persona-theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

const rolePhrases = {
  zh: ["自律 × 積極 × 開朗", "品牌 × 影像 × 靈感", "程式 × 光影 × 未來"],
  en: ["Discipline × Positivity × Cheerfulness", "Brand × Motion × Imagination", "Code × Light × Future"]
};

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  langToggle.textContent = lang === "zh" ? "EN" : "中文";
  localStorage.setItem("persona-lang", lang);
  updateRoleText();
}

function applyTheme(theme) {
  currentTheme = theme;
  document.body.setAttribute("data-theme", theme);
  const icon = themeToggle.querySelector(".icon");
  icon.textContent = theme === "dark" ? "☾" : "☀";
  themeToggle.querySelector("span:last-child").textContent = theme === "dark" ? translations[currentLang].themeLabel : translations[currentLang].themeLabel;
  localStorage.setItem("persona-theme", theme);
}

function updateRoleText() {
  const phrases = rolePhrases[currentLang];
  roleText.textContent = phrases[0];
  let index = 0;
  clearInterval(window.roleInterval);
  window.roleInterval = setInterval(() => {
    index = (index + 1) % phrases.length;
    roleText.textContent = phrases[index];
  }, 2400);
}

langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "zh" ? "en" : "zh");
});

themeToggle.addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

applyTheme(currentTheme);
applyLanguage(currentLang);

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".hero-copy > *", {
    y: 40,
    opacity: 0,
    duration: 0.9,
    stagger: 0.14,
    ease: "power3.out"
  });

  gsap.from(".hero-visual", {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });

  gsap.utils.toArray(".reveal").forEach((item) => {
    gsap.from(item, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 85%"
      }
    });
  });

  gsap.to(".marquee-track", {
    x: "-50%",
    duration: 18,
    ease: "none",
    repeat: -1
  });
}

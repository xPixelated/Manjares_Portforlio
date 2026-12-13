const projects = [
  {
    title: "School Project 1",
    category: "school",
    description: "Replace this with a short line about the project: what the assignment was and what you edited.",
    tags: ["Video Editing", "DaVinci Resolve"],
    video: "https://www.youtube.com/watch?v=THDLBTGxMtc",   // e.g. "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    thumb: "",
    gradient: "linear-gradient(135deg, #ff7e5f, #feb47b)"
  },
  {
    title: "School Project 2",
    category: "school",
    description: "Another school project. Mention the tools or techniques you used (cuts, color grading, motion).",
    tags: ["Video Editing", "After Effects"],
    video: "",   // e.g. "https://youtu.be/XXXXXXXXXXX"
    thumb: "",
    gradient: "linear-gradient(135deg, #0f2027, #2c7a8c)"
  },
  {
    title: "My TikTok Edit",
    category: "personal",
    description: "One of my own edits that I posted on TikTok. Tap to watch it right here.",
    tags: ["TikTok", "Editing"],
    video: "",   // e.g. "https://www.tiktok.com/@xsharktale0/video/1234567890123456789"
    thumb: "",
    gradient: "linear-gradient(135deg, #1a0a3a, #6c4cff)"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  /* ===== INTRO ANIMATION: START ===== */
  // Things that should wait for the intro (typing, slideshow, scroll reveal) register here
  const introCallbacks = [];
  const onIntroOpen = fn => introCallbacks.push(fn);
  const fireIntroOpen = () => introCallbacks.splice(0).forEach(fn => fn());

  const intro = document.getElementById("intro");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (intro && reduceMotion) {
    intro.classList.add("is-done");
  } else if (intro) {
    let cutTimer;
    document.body.style.overflow = "hidden";

    // 3) halves slide apart, page is revealed
    const open = () => {
      intro.classList.add("is-open");
      fireIntroOpen();
      setTimeout(() => {
        intro.classList.add("is-done");
        document.body.style.overflow = "";
      }, 1200);
    };

    // 2) slash cuts the word
    const cut = () => {
      if (intro.classList.contains("is-cut")) return;
      clearTimeout(cutTimer);
      intro.classList.add("is-cut");
      setTimeout(open, 450);
    };

    // 1) word appears, then waits a moment before the cut
    const start = () => {
      intro.classList.add("is-ready");
      cutTimer = setTimeout(cut, 1900);
    };

    // wait for the font so the word doesn't flash in a different font
    Promise.race([
      document.fonts.load('700 1em "Poppins"'),
      new Promise(resolve => setTimeout(resolve, 1200))
    ]).then(start);

    // tap / click anywhere to skip the wait
    intro.addEventListener("click", cut);
  }
  /* ===== INTRO ANIMATION: END ===== */

  /* ===== Typing effect ===== */
  const roles = [
    "Aspiring Video Editor",
    "Color Grading Enthusiast",
    "After Effects Beginner",
    "Always Learning"
  ];
  const typed = document.getElementById("typed-text");
  let roleIdx = 0, charIdx = 0, deleting = false;

  const type = () => {
    const word = roles[roleIdx];
    typed.textContent = word.slice(0, charIdx);
    let delay = deleting ? 40 : 85;

    if (!deleting && charIdx === word.length) {
      deleting = true;
      delay = 1600;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 400;
    }
    charIdx += deleting ? -1 : 1;
    setTimeout(type, delay);
  };
  if (typed) onIntroOpen(type);

  /* ===== Hero photo slideshow (passive, no controls) ===== */
  const SLIDE_INTERVAL = 3500;   // ms each photo stays on screen
  const slides = document.querySelectorAll("#hero-slideshow .slide");
  if (slides.length > 1 && !reduceMotion) {
    onIntroOpen(() => {
      let current = 0;
      setInterval(() => {
        slides[current].classList.remove("is-active");
        current = (current + 1) % slides.length;
        slides[current].classList.add("is-active");
      }, SLIDE_INTERVAL);
    });
  }

/* ===== Work out what kind of link a project video is ===== */
  function getMedia(url) {
    if (!url) return null;

    if (/tiktok\.com/i.test(url)) {
      const m = url.match(/\/video\/(\d+)/) || url.match(/embed\/v2\/(\d+)/) || url.match(/player\/v1\/(\d+)/);
      return m
        ? { kind: "tiktok", src: "https://www.tiktok.com/embed/v2/" + m[1], link: url }
        : { kind: "tiktok-bad", link: url };
    }

    if (/youtu\.be|youtube\.com/i.test(url)) {
      const m = url.match(/youtu\.be\/([\w-]{11})/) || url.match(/[?&]v=([\w-]{11})/) || url.match(/\/(?:embed|shorts|live)\/([\w-]{11})/);
      return m
        ? { kind: "youtube", id: m[1], src: "https://www.youtube.com/embed/" + m[1] + "?rel=0", vertical: /\/shorts\//i.test(url), link: url }
        : { kind: "iframe", src: url };
    }

    if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url)) return { kind: "file", src: url };
    return { kind: "iframe", src: url };
  }

  /* ===== Before / after slider ===== */
  const compare = document.getElementById("compare");
  const range = document.getElementById("compare-range");
  range.addEventListener("input", () => compare.style.setProperty("--pos", range.value + "%"));

  /* ===== Contact: copy Discord name ===== */
  const discordBox = document.getElementById("discord-box");
  const hint = document.getElementById("copy-hint");
  if (discordBox && hint) {
    const copyDiscord = async () => {
      try {
        await navigator.clipboard.writeText("xsharktale");
        hint.textContent = "Copied!";
      } catch {
        hint.textContent = "Username: xsharktale";
      }
      hint.style.opacity = 1;
      setTimeout(() => { hint.textContent = "Click to copy"; hint.style.opacity = ""; }, 1800);
    };
    discordBox.addEventListener("click", copyDiscord);
    discordBox.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); copyDiscord(); } });
  }

  /* ===== Reveal on scroll + counters + skill bars ===== */
  const animateCount = el => {
    const target = +el.dataset.count;
    let n = 0;
    const step = () => {
      n += 1;
      el.textContent = n;
      if (n < target) setTimeout(step, 350);
    };
    step();
  };

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("visible");
      el.querySelectorAll("[data-count]").forEach(animateCount);
      el.querySelectorAll(".bar").forEach(b => { b.firstElementChild.style.width = b.dataset.level + "%"; });
      io.unobserve(el);
    });
  }, { threshold: 0.15 });

  // starts when the intro opens, so you actually see the page fade in
  onIntroOpen(() => document.querySelectorAll(".reveal").forEach(el => io.observe(el)));

  // no intro on the page (or it was skipped): start everything right away
  if (!intro || intro.classList.contains("is-done")) fireIntroOpen();
});

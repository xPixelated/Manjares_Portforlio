const projects = [
  /* -- School Projects -- */
  {
    title: "Pahina by Cup of Joe (Music Video) Group 1 Art Appreciation",
    category: "school",
    description: "A music video project for our Art Appreciation class. I used DaVinci Resolve and Filmora to edit the video, applying various cuts, color grading, vfx, and motion graphics techniques to enhance the visual storytelling.",
    tags: ["Music Video", "DaVinci Resolve", "Filmora"],
    video: "https://www.youtube.com/watch?v=mpT3aEre46I",
    thumb: "",
    gradient: "linear-gradient(135deg, #ff7e5f, #feb47b)"
  },
  {
    title: "EXPECTATIONS - Gender & Society",
    category: "school",
    description: "It's a montage about the expectations of society towards men. I used DaVinci Resolve to colorgrade the clips and used motion tracking for the phone. And used Filmora to edit the whole timeline",
    tags: ["Montage", "DaVinci Resolve", "Filmora"],
    video: "https://www.youtube.com/watch?v=1fyeRrKwVEI",
    thumb: "",
    gradient: "linear-gradient(135deg, #ff7e5f, #feb47b)"
  },
  {
    title: "KomFil Documentary IT1A",
    category: "school",
    description: "A documentary project for our KomFil class. I used After Effects and DaVinci Resolve to edit the video, incorporating interviews, b-roll footage, and motion graphics to create a compelling narrative.",
    tags: ["Documentary", "After Effects", "DaVinci Resolve", "Filmora"],
    video: "https://www.youtube.com/watch?v=xY954OX0NZ0",
    thumb: "",
    gradient: "linear-gradient(135deg, #0f2027, #2c7a8c)"
  },
  {
    title: "Music Video - Group 7 MAPEH",
    category: "school",
    description: "A music video project for our MAPEH subject when I was Grade 10",
    tags: ["Music Video", "DaVinci Resolve", "Filmora"],
    video: "https://www.youtube.com/watch?v=N7Fy9SxFzlo",
    thumb: "",
    gradient: "linear-gradient(135deg, #0f2027, #2c7a8c)"
  },
  {
    title: "BONI PATROL - Group 2 Araling Panlipunan",
    category: "school",
    description: "A news report project for our Araling Panlipunan subject when I was Grade 10",
    tags: ["News Report", "DaVinci Resolve", "Filmora"],
    video: "https://www.youtube.com/watch?v=5ssQtWvirvk",
    thumb: "",  
    gradient: "linear-gradient(135deg, #0f2027, #2c7a8c)"
  },
  {
    title: "21st Century Podcast • CSS A SY: 2024 - 2025",
    category: "school",
    description: "A podcast project for our 21st Century subject when I was Grade 12",
    tags: ["Podcast", "DaVinci Resolve", "Filmora"],
    video: "https://www.youtube.com/watch?v=Kvvq6x15_D8",
    thumb: "",  
    gradient: "linear-gradient(135deg, #0f2027, #2c7a8c)"
  },
  /* -- Personal Projects -- */
  {
    title: "Terry's Vlog #1",
    category: "personal",
    description: "This vlog is solely for fun purposes, we filmed our experience going to the mall because we had to order pizza for our christmas party at school. I edited this vlog like a fast paced vlog with a lot of cuts to make it more entertaining.",
    tags: ["Vlog", "Filmora"],
    video: "https://www.youtube.com/watch?v=mWRgnLU6PUo",
    thumb: "",
    gradient: "linear-gradient(135deg, #0f2027, #2c7a8c)"
  },
  {
    title: "Terry's Vlog #2",
    category: "personal",
    description: "This vlog is solely for fun purposes, we just decided to vlog during that time because it was our vacant time. I edited this vlog like a fast paced vlog with a lot of cuts to make it more entertaining.",
    tags: ["Vlog", "Filmora"],
    video: "https://www.youtube.com/watch?v=-Z3yP_y2k9M",
    thumb: "",
    gradient: "linear-gradient(135deg, #0f2027, #2c7a8c)"
  },
  {
    title: "Music Video - Bonifacio SY: 2022-2023",
    category: "personal",
    description: "A music video montage before our SY 2022-2023 ended.",
    tags: ["Music Video", "DaVinci Resolve", "Filmora"],
    video: "https://www.youtube.com/watch?v=qMh32wVeMLA",
    thumb: "",
    gradient: "linear-gradient(135deg, #0f2027, #2c7a8c)"
  },
  /* -- Tiktok Projects -- */
  {
    title: "Lifetime",
    category: "tiktok",
    description: "Minecraft edit that I posted on TikTok.",
    tags: ["TikTok", "Minecraft", "Filmora"],
    video: "https://www.youtube.com/watch?v=52uYw_jjw7E",  
    thumb: "",
    gradient: "linear-gradient(135deg, #1a0a3a, #6c4cff)"
  },
  {
    title: "Pahina x Kalapastangan",
    category: "tiktok",
    description: "One of my own edits that I posted on TikTok.",
    tags: ["TikTok", "Minecraft", "Filmora"],
    video: "https://www.youtube.com/watch?v=59ZNW6EZKUk",  
    thumb: "",
    gradient: "linear-gradient(135deg, #1a0a3a, #6c4cff)"
  },
  {
    title: "Multo",
    category: "tiktok",
    description: "This was the first minecraft edit that blew up on my TikTok account.",
    tags: ["TikTok", "Minecraft", "Filmora"],
    video: "https://www.youtube.com/watch?v=BGVJ9jV8QHc",  
    thumb: "",
    gradient: "linear-gradient(135deg, #1a0a3a, #6c4cff)"
  },
  {
    title: "Naiilang",
    category: "tiktok",
    description: "Minecraft edit that I posted on TikTok.",
    tags: ["TikTok", "Minecraft", "Filmora"],
    video: "https://www.youtube.com/watch?v=BGVJ9jV8QHc",  
    thumb: "",
    gradient: "linear-gradient(135deg, #1a0a3a, #6c4cff)"
  },
  {
    title: "Memories",
    category: "tiktok",
    description: "Minecraft edit that I posted on TikTok.",
    tags: ["TikTok", "Minecraft", "Filmora"],
    video: "https://www.youtube.com/watch?v=Zb9Bg_N16ms",  
    thumb: "",
    gradient: "linear-gradient(135deg, #1a0a3a, #6c4cff)"
  },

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
    "Video Editor",
    "Wants to learn Color Grading",
    "After Effects Beginner",
    "Exploring more stuff about Cinematography",
    "Lighting is my biggest enemy",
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

  /* ===== Build project cards ===== */
  const grid = document.getElementById("projects-grid");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  projects.forEach((p, i) => {
    const media = getMedia(p.video);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "smooth-box project-card reveal";
    card.dataset.category = p.category;

    let thumbStyle = `background:${p.gradient}`;
    if (p.thumb) {
      thumbStyle = `background-image:url('${esc(p.thumb)}')`;
    } else if (media && media.kind === "youtube") {
      // automatic cover from YouTube (gradient shows while it loads or if offline)
      thumbStyle = `background-image:url('https://i.ytimg.com/vi/${media.id}/hqdefault.jpg'), ${p.gradient}`;
    }
    // local video files use their own first frame as the cover
    const thumbVideo = !p.thumb && media && media.kind === "file"
      ? `<video class="thumb-video" src="${esc(media.src)}#t=0.5" muted playsinline preload="metadata"></video>`
      : "";

    card.innerHTML = `
      <div class="project-thumb" style="${thumbStyle}">
        ${thumbVideo}
        <span class="play">&#9654;</span>
      </div>
      <div class="project-body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.description)}</p>
        ${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}
      </div>`;
    card.addEventListener("click", () => openLightbox(i));
    grid.appendChild(card);
  });

  /* ===== Category tabs (School / Personal) ===== */
  const emptyMsg = document.createElement("p");
  emptyMsg.className = "projects-empty";
  emptyMsg.textContent = "Nothing here yet, more coming soon.";
  emptyMsg.hidden = true;
  grid.after(emptyMsg);

  const filterBtns = document.querySelectorAll(".filter");
  const applyFilter = f => {
    let shown = 0;
    document.querySelectorAll(".project-card").forEach(c => {
      const hide = f !== "all" && c.dataset.category !== f;
      c.classList.toggle("hide", hide);
      if (!hide) shown++;
    });
    emptyMsg.hidden = shown > 0;
  };
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      applyFilter(btn.dataset.filter);
    });
  });
  const firstActive = document.querySelector(".filter.active");
  if (firstActive) applyFilter(firstActive.dataset.filter);

  /* ===== Lightbox ===== */
  const lightbox = document.getElementById("lightbox");
  const lbMedia = document.getElementById("lb-media");
  const lbTitle = document.getElementById("lb-title");
  const lbDesc = document.getElementById("lb-desc");
  const lbTags = document.getElementById("lb-tags");

  function openLightbox(i) {
    const p = projects[i];
    const media = getMedia(p.video);
    const bg = p.thumb ? `background-image:url('${esc(p.thumb)}')` : `background:${p.gradient}`;
    let extra = "";
    lbMedia.className = "lightbox-media";

    if (!media) {
      lbMedia.innerHTML = `<div class="no-video" style="${bg}">Video coming soon</div>`;
    } else if (media.kind === "file") {
      lbMedia.innerHTML = `<video src="${esc(media.src)}" controls autoplay playsinline></video>`;
    } else if (media.kind === "tiktok") {
      lbMedia.classList.add("vertical"); // TikTok is a tall 9:16 video
      lbMedia.innerHTML = `<iframe src="${esc(media.src)}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen scrolling="no" title="${esc(p.title)}"></iframe>`;
      extra = `<a class="lb-link" href="${esc(media.link)}" target="_blank" rel="noopener">Open on TikTok &#8599;</a>`;
    } else if (media.kind === "tiktok-bad") {
      lbMedia.innerHTML = `<div class="no-video" style="${bg}">That TikTok link has no video number in it.<br>Use the full link (it contains /video/ and a long number).</div>`;
      extra = `<a class="lb-link" href="${esc(media.link)}" target="_blank" rel="noopener">Open on TikTok &#8599;</a>`;
    } else {
      if (media.vertical) lbMedia.classList.add("vertical"); // YouTube Shorts
      lbMedia.innerHTML = `<iframe src="${esc(media.src)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen title="${esc(p.title)}"></iframe>`;
    }

    lbTitle.textContent = p.title;
    lbDesc.textContent = p.description;
    lbTags.innerHTML = p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("") + extra;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lbMedia.innerHTML = ""; // stops any playing video
    document.body.style.overflow = "";
  }
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });
  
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

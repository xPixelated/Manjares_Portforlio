document.addEventListener("DOMContentLoaded", () => {
  /* ===== POPUP WELCOME WINDOW: START ===== */
  const modal = document.getElementById("greeting-modal");
  const closeBtn = document.getElementById("close-modal-btn");
  let closeTimer;

  const closeModal = () => {
    window.clearTimeout(closeTimer);
    modal.classList.remove("is-open");
    modal.classList.add("is-leaving");

    window.setTimeout(() => {
      modal.classList.remove("is-leaving");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }, 800);
  };

  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    modal.classList.add("is-open");
  });

  closeBtn.addEventListener("click", closeModal);
  closeTimer = window.setTimeout(closeModal, 5000);
  /* ===== POPUP WELCOME WINDOW: END ===== */

  /* ===== Typing effect ===== */
  const roles = [
    "Aspiring Video Editor",
    "Color Grading Enthusiast",
    "After Effects Beginner (below a beginner level)",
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
  type();

  /* ===== Contact: copy Discord name ===== */
  const discordBox = document.getElementById("discord-box");
  const hint = document.getElementById("copy-hint");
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

  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  
});
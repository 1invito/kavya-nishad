(function () {
  "use strict";

  const WEDDING_START = new Date("2026-09-15T12:00:00+05:30");
  const SITE_URL = "https://1invito.github.io/kavya-nishad/";
  const SHARE_TEXT = "Kavya and Nishad invite you to celebrate their wedding on 15 September 2026 at Al Saj Arena, Thiruvananthapuram.";

  const body = document.body;
  const cover = document.getElementById("openingCover");
  const openButton = document.getElementById("openInvitation");
  const header = document.getElementById("siteHeader");
  const toast = document.getElementById("toast");
  const music = document.getElementById("weddingMusic");
  const musicControl = document.getElementById("musicControl");
  const musicLabel = document.getElementById("musicLabel");
  let toastTimer = 0;
  let revealsStarted = false;

  function resetScrollPosition() {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    body.scrollTop = 0;
  }

  function showToast(message) {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function cleanGuestName(value) {
    return String(value || "")
      .replace(/[\u0000-\u001f\u007f]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 80);
  }

  function getGuestName() {
    const params = new URLSearchParams(window.location.search);
    return cleanGuestName(params.get("to") || params.get("guest"));
  }

  function applyPersonalGreeting() {
    const greeting = document.getElementById("personalGreeting");
    const personalNote = document.getElementById("personalNote");
    const coverGuestLine = document.getElementById("coverGuestLine");
    const coverGuestMessage = document.getElementById("coverGuestMessage");
    const guest = getGuestName();
    if (!guest) return;

    if (coverGuestLine) {
      coverGuestLine.textContent = `Dear ${guest},`;
    }
    if (coverGuestMessage) {
      coverGuestMessage.textContent = "Our story has been made brighter by the people we cherish. It would mean the world to us to begin forever with you beside us.";
    }
    if (!greeting || !personalNote) return;

    greeting.textContent = `Dear ${guest},`;
    personalNote.textContent = "Your presence would make our celebration even more beautiful. Please join us for a day filled with love, laughter and blessings.";
    greeting.hidden = false;
    personalNote.hidden = false;
    document.title = `${guest}, you’re invited — Kavya & Nishad`;
  }

  function updateMusicControl() {
    if (!music || !musicControl || !musicLabel) return;
    const playing = !music.paused;
    musicControl.classList.toggle("is-playing", playing);
    musicControl.setAttribute("aria-label", playing ? "Pause wedding music" : "Play wedding music");
    musicLabel.textContent = playing ? "Music on" : "Music off";
  }

  async function playMusic() {
    if (!music || !musicControl) return;
    music.volume = 0.32;
    musicControl.hidden = false;
    try {
      await music.play();
      updateMusicControl();
    } catch {
      musicControl.hidden = true;
    }
  }

  function initMusic() {
    if (!music || !musicControl) return;
    music.volume = 0.32;
    music.addEventListener("play", updateMusicControl);
    music.addEventListener("pause", updateMusicControl);
    music.addEventListener("error", function () {
      musicControl.hidden = true;
    });
    musicControl.addEventListener("click", async function () {
      if (music.paused) {
        await playMusic();
      } else {
        music.pause();
      }
    });
  }

  function getShareUrl() {
    const guest = getGuestName();
    if (!guest) return SITE_URL;
    const url = new URL(SITE_URL);
    url.searchParams.set("to", guest);
    return url.toString();
  }

  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const input = document.createElement("textarea");
    input.value = value;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    const copied = document.execCommand("copy");
    input.remove();
    if (!copied) throw new Error("Copy was not available");
  }

  function initSharing() {
    const shareButton = document.getElementById("shareInvitation");
    const copyButton = document.getElementById("copyInvitation");

    shareButton?.addEventListener("click", async function () {
      const url = getShareUrl();
      if (navigator.share) {
        try {
          await navigator.share({
            title: "Kavya & Nishad — Wedding Invitation",
            text: SHARE_TEXT,
            url
          });
          return;
        } catch (error) {
          if (error && error.name === "AbortError") return;
        }
      }
      try {
        await copyText(url);
        showToast("Invitation link copied.");
      } catch {
        showToast("Please copy the address from your browser.");
      }
    });

    copyButton?.addEventListener("click", async function () {
      try {
        await copyText(getShareUrl());
        showToast("Invitation link copied.");
      } catch {
        showToast("Please copy the address from your browser.");
      }
    });
  }

  function updateCountdown() {
    const distance = WEDDING_START.getTime() - Date.now();
    const days = document.getElementById("countdownDays");
    const hours = document.getElementById("countdownHours");
    const minutes = document.getElementById("countdownMinutes");
    const seconds = document.getElementById("countdownSeconds");
    const status = document.getElementById("countdownStatus");

    if (!days || !hours || !minutes || !seconds || !status) return;

    if (distance <= 0) {
      days.textContent = "000";
      hours.textContent = "00";
      minutes.textContent = "00";
      seconds.textContent = "00";
      status.textContent = "Today begins our forever.";
      return;
    }

    const dayValue = Math.floor(distance / 86_400_000);
    const hourValue = Math.floor((distance % 86_400_000) / 3_600_000);
    const minuteValue = Math.floor((distance % 3_600_000) / 60_000);
    const secondValue = Math.floor((distance % 60_000) / 1000);

    days.textContent = String(dayValue).padStart(3, "0");
    hours.textContent = String(hourValue).padStart(2, "0");
    minutes.textContent = String(minuteValue).padStart(2, "0");
    seconds.textContent = String(secondValue).padStart(2, "0");
    status.textContent = "";
  }

  function initCountdown() {
    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }

  function initReveals() {
    if (revealsStarted) return;
    revealsStarted = true;

    const items = Array.from(document.querySelectorAll("[data-reveal]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    }, {
      rootMargin: "0px 0px -9% 0px",
      threshold: 0.08
    });

    items.forEach((item) => observer.observe(item));
  }

  function createPetals() {
    const sky = document.getElementById("petalSky");
    if (!sky || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const count = window.innerWidth < 640 ? 10 : 16;
    for (let index = 0; index < count; index += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.textContent = index % 3 === 0 ? "✿" : "❀";
      petal.style.setProperty("--petal-left", `${3 + Math.random() * 94}%`);
      petal.style.setProperty("--petal-size", `${0.55 + Math.random() * 0.7}rem`);
      petal.style.setProperty("--petal-opacity", `${0.32 + Math.random() * 0.46}`);
      petal.style.setProperty("--petal-duration", `${10 + Math.random() * 10}s`);
      petal.style.setProperty("--petal-delay", `${Math.random() * -18}s`);
      petal.style.setProperty("--petal-drift", `${-45 + Math.random() * 90}px`);
      sky.appendChild(petal);
    }
  }

  function initHeader() {
    const links = Array.from(header?.querySelectorAll("nav a") || []);
    const targets = links
      .map((link) => {
        const section = document.querySelector(link.getAttribute("href"));
        return section ? { link, section } : null;
      })
      .filter(Boolean);

    function update() {
      header?.classList.toggle("is-scrolled", window.scrollY > 36);
      const marker = window.scrollY + window.innerHeight * 0.48;
      let active = targets[0];
      targets.forEach((target) => {
        if (target.section.offsetTop <= marker) active = target;
      });
      targets.forEach((target) => {
        const isActive = target === active;
        target.link.classList.toggle("is-active", isActive);
        if (isActive) {
          target.link.setAttribute("aria-current", "location");
        } else {
          target.link.removeAttribute("aria-current");
        }
      });
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function openInvitation() {
    if (!cover || !openButton) return;
    openButton.disabled = true;
    resetScrollPosition();
    playMusic();
    cover.classList.add("is-opening");
    body.classList.remove("invitation-locked");
    window.requestAnimationFrame(initReveals);
    window.setTimeout(function () {
      cover.setAttribute("aria-hidden", "true");
      document.getElementById("main-content")?.focus({ preventScroll: true });
    }, 1000);
  }

  function initCover() {
    if (!cover || !openButton) {
      body.classList.remove("invitation-locked");
      initReveals();
      return;
    }
    openButton.addEventListener("click", openInvitation, { once: true });
    window.setTimeout(() => openButton.focus(), 80);
  }

  resetScrollPosition();
  window.addEventListener("pageshow", resetScrollPosition);
  applyPersonalGreeting();
  initCountdown();
  initSharing();
  initHeader();
  initMusic();
  createPetals();
  initCover();
})();

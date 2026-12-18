document.addEventListener("DOMContentLoaded", function () {
  updateContactInfo();
  initControls().then(loadAnnouncement);

  const openGmailBtn = document.getElementById("openGmailBtn");
  if (openGmailBtn) {
    openGmailBtn.addEventListener("click", () => {
      const recipient = "lybovgutsal@ukr.net";
      const subject = "Запит із сайту";
      const body = "Вітаю! ";
      const url =
        "https://mail.google.com/mail/?view=cm&fs=1" +
        `&to=${encodeURIComponent(recipient)}` +
        `&su=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      hamburger.classList.toggle("active");
    });
  }

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      if (targetId.startsWith("#")) {
        scrollToSection(targetId.substring(1));
      }
    });
  });

  initializeTheme();

  const themeBtn = document.getElementById("themeBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      let currentTheme = document.body.classList.contains("dark-theme")
        ? "dark"
        : "light";
      let newTheme = currentTheme === "dark" ? "light" : "dark";
      setTheme(newTheme);
    });
  }
});

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }

  const navMenu = document.querySelector(".nav-menu");
  const hamburger = document.querySelector(".hamburger");
  if (navMenu.classList.contains("active")) {
    navMenu.classList.remove("active");
    hamburger.classList.remove("active");
  }
}

function updateContactInfo() {
  const phone = "+380684312014";
  const address =
    "м. Новояворівськ, вул. Степана Бандери, №1-A, приміщення 158";
  const schedule = "Пн-Пт: 09:00-18:00 (перерва 13:00-14:00)";

  const phoneElem = document.getElementById("phone-text");
  const addressElem = document.getElementById("address-text");
  const scheduleElem = document.getElementById("schedule-text");

  if (phoneElem) phoneElem.textContent = phone;
  if (addressElem) addressElem.textContent = address;
  if (scheduleElem) scheduleElem.textContent = schedule;
}

function copyEmailAddress() {
  const emailAddress = "lybovgutsal@ukr.net";
  const copyMessage = document.getElementById("emailCopyMessage");

  navigator.clipboard
    .writeText(emailAddress)
    .then(() => {
      if (copyMessage) {
        copyMessage.textContent = "Адресу скопійовано!";
        copyMessage.style.color = "#27ae60";
        setTimeout(() => {
          copyMessage.textContent = "";
        }, 3000);
      }
    })
    .catch((err) => {
      console.error("Помилка копіювання адреси", err);
      if (copyMessage) {
        copyMessage.textContent = "Не вдалося скопіювати адресу";
        copyMessage.style.color = "#c0392b";
      }
    });
}

function copyPhoneNumber() {
  const phoneNumber = "+380684312014";
  const copyMessage = document.getElementById("copyMessage");

  navigator.clipboard
    .writeText(phoneNumber)
    .then(() => {
      if (copyMessage) {
        copyMessage.textContent = "Номер скопійовано!";
        copyMessage.style.color = "#27ae60";
        setTimeout(() => {
          copyMessage.textContent = "";
        }, 3000);
      }
    })
    .catch((err) => {
      console.error("Помилка копіювання", err);
    });
}

function setTheme(theme) {
  const themeBtn = document.getElementById("themeBtn");
  const icon = themeBtn.querySelector("i");

  if (theme === "dark") {
    document.body.classList.add("dark-theme");
    icon.className = "fas fa-sun";
    themeBtn.style.backgroundColor = "#f5f6fa";
    themeBtn.style.color = "#2d3436";
  } else {
    document.body.classList.remove("dark-theme");
    icon.className = "fas fa-moon";
    themeBtn.style.backgroundColor = "#ffffff";
    themeBtn.style.color = "#2d3436";
  }
  localStorage.setItem("theme", theme);
}

function initializeTheme() {
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (savedTheme) {
    setTheme(savedTheme);
  } else if (prefersDark) {
    setTheme("dark");
  } else {
    setTheme("light");
  }
}

function loadAnnouncement() {
  const banner = document.getElementById("announcementBanner");
  const textElem = document.getElementById("announcementText");

  if (!banner || !textElem || !CONTROLS.announcement) return;

  fetch("announce.txt?t=" + Date.now())
    .then((response) => {
      if (!response.ok) throw new Error("Файл оголошення не знайдено");
      return response.text();
    })
    .then((text) => {
      const trimmed = text.trim();
      if (trimmed.length > 0) {
        renderAnnouncement(textElem, trimmed);
        banner.classList.add("visible");
      } else {
        banner.classList.remove("visible");
      }
    })
    .catch(() => {
      banner.classList.remove("visible");
    });
}

window.scrollToSection = scrollToSection;
window.copyPhoneNumber = copyPhoneNumber;
window.copyEmailAddress = copyEmailAddress;

document.addEventListener("click", function (event) {
  const navMenu = document.querySelector(".nav-menu");
  const hamburger = document.querySelector(".hamburger");

  if (
    navMenu.classList.contains("active") &&
    !event.target.closest(".nav-menu") &&
    !event.target.closest(".hamburger")
  ) {
    navMenu.classList.remove("active");
    hamburger.classList.remove("active");
  }
});

/* ===== controls.txt, теми, ефекти ===== */
const CONTROLS = {
  announcement: true,
  banner_animation: "pulse",
  theme: "none",
  theme_greeting: true,
  greeting_text: "",
  snow: true,
  snow_amount: 60,
  snow_in_easter: false,
  theme_particles: true,
  garland: true,
  animations: true,
  respect_reduced_motion: true,
  scroll_reveal: true,
  hero_animation: true,
  card_effects: true,
  button_effects: true,
  nav_effects: true,
  theme_toggle_button: true,
};

async function initControls() {
  try {
    const r = await fetch("controls.txt?t=" + Date.now());
    if (r.ok)
      (await r.text()).split("\n").forEach((line) => {
        const m = line.split("#")[0].match(/^\s*(\w+)\s*=\s*(.*?)\s*$/);
        if (!m || !(m[1] in CONTROLS)) return;
        const d = CONTROLS[m[1]],
          v = m[2];
        CONTROLS[m[1]] =
          typeof d === "boolean"
            ? v.toLowerCase() === "true"
            : typeof d === "number"
              ? Number(v) || d
              : v;
      });
  } catch (e) {
    /* без файлу діють значення за замовчуванням */
  }
  applyControls();
}

function applyControls() {
  const C = CONTROLS,
    b = document.body;
  const reduce =
    C.respect_reduced_motion &&
    matchMedia("(prefers-reduced-motion: reduce)").matches;
  const anim = C.animations && !reduce;
  const theme = ["newyear", "christmas", "easter"].includes(C.theme)
    ? C.theme
    : "none";
  b.classList.add(
    "site-fx",
    "banner-" +
      (["pulse", "blink"].includes(C.banner_animation)
        ? C.banner_animation
        : "none"),
  );
  b.classList.toggle("anim-off", !anim);
  if (theme !== "none") b.classList.add("has-theme", "theme-" + theme);
  [
    ["scroll_reveal", "fx-reveal"],
    ["hero_animation", "fx-hero"],
    ["card_effects", "fx-cards"],
    ["button_effects", "fx-buttons"],
    ["nav_effects", "fx-nav"],
  ].forEach(([k, c]) => b.classList.toggle(c, C[k]));

  const tb = document.getElementById("themeBtn");
  if (tb) tb.style.display = C.theme_toggle_button ? "" : "none";

  const g = document.getElementById("themeGreeting");
  const texts = {
    newyear: "🎆 З Новим роком!",
    christmas: "🎄 Христос народився!",
    easter: "🐣 Христос воскрес!",
  };
  if (g && theme !== "none" && C.theme_greeting) {
    g.textContent = C.greeting_text || texts[theme];
    g.classList.add("visible");
  }
  if (anim && C.scroll_reveal) initReveal();
  if (anim && C.garland && ["newyear", "christmas"].includes(theme))
    addGarland();
  startParticles(theme, anim);
}

function renderAnnouncement(el, raw) {
  el.textContent = "";
  raw.split(/<\/?s>/i).forEach((part, i) => {
    if (!part) return;
    if (i % 2) {
      const s = document.createElement("span");
      s.className = "ann-big";
      s.textContent = part;
      el.appendChild(s);
    } else {
      el.appendChild(document.createTextNode(part));
    }
  });
}

function initReveal() {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in-view");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.15 },
  );
  document
    .querySelectorAll(
      ".service-card,.contact-item,.contact-simple,.map-section,section h2,.section-subtitle,.footer-section",
    )
    .forEach((el) => {
      el.classList.add("reveal");
      el.style.setProperty(
        "--d",
        [...el.parentElement.children].indexOf(el) * 0.1 + "s",
      );
      io.observe(el);
    });
}

function addGarland() {
  const g = document.createElement("div");
  g.className = "garland";
  for (let i = 0; i < Math.ceil(innerWidth / 38); i++) {
    const s = document.createElement("span");
    s.style.setProperty("--i", i);
    s.style.marginTop = Math.sin(i * 0.9) * 5 + 5 + "px";
    g.appendChild(s);
  }
  document.body.appendChild(g);
}

function startParticles(theme, anim) {
  const C = CONTROLS;
  const snow = C.snow && (theme !== "easter" || C.snow_in_easter);
  const glyphs = C.theme_particles
    ? {
        newyear: ["🎉", "✨", "🎊"],
        christmas: ["⭐", "🎁"],
        easter: ["🌸", "🌼", "🥚"],
      }[theme]
    : null;
  if (!anim || (!snow && !glyphs)) return;

  const cv = document.createElement("canvas");
  cv.className = "fx-canvas";
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d");
  let W, H;
  const resize = () => {
    W = cv.width = innerWidth;
    H = cv.height = innerHeight;
  };
  resize();
  addEventListener("resize", resize);

  const mk = (g) => ({
    x: Math.random() * W,
    y: -Math.random() * H,
    g,
    r: g ? 12 + Math.random() * 8 : 1.5 + Math.random() * 3,
    v: 0.6 + Math.random() * 1.2,
    p: Math.random() * 6.28,
  });
  const ps = [];
  if (snow) for (let i = 0; i < C.snow_amount; i++) ps.push(mk(null));
  if (glyphs)
    for (let i = 0; i < 12; i++) ps.push(mk(glyphs[i % glyphs.length]));

  (function tick() {
    ctx.clearRect(0, 0, W, H);
    ps.forEach((q) => {
      q.y += q.v;
      q.p += 0.02;
      q.x += Math.sin(q.p) * 0.6;
      if (q.y > H + 20) {
        q.y = -20;
        q.x = Math.random() * W;
      }
      if (q.g) {
        ctx.font = q.r + "px serif";
        ctx.fillText(q.g, q.x, q.y);
      } else {
        ctx.beginPath();
        ctx.arc(q.x, q.y, q.r, 0, 6.28);
        ctx.fillStyle = "rgba(255,255,255,.95)";
        ctx.fill();
        ctx.strokeStyle = "rgba(110,150,200,.55)";
        ctx.stroke();
      }
    });
    requestAnimationFrame(tick);
  })();
}

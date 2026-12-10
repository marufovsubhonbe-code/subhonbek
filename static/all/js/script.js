/* =========================================================
   PORTFOLIO — script.js
   Backend bilan ulash uchun faqat quyidagi CONFIG ni o'zgartiring.
   ========================================================= */
const CONFIG = {
  // Backend manzili (oxirida "/" bo'lmasin). Masalan: "http://localhost:3000/api"
  API_URL: "",
  // Loyihalarni backenddan olish: GET  {API_URL}/projects
  PROJECTS_ENDPOINT: "/projects",
  // Kontakt formani yuborish:      POST {API_URL}/contact   (JSON: name, email, message)
  CONTACT_ENDPOINT: "/contact",
  // Yozuvchi matn (hero qismida)
  ROLES: ["Backend Developer", "API Architect", "Node.js Engineer", "Problem Solver"],
};

/* Backend ulanmagan bo'lsa ko'rsatiladigan namunaviy loyihalar */
const FALLBACK_PROJECTS = [
  {
    title: "E-commerce API",
    description: "Mahsulotlar, buyurtmalar va to'lov tizimi bilan to'liq REST API. JWT autentifikatsiya.",
   category: "api", icon: "cart",
    github: "https://github.com/marufovsubhonbe-code/suhonbek", demo: "",
  },
  {
    title: "Blog Platform",
    description: "Maqolalar, izohlar va foydalanuvchi rollari bilan blog platformasi.",
    category: "web", icon: "blog",
    github: "https://github.com/marufovsubhonbe-code/suhonbek", demo: "#",
  },
  {
    title: "Telegram Bot",
    description: "Foydalanuvchilarga avtomatik xizmat ko'rsatuvchi Telegram bot va admin panel.",
    category: "bot", icon: "bot",
    github: "https://github.com/marufovsubhonbe-code/suhonbek", demo: "",
  },
  {
    title: "Todo REST API",
    description: "CRUD operatsiyalari, validatsiya va Swagger hujjatlari bilan oddiy, toza API.",
    category: "api", icon: "todo",
    github: "https://github.com/marufovsubhonbe-code/suhonbek", demo: "",
  },
];
const PROJECT_ICONS = {
  cart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
    <circle cx="9" cy="21" r="1"/>
    <circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>
  </svg>`,

  blog: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <path d="M14 2v6h6M8 13h8M8 17h8"/>
  </svg>`,

  bot: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
    <rect x="3" y="7" width="18" height="14" rx="3"/>
    <path d="M12 3v4M8 12h.01M16 12h.01M9 17h6"/>
  </svg>`,

  todo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
    <rect x="3" y="3" width="18" height="18" rx="3"/>
    <path d="m8 12 3 3 5-6"/>
  </svg>`
};

/* ============ HELPERS ============ */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const escapeHTML = (str = "") =>
  String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeURL = (u) => (/^(https?:\/\/|#|\/)/i.test(u || "") ? u : "");

/* ============ THEME ============ */
(function theme() {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (_) {}
  const prefersLight = window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches;
  root.dataset.theme = saved || (prefersLight ? "light" : "dark");

  $("#themeToggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (_) {}
  });
})();

/* ============ NAVBAR ============ */
(function navbar() {
  const nav = $("#nav"), burger = $("#burger"), links = $("#navLinks");

  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    links.classList.toggle("open");
  });
  $$("a", links).forEach((a) =>
    a.addEventListener("click", () => {
      burger.classList.remove("open");
      links.classList.remove("open");
    })
  );

  const sections = $$("main section[id]");
  const progress = $("#progress");

  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 20);
    const h = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";

    let current = sections[0].id;
    sections.forEach((s) => { if (scrollY + 140 >= s.offsetTop) current = s.id; });
    $$("a", links).forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/* ============ TYPING EFFECT ============ */
(function typing() {
  const el = $("#typed");
  if (!el) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { el.textContent = CONFIG.ROLES[0]; return; }

  let r = 0, c = 0, deleting = false;
  (function tick() {
    const word = CONFIG.ROLES[r];
    el.textContent = word.slice(0, c);
    let delay = deleting ? 45 : 90;

    if (!deleting && c === word.length) { deleting = true; delay = 1400; }
    else if (deleting && c === 0) { deleting = false; r = (r + 1) % CONFIG.ROLES.length; delay = 350; }
    c += deleting ? -1 : 1;
    setTimeout(tick, delay);
  })();
})();

/* ============ REVEAL + SKILL BARS + COUNTERS ============ */
(function animations() {
  function animateCount(el) {
    const target = +el.dataset.count;
    const start = performance.now(), dur = 1400;
    (function step(now) {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const t = e.target;
        t.classList.add("visible");
        $$(".skill", t).forEach((s) => ($("i", s).style.width = s.dataset.level + "%"));
        $$("[data-count]", t).forEach(animateCount);
        io.unobserve(t);
      });
    },
    { threshold: 0.15 }
  );
  $$(".reveal").forEach((el) => io.observe(el));
})();

const project_icons = {
  cart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
    <circle cx="9" cy="21" r="1"/>
    <circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>
  </svg>`,

  blog: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <path d="M14 2v6h6M8 13h8M8 17h8"/>
  </svg>`,

  bot: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
    <rect x="3" y="7" width="18" height="14" rx="3"/>
    <path d="M12 3v4M8 12h.01M16 12h.01M9 17h6"/>
  </svg>`,

  todo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
    <rect x="3" y="3" width="18" height="18" rx="3"/>
    <path d="m8 12 3 3 5-6"/>
  </svg>`
};
/* ============ PROJECTS ============ */
(function projects() {
  const grid = $("#projects-grid");
  const status = $("#projects-status");
  const filters = $("#filters");
  let all = [];
  

  const gradients = [
    "linear-gradient(135deg,#7c5cff33,#00d4ff33)",
    "linear-gradient(135deg,#ff5ca833,#7c5cff33)",
    "linear-gradient(135deg,#2ee59d33,#00d4ff33)",
    "linear-gradient(135deg,#ffb84d33,#ff5ca833)",
  ];

  function render(list) {
    if (!list.length) {
      grid.innerHTML = "";
      status.textContent = "Hozircha loyiha topilmadi.";
      return;
    }
    status.textContent = "";
    grid.innerHTML = list
      .map((p, i) => {
        const gh = safeURL(p.github), demo = safeURL(p.demo);
        return `
        <article class="project" style="animation-delay:${i * 80}ms">
          <div class="project__thumb" style="background:${gradients[i % gradients.length]}">
  ${PROJECT_ICONS[p.icon] || PROJECT_ICONS.cart}
</div>
          <div class="project__body">
            <h3>${escapeHTML(p.title)}</h3>
            <p>${escapeHTML(p.description)}</p>
            <div class="project__tags">${(p.tags || []).map((t) => `<span>${escapeHTML(t)}</span>`).join("")}</div>
            <div class="project__links">
              ${gh ? `<a href="${gh}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
              ${demo ? `<a href="${demo}" target="_blank" rel="noopener">Demo ↗</a>` : ""}
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    $$(".chip", filters).forEach((c) => c.classList.toggle("active", c === btn));
    const f = btn.dataset.filter;
    render(f === "all" ? all : all.filter((p) => p.category === f));
  });

  async function load() {
    status.textContent = "Yuklanmoqda...";
    if (CONFIG.API_URL) {
      try {
        const res = await fetch(CONFIG.API_URL + CONFIG.PROJECTS_ENDPOINT);
        if (!res.ok) throw new Error(res.status);
        const data = await res.json();
        // Backend massiv yoki { data: [...] } qaytarishi mumkin
        all = Array.isArray(data) ? data : data.data || data.projects || [];
        return render(all);
      } catch (err) {
        console.warn("Backenddan loyihalarni olib bo'lmadi, namunalar ko'rsatilmoqda:", err);
      }
    }
    all = FALLBACK_PROJECTS;
    render(all);
  }
  load();
})();

/* ============ CONTACT FORM ============ */
(function contact() {
  const form = $("#contactForm");
  const msg = $("#formMsg");
  const btn = $("#submitBtn");

  const rules = {
    name: (v) => v.trim().length >= 2 || "Ism kamida 2 ta belgidan iborat bo'lsin",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Email noto'g'ri",
    message: (v) => v.trim().length >= 5 || "Xabar kamida 5 ta belgidan iborat bo'lsin",
  };

  function validate() {
    let ok = true;
    Object.keys(rules).forEach((k) => {
      const field = form.elements[k];
      const res = rules[k](field.value);
      field.parentElement.classList.toggle("error", res !== true);
      if (res !== true && ok) { setMsg(res, "err"); field.focus(); }
      if (res !== true) ok = false;
    });
    return ok;
  }

  function setMsg(text, type) {
    msg.textContent = text;
    msg.className = "form__msg " + (type || "");
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    setMsg("");
    if (form.elements.website.value) return; // honeypot (bot)
    if (!validate()) return;

    const payload = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      message: form.elements.message.value.trim(),
    };

    btn.disabled = true;
    btn.textContent = "Yuborilmoqda...";
    try {
      if (!CONFIG.API_URL) {
        // Backend hali ulanmagan — demo rejim
        await new Promise((r) => setTimeout(r, 900));
        console.info("Demo rejim. Yuboriladigan ma'lumot:", payload);
      } else {
        const res = await fetch(CONFIG.API_URL + CONFIG.CONTACT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
      }
      setMsg("✅ Xabaringiz yuborildi! Tez orada javob beraman.", "ok");
      form.reset();
    } catch (err) {
      console.error(err);
      setMsg("❌ Xatolik yuz berdi. Keyinroq urinib ko'ring.", "err");
    } finally {
      btn.disabled = false;
      btn.textContent = "Yuborish";
    }
  });

  $$("input, textarea", form).forEach((el) =>
    el.addEventListener("input", () => el.parentElement.classList.remove("error"))
  );
})();

/* ============ FOOTER YEAR ============ */
$("#year").textContent = new Date().getFullYear();

/* CUSTOM MOUSE FOLLOWER */
(function mouseFollower() {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const dot = document.createElement("div");
    dot.className = "cursor-dot";

    const ring = document.createElement("div");
    ring.className = "cursor-ring";

    document.body.append(dot, ring);

    let x = 0, y = 0;

    document.addEventListener("mousemove", (e) => {
        x = e.clientX;
        y = e.clientY;

        dot.style.transform =
            `translate(${x}px, ${y}px) translate(-50%, -50%)`;

        ring.style.left = x + "px";
        ring.style.top = y + "px";
    });

    document.addEventListener("mouseover", (e) => {
        ring.classList.toggle(
            "active",
            !!e.target.closest("a, button, input, textarea")
        );
    });
})();

/* ============ MULTI LANGUAGE ============ */

(function languageSwitcher() {
  const select = document.querySelector("#languageSelect");
  if (!select) {
    console.error("languageSelect topilmadi!");
    return;
  }

  const translations = {
    uz: {
      nav: ["Bosh sahifa", "Men haqimda", "Ko'nikmalar", "Loyihalar", "Aloqa"],
      badge: "Yangi loyihalar uchun ochiqman",
      hero: "Salom, men <span class='grad'>Ma'rufov Subhonbek</span>",
      lead: "Mustahkam, tez va xavfsiz backend tizimlar yarataman. API, ma'lumotlar bazasi va server arxitekturasi — mening asosiy yo'nalishim.",
      projectsBtn: "Loyihalarni ko'rish",
      contactBtn: "Bog'lanish",
      aboutEyebrow: "Men haqimda",
      aboutTitle: "Kod orqasidagi inson",
      about: [
        "Men backend dasturchiman. Murakkab muammolarni oddiy va tushunarli yechimlarga aylantirishni yaxshi ko'raman. Har bir loyihada tezlik, xavfsizlik va toza kod tamoyillariga amal qilaman.",
        "Hozir o'qiyapman va doimo yangi texnologiyalarni o'rganyapman. Jamoada ishlash va g'oyalarni amalga oshirish menga yoqadi."
      ],
      skillsEyebrow: "Ko'nikmalar",
      skillsTitle: "Men ishlatadigan texnologiyalar",
      projectsEyebrow: "Loyihalar",
      projectsTitle: "Mening ishlarim",
      filters: ["Hammasi", "API", "Web", "Bot"],
      contactEyebrow: "Aloqa",
      contactTitle: "Keling, birga ishlaymiz",
      contactText: "Loyiha taklifingiz yoki savolingiz bormi? Xabar qoldiring — tez orada javob beraman.",
      labels: ["Ismingiz", "Email", "Xabar"],
      namePlaceholder: "Ismingizni kiriting",
      messagePlaceholder: "Xabaringiz...",
      send: "Yuborish",
      footer: "Barcha huquqlar himoyalangan.",
      top: "Tepaga ↑"
    },

    en: {
      nav: ["Home", "About Me", "Skills", "Projects", "Contact"],
      badge: "Available for new projects",
      hero: "Hello, I'm <span class='grad'>Subhonbek Marufov</span>",
      lead: "I build reliable, fast and secure backend systems. APIs, databases and server architecture are my main focus.",
      projectsBtn: "View Projects",
      contactBtn: "Contact Me",
      aboutEyebrow: "About Me",
      aboutTitle: "The Person Behind the Code",
      about: [
        "I'm a backend developer. I enjoy turning complex problems into simple and understandable solutions. I focus on performance, security and clean code in every project.",
        "I'm currently studying and constantly learning new technologies. I enjoy teamwork and turning ideas into reality."
      ],
      skillsEyebrow: "Skills",
      skillsTitle: "Technologies I Use",
      projectsEyebrow: "Projects",
      projectsTitle: "My Work",
      filters: ["All", "API", "Web", "Bot"],
      contactEyebrow: "Contact",
      contactTitle: "Let's Work Together",
      contactText: "Have a project idea or a question? Leave a message — I'll get back to you soon.",
      labels: ["Your Name", "Email", "Message"],
      namePlaceholder: "Enter your name",
      messagePlaceholder: "Your message...",
      send: "Send Message",
      footer: "All rights reserved.",
      top: "Back to top ↑"
    },

    ru: {
      nav: ["Главная", "Обо мне", "Навыки", "Проекты", "Контакты"],
      badge: "Открыт для новых проектов",
      hero: "Привет, я <span class='grad'>Субхонбек Маруфов</span>",
      lead: "Я создаю надёжные, быстрые и безопасные backend-системы. API, базы данных и серверная архитектура — мои основные направления.",
      projectsBtn: "Посмотреть проекты",
      contactBtn: "Связаться",
      aboutEyebrow: "Обо мне",
      aboutTitle: "Человек за кодом",
      about: [
        "Я backend-разработчик. Мне нравится превращать сложные задачи в простые и понятные решения. В каждом проекте я уделяю внимание скорости, безопасности и чистому коду.",
        "Сейчас я учусь и постоянно изучаю новые технологии. Мне нравится работать в команде и воплощать идеи в жизнь."
      ],
      skillsEyebrow: "Навыки",
      skillsTitle: "Технологии, которые я использую",
      projectsEyebrow: "Проекты",
      projectsTitle: "Мои работы",
      filters: ["Все", "API", "Web", "Бот"],
      contactEyebrow: "Контакты",
      contactTitle: "Давайте работать вместе",
      contactText: "Есть идея проекта или вопрос? Оставьте сообщение — я скоро отвечу.",
      labels: ["Ваше имя", "Email", "Сообщение"],
      namePlaceholder: "Введите ваше имя",
      messagePlaceholder: "Ваше сообщение...",
      send: "Отправить",
      footer: "Все права защищены.",
      top: "Наверх ↑"
    }
  };

  function applyLanguage(lang) {
    const t = translations[lang] || translations.uz;

    document.documentElement.lang = lang;

    document.querySelectorAll(".nav__links a").forEach((el, i) => {
      if (t.nav[i]) el.textContent = t.nav[i];
    });

    const put = (selector, value) => {
      const el = document.querySelector(selector);
      if (el) el.textContent = value;
    };

    put(".hero .badge", t.badge);
    const hero = document.querySelector(".hero h1");
    if (hero) hero.innerHTML = t.hero;

    put(".hero .lead", t.lead);

    const cta = document.querySelectorAll(".hero__cta a");
    if (cta[0]) cta[0].textContent = t.projectsBtn;
    if (cta[1]) cta[1].textContent = t.contactBtn;

    put("#about .eyebrow", t.aboutEyebrow);
    put("#about h2", t.aboutTitle);

    document.querySelectorAll(".about__text > p").forEach((el, i) => {
      if (t.about[i]) el.textContent = t.about[i];
    });

    put("#skills .eyebrow", t.skillsEyebrow);
    put("#skills h2", t.skillsTitle);

    put("#projects .eyebrow", t.projectsEyebrow);
    put("#projects h2", t.projectsTitle);

    document.querySelectorAll("#filters .chip").forEach((el, i) => {
      if (t.filters[i]) el.textContent = t.filters[i];
    });

    put("#contact .eyebrow", t.contactEyebrow);
    put("#contact h2", t.contactTitle);
    put(".contact__info > p", t.contactText);

    const labels = document.querySelectorAll("#contactForm label");
    labels.forEach((el, i) => {
      if (t.labels[i]) el.textContent = t.labels[i];
    });

    const name = document.querySelector("#name");
    const message = document.querySelector("#message");

    if (name) name.placeholder = t.namePlaceholder;
    if (message) message.placeholder = t.messagePlaceholder;

    put("#submitBtn", t.send);

    const footer = document.querySelector(".footer p");
    if (footer) {
      const year = document.querySelector("#year")?.textContent || new Date().getFullYear();
      footer.innerHTML = `© ${year} Ma'rufov Subhonbek. ${t.footer}`;
    }

    put(".to-top", t.top);

    // Dynamic project cards
    const projectTranslations = {
      uz: [
        ["E-commerce API", "Mahsulotlar, buyurtmalar va to'lov tizimi bilan to'liq REST API. JWT autentifikatsiya."],
        ["Blog Platform", "Maqolalar, izohlar va foydalanuvchi rollari bilan blog platformasi."],
        ["Telegram Bot", "Foydalanuvchilarga avtomatik xizmat ko'rsatuvchi Telegram bot va admin panel."],
        ["Todo REST API", "CRUD operatsiyalari, validatsiya va Swagger hujjatlari bilan oddiy, toza API."]
      ],
      en: [
        ["E-commerce API", "A complete REST API for products, orders and payments with JWT authentication."],
        ["Blog Platform", "A blogging platform with articles, comments and user roles."],
        ["Telegram Bot", "An automated Telegram bot with an admin panel."],
        ["Todo REST API", "A clean API with CRUD operations, validation and Swagger documentation."]
      ],
      ru: [
        ["E-commerce API", "Полноценный REST API для товаров, заказов и платежей с JWT-аутентификацией."],
        ["Blog Platform", "Блог-платформа со статьями, комментариями и ролями пользователей."],
        ["Telegram Bot", "Telegram-бот с автоматическим обслуживанием пользователей и панелью администратора."],
        ["Todo REST API", "Чистый API с CRUD-операциями, валидацией и документацией Swagger."]
      ]
    };

    document.querySelectorAll(".project").forEach(card => {
      const title = card.querySelector("h3");
      const desc = card.querySelector("p");
      if (!title || !desc) return;

      const index = [
        "E-commerce API",
        "Blog Platform",
        "Telegram Bot",
        "Todo REST API"
      ].indexOf(title.textContent);

      if (index >= 0) {
        title.textContent = projectTranslations[lang][index][0];
        desc.textContent = projectTranslations[lang][index][1];
      }
    });
  }

  select.addEventListener("change", () => {
    applyLanguage(select.value);
  });

  applyLanguage(select.value || "uz");
})();

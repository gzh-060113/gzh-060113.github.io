(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA || {};
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* ---------- 主题 ---------- */
  const themeToggle = $("#themeToggle");
  const storedTheme = localStorage.getItem("portfolio-theme");
  const initialTheme = storedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.dataset.theme = initialTheme;

  themeToggle.addEventListener("click", function () {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
    themeToggle.setAttribute("aria-label", next === "dark" ? "切换浅色模式" : "切换深色模式");
  });

  /* ---------- 打字动画 ---------- */
  const typingText = $("#typingText");
  const roles = (data.profile && data.profile.typingRoles) || [];

  function startTyping() {
    if (!typingText || !roles.length || reducedMotion) return;
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = true;

    function tick() {
      const current = roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      typingText.textContent = current.slice(0, charIndex);

      let delay = deleting ? 65 : 110;
      if (!deleting && charIndex === current.length) {
        deleting = true;
        delay = 1900;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 320;
      }
      setTimeout(tick, delay);
    }
    setTimeout(tick, 1400);
  }

  /* ---------- 渲染项目 ---------- */
  function renderProjects() {
    const grid = $("#projectGrid");
    if (!grid || !Array.isArray(data.projects)) return;

    data.projects.forEach(function (project) {
      const card = el("article", "project-card reveal");

      const top = el("div", "project-card__top");
      top.appendChild(el("div", "project-card__icon", project.icon || "◆"));
      top.appendChild(el("span", "project-card__year", project.year || ""));

      const title = el("h3", "", project.title);
      const desc = el("p", "", project.desc);

      const tags = el("div", "project-card__tags");
      (project.tags || []).forEach(function (tag) { tags.appendChild(el("span", "tag", tag)); });

      const foot = el("div", "project-card__foot");
      const status = el("span", "status status--" + (project.statusType || "later"), project.status || "");
      const link = el("a", "project-card__link", (project.linkText || "了解") + " →");
      link.href = project.link || "#";
      if (project.link && project.link !== "#") {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.addEventListener("click", function (e) { e.preventDefault(); });
      }
      foot.append(status, link);

      card.append(top, title, desc, tags, foot);
      grid.appendChild(card);
    });
  }

  /* ---------- 渲染技能 ---------- */
  function renderSkills() {
    const grid = $("#skillGrid");
    if (!grid || !Array.isArray(data.skillGroups)) return;

    data.skillGroups.forEach(function (group) {
      const panel = el("div", "skill-panel reveal");

      panel.appendChild(el("h3", "", group.title));
      panel.appendChild(el("p", "skill-panel__hint", group.hint || ""));

      (group.items || []).forEach(function (item) {
        const row = el("div", "skill-item");
        const head = el("div", "skill-item__head");
        head.appendChild(el("span", "", item.name));
        head.appendChild(el("span", "", item.note || ""));

        const bar = el("div", "skill-bar");
        const fill = el("i");
        fill.dataset.level = String(item.level || 0);
        bar.appendChild(fill);

        row.append(head, bar);
        panel.appendChild(row);
      });

      grid.appendChild(panel);
    });
  }

  /* ---------- 渲染时间线 ---------- */
  function renderTimeline() {
    const list = $("#timelineList");
    if (!list || !Array.isArray(data.timeline)) return;

    data.timeline.forEach(function (entry) {
      const li = el("li", "reveal");
      li.appendChild(el("span", "timeline__date", entry.date));
      li.appendChild(el("h3", "timeline__title", entry.title));
      li.appendChild(el("p", "timeline__desc", entry.desc));
      list.appendChild(li);
    });
  }

  /* ---------- 个人资料 ---------- */
  function applyProfile() {
    const profile = data.profile || {};
    if (profile.email) {
      const copyBtn = $("#copyEmail");
      const emailText = $("#emailText");
      if (copyBtn) copyBtn.dataset.email = profile.email;
      if (emailText) emailText.textContent = profile.email;
    }
    if (profile.github) {
      const link = $("#githubLink");
      if (link) link.href = profile.github;
    }
    if (profile.name) {
      const name = $("#profileName");
      if (name) name.textContent = profile.name;
    }
  }

  /* ---------- 滚动出现动画 ---------- */
  function setupReveal() {
    const targets = $$(".reveal");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach(function (node) { node.classList.add("is-visible"); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    targets.forEach(function (node) { observer.observe(node); });
  }

  /* ---------- 技能条动画 ---------- */
  function setupSkillBars() {
    const bars = $$(".skill-bar i");
    function fillAll() { bars.forEach(function (bar) { bar.style.width = (bar.dataset.level || 0) + "%"; }); }

    const panel = $(".skill-panel");
    if (!panel || !("IntersectionObserver" in window)) { fillAll(); return; }

    const observer = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) {
        fillAll();
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(panel);
  }

  /* ---------- 导航状态 ---------- */
  function setupNav() {
    const header = $("#siteHeader");
    const nav = $("#mainNav");
    const menuBtn = $("#menuBtn");
    const links = $$(".nav__link");
    const sections = links.map(function (link) { return $(link.getAttribute("href")); }).filter(Boolean);

    function onScroll() {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 12);
      const toTop = $("#toTop");
      if (toTop) toTop.classList.toggle("is-visible", y > 420);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () {
        const open = nav.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
      });
      links.forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach(function (section) { observer.observe(section); });
    }

    const toTop = $("#toTop");
    if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }); });
  }

  /* ---------- 复制邮箱 ---------- */
  function setupCopy() {
    const button = $("#copyEmail");
    if (!button) return;
    const original = button.textContent;

    function fallbackCopy(text) {
      const input = document.createElement("textarea");
      input.value = text;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      try { document.execCommand("copy"); } catch (e) { /* 忽略 */ }
      document.body.removeChild(input);
    }

    button.addEventListener("click", function () {
      const email = button.dataset.email || "";
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(success, function () { fallbackCopy(email); success(); });
      } else {
        fallbackCopy(email);
        success();
      }
      function success() {
        button.textContent = "已复制 ✓";
        setTimeout(function () { button.textContent = original; }, 1800);
      }
    });
  }

  /* ---------- 年份 ---------- */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  renderProjects();
  renderSkills();
  renderTimeline();
  applyProfile();
  setupReveal();
  setupSkillBars();
  setupNav();
  setupCopy();
  startTyping();
})();

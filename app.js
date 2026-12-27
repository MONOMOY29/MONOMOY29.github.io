(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  const errorBanner = document.getElementById("dataErrorBanner");

  if (!data) {
    if (errorBanner) {
      errorBanner.hidden = false;
      errorBanner.textContent = "Portfolio data failed to load. Check profile.js for syntax errors.";
    }
    return;
  }

  // Helper to safely escape HTML
  const esc = (str) =>
    String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // 1. Theme Persistence (Dark Default + Executive Light Mode)
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });

  // 2. Mobile Nav Toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  mobileToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    mobileToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // 3. Populate Hero & Brand
  document.getElementById("navBrand").textContent = data.brand || data.name;
  document.getElementById("heroAvailability").textContent = data.availability;
  document.getElementById("heroBadge").textContent = data.badge;
  document.getElementById("heroTitle").textContent = data.heroTitle;
  document.getElementById("heroHeadline").textContent = data.headline;
  document.getElementById("heroGithub").href = data.links.github;
  document.getElementById("heroLinkedin").href = data.links.linkedin;
  document.getElementById("cardName").textContent = data.name;
  document.getElementById("cardLocation").textContent = data.location;

  if (data.resumePdf) {
    document.getElementById("navResume").href = data.resumePdf;
    document.getElementById("heroResumeBtn").href = data.resumePdf;
  }

  // Avatar with clean initials fallback
  const avatarImg = document.getElementById("heroAvatar");
  const avatarFallback = document.getElementById("avatarFallback");
  if (data.avatar) {
    avatarImg.src = data.avatar;
    avatarImg.onerror = () => {
      avatarImg.hidden = true;
      avatarFallback.hidden = false;
    };
  } else {
    avatarImg.hidden = true;
    avatarFallback.hidden = false;
  }

  document.getElementById("quickStats").innerHTML = (data.quickStats || [])
    .map(
      (s) => `
      <div class="stat-row">
        <span class="stat-label">${esc(s.label)}</span>
        <span class="stat-val">${esc(s.value)}</span>
      </div>`
    )
    .join("");

  // 4. About & Principles
  document.getElementById("aboutText").innerHTML = (data.about || [])
    .map((p) => `<p>${esc(p)}</p>`)
    .join("");

  document.getElementById("principlesGrid").innerHTML = (data.principles || [])
    .map(
      (p) => `
      <div class="principle-card">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.detail)}</p>
      </div>`
    )
    .join("");

  // 5. Featured Projects + Category Filter
  const projectsGrid = document.getElementById("projectsGrid");
  function renderProjects(filter = "all") {
    const filtered = (data.projects || []).filter(
      (p) => filter === "all" || (Array.isArray(p.category) && p.category.includes(filter))
    );
    projectsGrid.innerHTML = filtered
      .map(
        (p) => `
        <article class="project-card">
          <span class="card-meta">${esc(p.type)}</span>
          <h3>${esc(p.name)}</h3>
          <p class="project-desc">${esc(p.description)}</p>
          <div class="contribution-box">${esc(p.contribution)}</div>
          ${p.note ? `<p class="project-note">${esc(p.note)}</p>` : ""}
          <div class="tag-row">
            ${(p.stack || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
          </div>
          <div class="card-links">
            ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener" class="btn btn-sm btn-primary">Live App ↗</a>` : ""}
            ${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener" class="btn btn-sm btn-secondary">GitHub Repo ↗</a>` : ""}
          </div>
        </article>`
      )
      .join("");
  }
  renderProjects("all");

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter);
    });
  });

  // 6. Other Public Repos (including live links like Global Pulse)
  document.getElementById("otherReposGrid").innerHTML = (data.otherRepos || [])
    .map(
      (r) => `
      <article class="other-card">
        <h3>${esc(r.name)}</h3>
        <p class="project-desc">${esc(r.description)}</p>
        ${r.note ? `<p class="project-note">${esc(r.note)}</p>` : ""}
        <div class="tag-row">
          ${(r.stack || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
        </div>
        <div class="card-links">
          ${r.live ? `<a href="${esc(r.live)}" target="_blank" rel="noopener" class="btn btn-sm btn-primary">Live App ↗</a>` : ""}
          ${r.repo ? `<a href="${esc(r.repo)}" target="_blank" rel="noopener" class="btn btn-sm btn-secondary">GitHub Repo ↗</a>` : ""}
        </div>
      </article>`
    )
    .join("");

  // 7. Hackathons & Competitions
  document.getElementById("achievementsList").innerHTML = (data.achievements || [])
    .map(
      (a) => `
      <article class="timeline-item">
        <div class="timeline-left">
          <span class="timeline-period">${esc(a.period)}</span>
          <span class="result-badge">${esc(a.result)}</span>
        </div>
        <div class="timeline-right">
          <h3>${esc(a.name)}</h3>
          <p class="timeline-org">${esc(a.organizer)}</p>
          <p class="timeline-detail">${esc(a.detail)}</p>
          ${a.proof ? `<a class="verify-link" href="${esc(a.proof)}" target="_blank" rel="noopener">Verify Certificate ↗</a>` : ""}
        </div>
      </article>`
    )
    .join("");

  // 8. Skills
  document.getElementById("skillsGrid").innerHTML = (data.skills || [])
    .map(
      (s) => `
      <div class="skill-card">
        <h3>${esc(s.category)}</h3>
        <p class="skill-note">${esc(s.note)}</p>
        <div class="tag-row">
          ${(s.items || []).map((item) => `<span class="tag">${esc(item)}</span>`).join("")}
        </div>
      </div>`
    )
    .join("");

  // 9. Experience, Education, Certificates & In Progress
  document.getElementById("experienceList").innerHTML = (data.experience || [])
    .map(
      (e) => `
      <div class="info-card">
        <div class="info-top">
          <h4>${esc(e.role)}</h4>
          <span class="info-period">${esc(e.period)}</span>
        </div>
        <p class="info-org">${esc(e.organization)}</p>
        <p class="info-detail">${esc(e.detail)}</p>
      </div>`
    )
    .join("");

  document.getElementById("educationList").innerHTML = (data.education || [])
    .map(
      (ed) => `
      <div class="info-card">
        <div class="info-top">
          <h4>${esc(ed.degree)}</h4>
          <span class="info-period">${esc(ed.period)}</span>
        </div>
        <p class="info-org">${esc(ed.institution)} · ${esc(ed.score)}</p>
        <p class="info-detail">${esc(ed.detail || ed.meta)}</p>
      </div>`
    )
    .join("");

  document.getElementById("certsGrid").innerHTML = (data.certificates || [])
    .map(
      (c) => `
      <div class="cert-card">
        <strong>${esc(c.name)}</strong>
        <span>${esc(c.detail)}</span>
        ${c.link ? `<a class="verify-link" href="${esc(c.link)}" target="_blank" rel="noopener">Verify ↗</a>` : ""}
      </div>`
    )
    .join("");

  document.getElementById("inProgressList").innerHTML = (data.inProgress || [])
    .map((item) => `<li>${esc(item)}</li>`)
    .join("");

  // 10. Contact & Footer
  document.getElementById("contactAvailability").textContent = `${data.availability} · ${data.email}`;
  document.getElementById("mailtoBtn").href = `mailto:${data.email}`;
  document.getElementById("footerGithub").href = data.links.github;
  document.getElementById("footerLinkedin").href = data.links.linkedin;
  document.getElementById("footerCopy").textContent = `© ${new Date().getFullYear()} ${data.name}`;
  document.getElementById("footerUpdated").textContent = `Last synced: ${data.lastUpdated}`;

  // Copy Email with Toast
  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  document.getElementById("copyEmailBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      showToast(`Copied: ${data.email}`);
    } catch {
      showToast(data.email);
    }
  });

  // 11. Reading Progress & Active Nav Spy
  const progressBar = document.getElementById("progressBar");
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const navItems = Array.from(document.querySelectorAll(".nav-links a"));

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;

      let currentId = "";
      for (const sec of sections) {
        if (scrollTop >= sec.offsetTop - 130) {
          currentId = sec.id;
        }
      }
      navItems.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
      });
    },
    { passive: true }
  );

  // 12. IntersectionObserver Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }
})();

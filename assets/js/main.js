(function () {
  "use strict";

  const { PROFILE, AREAS, TECH, TRACKS, COURSES } = window;

  /* ───────────── Helpers ───────────── */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);

  const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

  const parseDate = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  const fmtDate = (iso) => {
    const d = parseDate(iso);
    return `${String(d.getDate()).padStart(2, "0")} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
  };
  const fmtMonthYear = (iso) => {
    const d = parseDate(iso);
    return `${MONTHS[d.getMonth()]}/${d.getFullYear()}`;
  };

  const escapeHtml = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const normalize = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  const sum = (arr, fn) => arr.reduce((acc, x) => acc + fn(x), 0);

  const groupBy = (arr, fn) =>
    arr.reduce((map, x) => {
      const k = fn(x);
      (map[k] = map[k] || []).push(x);
      return map;
    }, {});

  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  /** Destaca os termos buscados sem quebrar acentuação. */
  function highlight(text, query) {
    const safe = escapeHtml(text);
    if (!query) return safe;
    const nText = normalize(text);
    const nQuery = normalize(query);
    const idx = nText.indexOf(nQuery);
    if (idx === -1) return safe;
    return (
      escapeHtml(text.slice(0, idx)) +
      "<mark>" + escapeHtml(text.slice(idx, idx + query.length)) + "</mark>" +
      escapeHtml(text.slice(idx + query.length))
    );
  }

  const ICONS = {
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
    route: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M12 19h4.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H12"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    external: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>',
    flag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 22V4M4 4h13l-2 4 2 4H4"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.2-3.2c-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2a4.7 4.7 0 0 1 1.3 3.2c0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5zm2.2.5L12 11.6 19.8 6zM20 8.1l-7.4 5.3a1 1 0 0 1-1.2 0L4 8.1V18h16z"/></svg>',
  };

  const techBadge = (id, extra = "") => {
    const t = TECH[id] || { short: "?", color: "#6366f1", label: id };
    return `<span class="tech ${extra}" style="--c:${t.color}" title="${escapeHtml(t.label)}">${escapeHtml(t.short)}</span>`;
  };

  /* ───────────── Derived data ───────────── */
  const trackById = Object.fromEntries(TRACKS.map((t) => [t.id, t]));
  const totalHours = sum(COURSES, (c) => c.hours);
  const firstDate = COURSES.map((c) => c.start).sort()[0];
  const lastDate = COURSES.map((c) => c.end).sort().at(-1);
  const techCount = new Set(COURSES.map((c) => c.tech)).size;

  const tracksInfo = TRACKS.map((t) => {
    const courses = COURSES.filter((c) => c.track === t.id).sort((a, b) => a.end.localeCompare(b.end));
    return {
      ...t,
      courses,
      hours: sum(courses, (c) => c.hours),
      start: courses.map((c) => c.start).sort()[0],
      end: courses.map((c) => c.end).sort().at(-1),
    };
  });

  /* ───────────── Hero ───────────── */
  function renderHero() {
    $("#heroName").textContent = PROFILE.name;
    $("#issuerName").textContent = PROFILE.issuer;
    $("#certLink").href = PROFILE.certificateUrl;
    $("#periodLabel").textContent = `${fmtMonthYear(firstDate)} — ${fmtMonthYear(lastDate)}`;

    const topTech = Object.entries(groupBy(COURSES, (c) => c.tech))
      .map(([id, list]) => [id, sum(list, (c) => c.hours)])
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([id]) => TECH[id].label);

    $("#heroLead").innerHTML =
      `${escapeHtml(PROFILE.role)} com <strong>${totalHours} horas</strong> de formação em ` +
      `<strong>${COURSES.length} cursos</strong> e <strong>${TRACKS.length} trilhas completas</strong>, ` +
      `com ênfase em ${topTech.slice(0, -1).map(escapeHtml).join(", ")} e ${escapeHtml(topTech.at(-1))}.`;

    const stats = [
      { value: COURSES.length, label: "Cursos concluídos" },
      { value: totalHours, suffix: "h", label: "Horas de estudo" },
      { value: TRACKS.length, label: "Trilhas completas" },
      { value: techCount, label: "Tecnologias" },
    ];
    $("#stats").innerHTML = stats
      .map(
        (s) => `
        <div class="stat">
          <span class="stat__value"><span data-count="${s.value}">0</span>${s.suffix ? `<small>${s.suffix}</small>` : ""}</span>
          <span class="stat__label">${s.label}</span>
        </div>`
      )
      .join("");

    renderSocial($("#heroSocial"));
    renderSocial($("#footerLinks"), true);
  }

  function renderSocial(container, includeCert = false) {
    const items = [];
    if (PROFILE.links.github) items.push({ href: PROFILE.links.github, icon: "github", label: "GitHub" });
    if (PROFILE.links.linkedin) items.push({ href: PROFILE.links.linkedin, icon: "linkedin", label: "LinkedIn" });
    if (PROFILE.links.email) items.push({ href: `mailto:${PROFILE.links.email}`, icon: "mail", label: "E-mail" });
    if (includeCert) items.push({ href: PROFILE.certificateUrl, icon: null, label: `Certificado ${PROFILE.issuer}` });

    container.innerHTML = items
      .map(
        (i) => `<a class="social" href="${escapeHtml(i.href)}" target="_blank" rel="noopener">
          ${i.icon ? ICONS[i.icon] : ""}${escapeHtml(i.label)}</a>`
      )
      .join("");
  }

  function animateCounters() {
    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count);
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) { el.textContent = target; return; }
      const duration = 1400;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  /* ───────────── Trilhas ───────────── */
  function renderTracks() {
    $("#tracks").innerHTML = tracksInfo
      .sort((a, b) => b.hours - a.hours)
      .map((t) => {
        const color = TECH[t.tech].color;
        return `
        <article class="track reveal" style="--c:${color}">
          <div class="track__top">
            ${techBadge(t.tech, "tech--lg")}
            <span class="track__status">${ICONS.check} Concluída</span>
          </div>
          <h3 class="track__name">${escapeHtml(t.name)}</h3>
          <p class="track__desc">${escapeHtml(t.description)}</p>
          <div class="track__meta">
            <span>${ICONS.book}<strong>${t.courses.length}</strong> cursos</span>
            <span>${ICONS.clock}<strong>${t.hours}h</strong></span>
            <span>${ICONS.calendar}${fmtMonthYear(t.start)} — ${fmtMonthYear(t.end)}</span>
          </div>
          <div class="track__progress" aria-hidden="true"><span></span></div>
          <details>
            <summary>Ver cursos da trilha ${ICONS.chevron}</summary>
            <ol class="track__list">
              ${t.courses.map((c) => `<li><span>${escapeHtml(c.title)}</span><span class="h">${c.hours}h</span></li>`).join("")}
            </ol>
          </details>
        </article>`;
      })
      .join("");
  }

  /* ───────────── Cursos (filtros) ───────────── */
  const state = { area: "all", track: "all", sort: "recent", query: "" };

  function renderFilters() {
    const byArea = groupBy(COURSES, (c) => c.area);
    const chips = [
      { id: "all", label: "Todas as áreas", count: COURSES.length, color: "var(--accent)" },
      ...Object.entries(AREAS)
        .filter(([id]) => byArea[id])
        .map(([id, a]) => ({ id, label: a.label, count: byArea[id].length, color: a.color }))
        .sort((a, b) => b.count - a.count),
    ];
    $("#areaChips").innerHTML = chips
      .map(
        (c) => `<button class="chip" type="button" data-area="${c.id}" aria-pressed="${c.id === state.area}" style="--c:${c.color}">
          ${c.id !== "all" ? '<span class="chip__dot"></span>' : ""}${escapeHtml(c.label)}
          <span class="chip__count">${c.count}</span></button>`
      )
      .join("");

    const standalone = COURSES.filter((c) => !c.track).length;
    $("#trackSelect").innerHTML =
      `<option value="all">Todas as trilhas e avulsos</option>` +
      `<option value="none">Cursos avulsos (${standalone})</option>` +
      tracksInfo.map((t) => `<option value="${t.id}">Trilha: ${escapeHtml(t.name)} (${t.courses.length})</option>`).join("");
  }

  function getFilteredCourses() {
    const q = normalize(state.query.trim());
    let list = COURSES.filter((c) => {
      if (state.area !== "all" && c.area !== state.area) return false;
      if (state.track === "none" && c.track) return false;
      if (state.track !== "all" && state.track !== "none" && c.track !== state.track) return false;
      if (q) {
        const hay = normalize(
          [c.title, TECH[c.tech].label, AREAS[c.area].label, c.track ? trackById[c.track].name : ""].join(" ")
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorters = {
      recent: (a, b) => b.end.localeCompare(a.end) || a.title.localeCompare(b.title),
      oldest: (a, b) => a.end.localeCompare(b.end) || a.title.localeCompare(b.title),
      hours: (a, b) => b.hours - a.hours || b.end.localeCompare(a.end),
      name: (a, b) => a.title.localeCompare(b.title, "pt-BR"),
    };
    return list.sort(sorters[state.sort]);
  }

  function renderCourses() {
    const list = getFilteredCourses();
    const hours = sum(list, (c) => c.hours);
    const query = state.query.trim();

    $("#resultsInfo").innerHTML =
      `Exibindo <strong>${list.length}</strong> de ${COURSES.length} cursos · <strong>${hours}h</strong> de carga horária`;

    $("#emptyState").hidden = list.length > 0;
    $("#coursesGrid").innerHTML = list
      .map((c, i) => {
        const area = AREAS[c.area];
        const track = c.track ? trackById[c.track] : null;
        return `
        <article class="card" style="--c:${TECH[c.tech].color}; animation-delay:${Math.min(i, 12) * 30}ms">
          <div class="card__body">
            <div class="card__top">
              ${techBadge(c.tech)}
              <span class="pill" style="--c:${area.color}">${escapeHtml(area.label)}</span>
            </div>
            <h3 class="card__title">${highlight(c.title, query)}</h3>
            ${track ? `<span class="card__track">${ICONS.route}${escapeHtml(track.name)}</span>` : ""}
          </div>
          <div class="card__foot">
            <div class="card__meta">
              <span title="Data de conclusão">${ICONS.calendar}${fmtDate(c.end)}</span>
              <span title="Carga horária">${ICONS.clock}${c.hours}h</span>
            </div>
            <a class="card__link" href="${PROFILE.certificateUrl}" target="_blank" rel="noopener" aria-label="Verificar certificado de ${escapeHtml(c.title)}">
              Verificar ${ICONS.external}
            </a>
          </div>
        </article>`;
      })
      .join("");
  }

  function bindFilters() {
    $("#areaChips").addEventListener("click", (e) => {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      state.area = btn.dataset.area;
      document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === btn));
      renderCourses();
    });

    $("#trackSelect").addEventListener("change", (e) => { state.track = e.target.value; renderCourses(); });
    $("#sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; renderCourses(); });

    let t;
    $("#searchInput").addEventListener("input", (e) => {
      clearTimeout(t);
      t = setTimeout(() => { state.query = e.target.value; renderCourses(); }, 120);
    });

    $("#clearFilters").addEventListener("click", () => {
      Object.assign(state, { area: "all", track: "all", query: "" });
      $("#searchInput").value = "";
      $("#trackSelect").value = "all";
      document.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.area === "all"));
      renderCourses();
    });

    // Atalho "/" para focar a busca
    document.addEventListener("keydown", (e) => {
      const tag = document.activeElement.tagName;
      if (e.key === "/" && tag !== "INPUT" && tag !== "SELECT" && tag !== "TEXTAREA") {
        e.preventDefault();
        $("#searchInput").focus();
        $("#cursos").scrollIntoView({ behavior: "smooth" });
      }
      if (e.key === "Escape" && document.activeElement === $("#searchInput")) {
        $("#searchInput").value = "";
        state.query = "";
        renderCourses();
      }
    });
  }

  /* ───────────── Competências ───────────── */
  function renderSkills() {
    const techHours = Object.entries(groupBy(COURSES, (c) => c.tech))
      .map(([id, list]) => ({ id, hours: sum(list, (c) => c.hours), count: list.length }))
      .sort((a, b) => b.hours - a.hours);
    const max = techHours[0].hours;

    $("#techBars").innerHTML = techHours
      .map(
        (t) => `
        <li class="bar" title="${t.count} ${t.count === 1 ? "curso" : "cursos"}">
          <span class="bar__label">${techBadge(t.id)}${escapeHtml(TECH[t.id].label)}</span>
          <span class="bar__track"><span class="bar__fill" style="--c:${TECH[t.id].color}" data-width="${(t.hours / max) * 100}"></span></span>
          <span class="bar__value">${t.hours}h</span>
        </li>`
      )
      .join("");

    const areaHours = Object.entries(groupBy(COURSES, (c) => c.area))
      .map(([id, list]) => ({ id, hours: sum(list, (c) => c.hours) }))
      .sort((a, b) => b.hours - a.hours);

    let acc = 0;
    const stops = areaHours.map((a) => {
      const from = (acc / totalHours) * 360;
      acc += a.hours;
      const to = (acc / totalHours) * 360;
      return `${AREAS[a.id].color} ${from}deg ${to - 0.8}deg, transparent ${to - 0.8}deg ${to}deg`;
    });
    $("#donut").style.background = `conic-gradient(${stops.join(", ")})`;
    $("#donutTotal").textContent = `${totalHours}h`;

    $("#areaLegend").innerHTML = areaHours
      .map(
        (a) => `<li><i style="background:${AREAS[a.id].color}"></i><span>${escapeHtml(AREAS[a.id].label)}</span>
          <b>${a.hours}h · ${Math.round((a.hours / totalHours) * 100)}%</b></li>`
      )
      .join("");
  }

  /* ───────────── Jornada ───────────── */
  function renderActivity() {
    const quarterKey = (iso) => {
      const d = parseDate(iso);
      return `${d.getFullYear()}-${Math.floor(d.getMonth() / 3) + 1}`;
    };
    const byQ = groupBy(COURSES, (c) => quarterKey(c.end));
    const first = parseDate(firstDate);
    const last = parseDate(lastDate);

    const quarters = [];
    let y = first.getFullYear();
    let q = Math.floor(first.getMonth() / 3) + 1;
    const endY = last.getFullYear();
    const endQ = Math.floor(last.getMonth() / 3) + 1;
    while (y < endY || (y === endY && q <= endQ)) {
      const list = byQ[`${y}-${q}`] || [];
      quarters.push({ y, q, hours: sum(list, (c) => c.hours), count: list.length });
      if (++q > 4) { q = 1; y++; }
    }
    const max = Math.max(...quarters.map((x) => x.hours));

    $("#activityChart").innerHTML = quarters
      .map(
        (x) => `
        <div class="q" title="${x.q}º tri ${x.y}: ${plural(x.count, "curso", "cursos")}, ${x.hours}h">
          <div class="q__barbox">
            <span class="q__val">${x.hours ? x.hours + "h" : ""}</span>
            <span class="q__bar ${x.hours ? "" : "is-zero"}" data-height="${(x.hours / max) * 85}"></span>
          </div>
          <span class="q__label"><b>T${x.q}</b>${String(x.y).slice(2)}</span>
        </div>`
      )
      .join("");
  }

  function renderTimeline() {
    const byYear = groupBy(COURSES, (c) => parseDate(c.end).getFullYear());
    const years = Object.keys(byYear).sort();

    $("#timeline").innerHTML = years
      .map((year, idx) => {
        const list = byYear[year];
        const hours = sum(list, (c) => c.hours);
        const techs = Object.entries(groupBy(list, (c) => c.tech))
          .map(([id, l]) => ({ id, hours: sum(l, (c) => c.hours) }))
          .sort((a, b) => b.hours - a.hours);
        const areas = Object.entries(groupBy(list, (c) => c.area))
          .map(([id, l]) => ({ id, hours: sum(l, (c) => c.hours) }))
          .sort((a, b) => b.hours - a.hours);

        const focus = areas.slice(0, 2).map((a) => `<strong>${escapeHtml(AREAS[a.id].label)}</strong>`).join(" e ");
        const intro = idx === 0 ? "Início da jornada" : year === years.at(-1) ? "Ano mais recente" : "Evolução contínua";

        const milestones = tracksInfo
          .filter((t) => String(parseDate(t.end).getFullYear()) === year)
          .sort((a, b) => a.end.localeCompare(b.end))
          .map((t) => `Trilha <strong>${escapeHtml(t.name)}</strong> concluída em ${fmtMonthYear(t.end)}`);
        if (idx === 0) {
          const firstCourse = [...COURSES].sort((a, b) => a.start.localeCompare(b.start))[0];
          milestones.unshift(`Primeiro curso iniciado: <strong>${escapeHtml(firstCourse.title)}</strong>`);
        }

        return `
        <li class="tl reveal">
          <span class="tl__node">${idx === 0 ? ICONS.flag : ICONS.check}</span>
          <div class="tl__body">
            <div class="tl__head">
              <span class="tl__year">${year}</span>
              <span class="tl__nums">
                <span><strong>${list.length}</strong> cursos</span>
                <span><strong>${hours}h</strong> de estudo</span>
              </span>
            </div>
            <p class="tl__text">${intro} — foco principal em ${focus}.</p>
            ${milestones.length ? `<ul class="tl__milestones">${milestones.map((m) => `<li><span>${m}</span></li>`).join("")}</ul>` : ""}
            <div class="tl__tags">
              ${techs.map((t) => `<span class="tag" style="--c:${TECH[t.id].color}"><i></i>${escapeHtml(TECH[t.id].label)}<em>${t.hours}h</em></span>`).join("")}
            </div>
          </div>
        </li>`;
      })
      .join("");
  }

  /* ───────────── UI: tema, menu, scroll ───────────── */
  function bindTheme() {
    $("#themeToggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      $('meta[name="theme-color"]').setAttribute("content", next === "dark" ? "#0b0d14" : "#f7f8fc");
    });
  }

  function bindNav() {
    const nav = $("#nav");
    const toggle = $("#navToggle");
    const close = () => { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); };

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (e) => { if (e.target.tagName === "A") close(); });
    document.addEventListener("click", (e) => { if (!nav.contains(e.target) && !toggle.contains(e.target)) close(); });

    const header = $("#topo");
    const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 8);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Destaca o link da seção visível
    const links = [...nav.querySelectorAll("a")];
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${en.target.id}`));
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => { const s = $(l.getAttribute("href")); if (s) spy.observe(s); });
  }

  function bindReveal() {
    let countersDone = false;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target;
          el.classList.add("is-visible");

          if (el.classList.contains("hero__card") && !countersDone) { countersDone = true; animateCounters(); }
          el.querySelectorAll("[data-width]").forEach((b) => (b.style.width = b.dataset.width + "%"));
          el.querySelectorAll("[data-height]").forEach((b) => (b.style.height = b.dataset.height + "%"));
          el.querySelectorAll(".donut").forEach((d) => d.classList.add("is-visible"));
          io.unobserve(el);
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  }

  /* ───────────── Init ───────────── */
  renderHero();
  renderTracks();
  renderFilters();
  renderCourses();
  renderSkills();
  renderActivity();
  renderTimeline();
  bindFilters();
  bindTheme();
  bindNav();
  bindReveal();
  $("#year").textContent = new Date().getFullYear();
})();

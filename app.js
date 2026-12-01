(() => {
  "use strict";

  const content = window.portfolioContent;
  const app = document.querySelector("#app");
  const header = document.querySelector(".site-header");
  const workMenu = document.querySelector("#site-works");
  const workToggle = document.querySelector("#work-toggle");
  const workNavigation = document.querySelector("#work-navigation");
  const languages = document.querySelector("#languages");
  const languageButtons = [...languages.querySelectorAll("button")];
  const portfolioTitle = "Daisy’s portfolio";
  const languagePreference = "daisy-portfolio-language";
  const words = {
    home: { zh: "首页", en: "Home" },
    about: { zh: "关于我", en: "About Me" },
    work: { zh: "作品", en: "Work" },
    allWork: { zh: "全部作品", en: "All projects" },
    personalWork: { zh: "项目案例", en: "Project case studies" },
    viewWork: { zh: "查看作品", en: "View work" },
    aboutIntro: { zh: "我做海外品牌营销、社媒与社区运营，也做影像创作。", en: "I work in global brand marketing, social media and community operations. I also make films." },
    missingPage: { zh: "找不到这个页面", en: "Page not found" },
    missingPageIntro: { zh: "可以从全部作品里找到对应的案例。", en: "Browse all projects to find the case study you’re looking for." },
    scrollDown: { zh: "向下滑", en: "Scroll down" },
    contact: { zh: "聊聊机会", en: "Let’s talk" },
    contactIntro: { zh: "如果你想进一步了解我，或正在为团队寻找有相关经验的人，欢迎来信。", en: "If you’d like to get to know me better or you’re looking for someone with a background like mine, I’d love to hear from you." },
    downloadResume: { zh: "下载简历 PDF", en: "Download my résumé" },
    copyEmail: { zh: "复制邮箱", en: "Copy email" },
    emailCopied: { zh: "邮箱已复制。", en: "Email address copied." },
    copyEmailFallback: { zh: "请选中邮箱地址，手动复制。", en: "Select the email address to copy it manually." },
    flowerHint: { zh: "点击花瓣，查看对应板块的作品。", en: "Select a petal to explore that section." },
    projectsHint: { zh: "点击项目，查看案例详情。", en: "Select a project to read the case study." },
    accountsHint: { zh: "点击账号名称，可在 TikTok 查看账号主页。", en: "Select an account name to open its TikTok profile." },
    onThisPage: { zh: "本页内容", en: "On this page" },
    overview: { zh: "项目概况", en: "Overview" },
    accountsOverview: { zh: "双账号运营", en: "Two TikTok accounts" },
    language: { zh: "语言", en: "Language" },
    sections: { zh: "作品集板块", en: "Portfolio sections" },
    breadcrumb: { zh: "当前位置", en: "You are here" },
    table: { zh: "项目对照表", en: "Project comparison" },
    returnToSection: { zh: "返回本板块", en: "Back to section" },
    nextProject: { zh: "下一案例", en: "Next case study" },
    startingPoint: { zh: "起点", en: "Starting point" },
    challenge: { zh: "要解决的问题", en: "The challenge" },
    approach: { zh: "打法", en: "Approach" },
    results: { zh: "项目结果", en: "Results" },
    videoSamples: { zh: "视频示例", en: "Video examples" },
    videos: { zh: "母亲节系列视频", en: "Mother’s Day series videos" },
    play: { zh: "播放", en: "Play" },
    watchOnFeishu: { zh: "在飞书观看成片", en: "Watch on Feishu" },
    previousVideo: { zh: "上一条视频", en: "Previous video" },
    nextVideo: { zh: "下一条视频", en: "Next video" },
    originalPost: { zh: "TikTok 原帖", en: "Original TikTok post" },
    start: { zh: "每日定时启动", en: "Scheduled daily run" },
    decision: { zh: "互动达标或符合保留条件？", en: "Meets the engagement threshold or qualifies for review?" },
    no: { zh: "否", en: "No" },
    yes: { zh: "是", en: "Yes" },
    skip: { zh: "跳过该帖", en: "Skip the post" },
  };

  const petals = [
    { id: "social", label: { zh: "社媒与增长", en: "Social Media & Growth" }, side: -1, vertical: -1, tint: "#f9d66b", ink: "#f2be42", angle: "145deg" },
    { id: "strategy", label: { zh: "品牌策略", en: "Brand Strategy" }, side: 1, vertical: -1, tint: "#f6bc85", ink: "#eb984c", angle: "215deg" },
    { id: "community", label: { zh: "海外社区", en: "Community Operations" }, side: -1, vertical: 1, tint: "#fae1a0", ink: "#f0c859", angle: "35deg" },
    { id: "film", label: { zh: "编导与影像", en: "Film & video" }, side: 1, vertical: 1, tint: "#f6ce73", ink: "#edab45", angle: "310deg" },
  ];

  let language = initialLanguage();
  let pageEvents = new AbortController();
  let nextHistoryId = Date.now();
  let renderedLocation;
  const scrollPositions = new Map();
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const videoObserver = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    for (const { target: video, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      videoObserver.unobserve(video);
      const connection = navigator.connection;
      if (!connection?.saveData && !["slow-2g", "2g"].includes(connection?.effectiveType)) {
        video.preload = "metadata";
      }
    }
  }, { rootMargin: "240px 0px" }) : null;
  history.scrollRestoration = "manual";

  function languageFromUrl() {
    const requested = new URL(location.href).searchParams.get("lang");
    return requested === "zh" || requested === "en" ? requested : null;
  }

  function writeLanguageUrl() {
    const url = new URL(location.href);
    url.searchParams.set("lang", language);
    history.replaceState(history.state, "", url);
  }

  function initialLanguage() {
    const requested = languageFromUrl();
    if (requested) return requested;
    try {
      return localStorage.getItem(languagePreference) === "en" ? "en" : "zh";
    } catch {
      return "zh";
    }
  }

  function t(value) {
    return typeof value === "object" && value !== null ? value[language] : value;
  }

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text != null) element.textContent = text;
    return element;
  }

  function route(categoryId, projectId, sectionId) {
    const path = "#/" + [categoryId, projectId].filter(Boolean).join("/");
    return sectionId ? `${path}?section=${encodeURIComponent(sectionId)}` : path;
  }

  function readRoute() {
    const [path, query] = location.hash.slice(1).split("?", 2);
    const segments = path.split("/").filter(Boolean);
    const [categoryId, projectId] = segments;
    const sectionId = new URLSearchParams(query).get("section");
    if (!categoryId) return { sectionId };
    if (categoryId === "about" && !projectId) return { sectionId: "about" };
    if (categoryId === "work" && !projectId) return { isArchive: true };
    if (segments.length > 2 || !petals.some(petal => petal.id === categoryId)) return { missing: true };
    const category = content[categoryId];
    const project = category.projects.find(item => item.id === projectId);
    if (projectId && !project) return { missing: true };
    return { categoryId, category, project, sectionId };
  }

  function link(href, text, className) {
    const element = node("a", className, text);
    element.href = href;
    return element;
  }

  function textLink(href, label, isExternal = false) {
    const element = link(href, null, "text-link");
    element.append(node("span", "link-label", t(label)));
    if (isExternal) {
      element.target = "_blank";
      element.rel = "noopener noreferrer";
    }
    return element;
  }

  function appendEmphasis(element, value, emphasis) {
    let remainder = t(value);
    const phrases = t(emphasis);
    for (const phrase of Array.isArray(phrases) ? phrases : phrases ? [phrases] : []) {
      if (!phrase) continue;
      const index = remainder.indexOf(phrase);
      if (index < 0) continue;
      element.append(remainder.slice(0, index), node("strong", "", phrase));
      remainder = remainder.slice(index + phrase.length);
    }
    element.append(remainder);
  }

  function image(src, alt, className) {
    const element = node("img", className);
    element.src = src;
    element.alt = alt;
    element.loading = "lazy";
    element.decoding = "async";
    return element;
  }

  function pointOnCurve(start, curve, position) {
    const remaining = 1 - position;
    const first = remaining ** 3;
    const second = 3 * remaining ** 2 * position;
    const third = 3 * remaining * position ** 2;
    const last = position ** 3;
    return [
      first * start[0] + second * curve[0] + third * curve[2] + last * curve[4],
      first * start[1] + second * curve[1] + third * curve[3] + last * curve[5],
    ];
  }

  function petalShape({ side, vertical }) {
    const points = [[52, 46]];
    const curves = [
      [51, 36, 55, 24, 65, 15], [75, 6, 86, 4, 93, 12],
      [100, 20, 96, 32, 87, 38], [78, 45, 66, 49, 55, 49],
      [53, 49, 52, 48, 52, 46],
    ];
    for (const curve of curves) {
      const origin = points.at(-1);
      for (let i = 1; i <= 18; i++) points.push(pointOnCurve(origin, curve, i / 18));
    }
    const polygon = points.map(([x, y]) => {
      return `${(50 + side * (x - 50)).toFixed(2)}% ${(50 - vertical * (y - 50)).toFixed(2)}%`;
    });
    return `polygon(${polygon.join(",")})`;
  }

  function renderHome() {
    const home = node("div", "home");
    const intro = renderAbout();
    const jump = textLink(route(null, null, "projects"), words.personalWork);
    jump.classList.add("home-project-jump");
    const arrow = node("span", "scroll-arrow");
    arrow.setAttribute("aria-hidden", "true");
    const action = node("span", "scroll-copy");
    action.append(jump.firstElementChild, node("small", "", t(words.scrollDown)));
    jump.append(arrow, action);
    intro.append(jump);

    const projects = node("section", "page home-projects");
    projects.id = "projects";
    projects.tabIndex = -1;
    projects.dataset.sectionAnchor = "";
    projects.setAttribute("aria-labelledby", "projects-title");
    const title = node("h2", "", t(words.personalWork));
    title.id = "projects-title";
    const flower = node("nav", "flower");
    flower.setAttribute("aria-label", t(words.sections));
    flower.setAttribute("aria-describedby", "flower-instruction");
    for (const petal of petals) {
      const entry = link(route(petal.id), null, "petal");
      entry.style.clipPath = petalShape(petal);
      entry.style.setProperty("--label-x", `${50 + 27 * petal.side}%`);
      entry.style.setProperty("--label-y", `${50 + 25 * petal.vertical}%`);
      entry.style.setProperty("--move-x", `${5 * petal.side}px`);
      entry.style.setProperty("--move-y", `${4 * petal.vertical}px`);
      entry.style.setProperty("--tint", petal.tint);
      entry.style.setProperty("--ink-color", petal.ink);
      entry.style.setProperty("--ink-angle", petal.angle);
      const label = node("span", "petal-label");
      label.append(node("span", "link-label", t(petal.label)));
      entry.append(label);
      flower.append(entry);
    }
    const center = node("div", "flower-core");
    center.setAttribute("aria-hidden", "true");
    flower.append(center);
    const hint = node("p", "section-hint", t(words.flowerHint));
    hint.id = "flower-instruction";
    const workLink = textLink(route("work"), words.allWork);
    workLink.classList.add("home-archive-link");
    projects.append(title, flower, hint, workLink);
    home.append(intro, projects);
    if (content.about.contact.email) home.append(renderContact(content.about.contact.email));
    return home;
  }

  function breadcrumb(categoryId, category) {
    const trail = node("nav", "crumbs");
    trail.setAttribute("aria-label", t(words.breadcrumb));
    trail.append(textLink(route(), words.home));
    if (category) {
      const separator = node("span", "", "/");
      separator.setAttribute("aria-hidden", "true");
      trail.append(separator, textLink(route(categoryId), category.title));
    }
    return trail;
  }

  function heading(title, subtitle, descriptions, alternateTitle) {
    const group = node("header", "heading");
    group.append(node("h1", "", t(title)));
    if (t(alternateTitle)) group.append(node("p", "alternate-title", t(alternateTitle)));
    if (subtitle) group.append(node("p", "subtitle", t(subtitle)));
    for (const description of descriptions || []) {
      if (t(description)) group.append(node("p", "intro", t(description)));
    }
    return group;
  }

  function renderAbout() {
    const bio = content.about;
    const page = node("section", "page about-page home-intro");
    page.id = "about";
    page.tabIndex = -1;
    page.dataset.sectionAnchor = "";
    page.setAttribute("aria-labelledby", "about-title");
    const profile = node("div", "about-profile");
    const basic = node("section", "about-basics");
    const facts = node("dl", "about-facts");
    for (const item of bio.basic) {
      const row = node("div");
      const value = node("dd");
      value.append(node("span", "", t(item.value)));
      if (item.period) value.append(node("span", "about-period", t(item.period)));
      row.append(node("dt", "", t(item.label)), value);
      facts.append(row);
    }
    basic.append(node("h2", "", t(bio.basicTitle)), facts);

    const experience = node("section", "about-experience");
    const roles = node("ul", "about-roles");
    for (const item of bio.experience) {
      const row = node("li");
      const role = [t(item.role), t(item.status)].filter(Boolean).join(" · ");
      row.append(node("strong", "", t(item.organization)), " ", node("span", "about-role", role));
      if (item.period) row.append(node("span", "experience-period", t(item.period)));
      roles.append(row);
    }
    experience.append(node("h2", "", t(bio.experienceTitle)), roles);

    const portrait = node("figure", "about-portrait");
    const photo = image(bio.portrait.src, t(bio.portrait.alt));
    photo.width = bio.portrait.width;
    photo.height = bio.portrait.height;
    photo.loading = "eager";
    portrait.append(photo);
    profile.append(basic, experience, portrait);

    const details = node("div", "about-details");
    for (const group of bio.details) {
      const section = node("section", "about-detail");
      const items = node("ul");
      for (const item of group.items) items.append(node("li", "", t(item)));
      section.append(node("h2", "", t(group.title)), items);
      details.append(section);
    }

    const title = heading(words.about, null, [words.aboutIntro]);
    title.querySelector("h1").id = "about-title";
    const { email, resume } = bio.contact;
    title.classList.add("about-heading");
    const actions = node("div", "about-actions");
    actions.append(textLink(route(null, null, "projects"), words.viewWork));
    if (resume) {
      const download = textLink(resume.src, words.downloadResume, true);
      download.download = resume.filename;
      actions.append(download);
    }
    if (email) actions.append(textLink(route(null, null, "contact"), words.contact));
    title.append(actions);
    page.append(title, profile, details);
    return page;
  }

  function renderContact(email) {
    const section = node("section", "page home-contact");
    section.id = "contact";
    section.tabIndex = -1;
    section.dataset.sectionAnchor = "";
    section.setAttribute("aria-labelledby", "contact-title");
    const title = node("h2", "", t(words.contact));
    title.id = "contact-title";
    const message = node("div", "contact-message");
    message.append(title, node("p", "", t(words.contactIntro)));

    const details = node("div", "contact-details");
    const address = textLink(`mailto:${email}`, email);
    address.classList.add("contact-address");
    const actions = node("div", "contact-actions");
    const copy = node("button", "contact-copy", t(words.copyEmail));
    copy.type = "button";
    const feedback = node("span", "contact-feedback");
    feedback.setAttribute("role", "status");
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        feedback.textContent = t(words.emailCopied);
      } catch {
        feedback.textContent = t(words.copyEmailFallback);
      }
    }, { signal: pageEvents.signal });
    actions.append(copy, feedback);
    details.append(address, actions);
    section.append(message, details);
    return section;
  }

  function projectCard(categoryId, project, isArchive = false) {
    const card = node("article", "project-card");
    const entry = link(route(categoryId, project.id), null, "project-link");
    const visual = node("div", "project-visual");
    const archiveCover = isArchive ? project.archiveCover : undefined;
    const logo = !isArchive && project.cardLogo;
    const cover = archiveCover?.src || logo || project.cover;
    const contain = archiveCover ? archiveCover.background : !logo && project.containCover;
    const thumb = node("div", "project-thumb" + (logo ? " is-brand-logo" : ""));
    if (archiveCover?.background) {
      thumb.classList.add("is-extended-cover");
      thumb.style.background = archiveCover.background;
    }
    thumb.append(image(cover, "", contain ? "full-image" : ""));
    visual.append(thumb);
    if (project.coverCaption) visual.append(node("small", "project-cover-note", t(project.coverCaption)));
    const summary = node("div", "project-summary");
    const title = node(isArchive ? "h3" : "h2");
    title.append(node("span", "link-label", t(project.title)));
    summary.append(title);
    if (project.cardMeta) summary.append(node("p", "project-meta", t(project.cardMeta)));
    if (project.tease) summary.append(node("p", "", t(project.tease)));
    entry.append(visual, summary);
    card.append(entry);
    return card;
  }

  function renderCategory(categoryId, category) {
    const page = node("section", "page category-page");
    page.append(breadcrumb(), heading(category.title, null, category.introParagraphs || [category.intro]));
    const modifier = category.projects.length === 1 ? " is-featured" : categoryId === "social" ? " is-logo-index" : "";
    const cards = node("div", "projects project-index" + modifier);
    for (const project of category.projects) cards.append(projectCard(categoryId, project));
    page.append(cards, node("p", "section-hint", t(words.projectsHint)));
    return page;
  }

  function renderArchive() {
    const page = node("section", "page archive-page");
    page.append(breadcrumb(), heading(words.allWork));
    for (const { id, label } of petals) {
      const group = node("section", "archive-group");
      const groupTitle = node("h2", "archive-group-title", t(label));
      groupTitle.id = `archive-${id}`;
      group.setAttribute("aria-labelledby", groupTitle.id);
      const cards = node("div", "projects project-index is-archive");
      for (const project of content[id].projects) cards.append(projectCard(id, project, true));
      group.append(groupTitle, cards);
      page.append(group);
    }
    return page;
  }

  function renderMissingPage() {
    const page = node("section", "page");
    page.append(breadcrumb(), heading(words.missingPage, null, [words.missingPageIntro]), textLink(route("work"), words.allWork));
    return page;
  }

  function renderStats(block) {
    const list = node("dl", "stats");
    for (const item of block.items) {
      const group = node("div");
      group.append(node("dt", "", t(item.label)), node("dd", "", t(item.value)));
      list.append(group);
    }
    return list;
  }

  function renderImages(block) {
    const gallery = node("div", "image-grid" + (block.reels ? " reels" : ""));
    if (block.layout) gallery.classList.add(`is-${block.layout}`);
    for (const item of block.items) {
      const figure = node("figure");
      const picture = image(item.src, t(item.alt || item.caption) || "");
      if (item.width && item.height) {
        picture.width = item.width;
        picture.height = item.height;
      }
      if (item.url) {
        const external = link(item.url);
        external.target = "_blank";
        external.rel = "noopener noreferrer";
        external.setAttribute("aria-label", t(item.alt || item.caption));
        external.append(picture);
        figure.append(external);
      } else {
        figure.append(picture);
      }
      if (item.caption) figure.append(node("figcaption", "", t(item.caption)));
      gallery.append(figure);
    }
    return gallery;
  }

  function makeVideo(block) {
    const video = node("video");
    video.controls = true;
    video.playsInline = true;
    video.preload = "none";
    if (block.poster) video.poster = block.poster;
    const source = node("source");
    source.src = block.src;
    source.type = "video/mp4";
    video.append(source);
    if (block.caption) video.setAttribute("aria-label", t(block.caption));
    return video;
  }

  function renderVideo(block) {
    const figure = node("figure", "media" + (block.portrait ? " is-portrait" : ""));
    const video = makeVideo(block);
    if (block.feishuUrl) {
      const watch = textLink(block.feishuUrl, words.watchOnFeishu, true);
      watch.classList.add("media-watch");
      const arrow = node("span", "", "↗");
      arrow.setAttribute("aria-hidden", "true");
      watch.append(arrow);
      figure.append(watch);
    } else {
      videoObserver?.observe(video);
    }
    figure.append(video);
    if (block.caption) figure.append(node("figcaption", "", t(block.caption)));
    return figure;
  }

  function renderFilmMedia(block) {
    const group = node("div", "film-media");
    if (block.video.portrait) group.classList.add("is-portrait");
    group.append(renderVideo(block.video), renderImages(block.stills));
    return group;
  }

  function renderCarousel(block) {
    const carousel = node("section", "video-carousel");
    carousel.setAttribute("aria-label", t(words.videos));
    const track = node("div", "video-track");
    const toolbar = node("div", "video-toolbar");
    const previous = node("button", "", t(words.previousVideo));
    const next = node("button", "", t(words.nextVideo));
    const position = node("span", "video-position");
    position.setAttribute("aria-live", "polite");
    toolbar.append(position, previous, next);
    const videos = [];
    const slides = [];
    let activeIndex = -1;
    let pendingFrame;

    function select(index) {
      if (activeIndex === index) return;
      activeIndex = index;
      for (const [slideIndex, slide] of slides.entries()) {
        const active = slideIndex === index;
        slide.classList.toggle("is-current", active);
        if (!active) videos[slideIndex].pause();
      }
      previous.disabled = index === 0;
      next.disabled = index === slides.length - 1;
      position.textContent = `${index + 1} / ${slides.length}`;
    }

    function offsetFor(slide) {
      return slide.offsetLeft + (slide.offsetWidth - track.clientWidth) / 2;
    }

    function seekSlide(index, behavior) {
      const slide = slides[index];
      if (!slide) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) behavior = "instant";
      track.scrollTo({ left: offsetFor(slide), behavior });
    }

    function updateActive() {
      pendingFrame = undefined;
      if (!track.isConnected) return;
      let closest = 0;
      for (let index = 1; index < slides.length; index++) {
        if (Math.abs(offsetFor(slides[index]) - track.scrollLeft) < Math.abs(offsetFor(slides[closest]) - track.scrollLeft)) {
          closest = index;
        }
      }
      select(closest);
    }

    const releaseFrame = () => {
      if (pendingFrame === undefined) pendingFrame = requestAnimationFrame(updateActive);
    };
    const dateFormat = new Intl.DateTimeFormat(language === "zh" ? "zh-CN" : "en", {
      year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
    });

    for (const [index, item] of block.items.entries()) {
      const card = node("article", "video-card");
      const frame = node("div", "video-frame");
      const video = makeVideo(item);
      video.controls = false;
      const play = node("button", "video-play");
      play.setAttribute("aria-label", `${t(words.play)} ${t(item.caption)}`);
      play.append(node("span", "play-symbol"));
      play.addEventListener("click", () => {
        if (drag?.moved) return;
        seekSlide(index, "instant");
        select(index);
        video.play().catch(() => {});
      });
      video.addEventListener("play", () => {
        video.controls = true;
        play.hidden = true;
      });

      const date = node("time", "", dateFormat.format(new Date(item.date)));
      date.dateTime = item.date;
      frame.append(video, play);
      const dated = node("p", "video-date");
      if (item.dateSource) dated.append(`${t(item.dateSource)} · `);
      dated.append(date);
      card.append(frame, node("h4", "", t(item.caption)), dated, textLink(item.url, words.originalPost, true));
      videos.push(video);
      slides.push(card);
      track.append(card);
    }

    let drag;
    track.addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse" || event.button !== 0 || event.target.closest("video, a")) return;
      drag = { id: event.pointerId, x: event.clientX, start: track.scrollLeft, moved: false };
    });
    track.addEventListener("pointermove", event => {
      if (!drag || drag.id !== event.pointerId || !event.buttons) return;
      const distance = event.clientX - drag.x;
      if (!drag.moved && Math.abs(distance) < 6) return;
      if (!drag.moved) {
        drag.moved = true;
        track.setPointerCapture(event.pointerId);
        track.classList.add("is-dragging");
      }
      track.scrollLeft = drag.start - distance;
    });
    function finishDrag() {
      if (drag?.moved) {
        updateActive();
        track.classList.remove("is-dragging");
        seekSlide(activeIndex, "smooth");
      }
      drag = undefined;
    }
    track.addEventListener("pointerup", finishDrag);
    track.addEventListener("lostpointercapture", finishDrag);
    track.addEventListener("pointercancel", finishDrag);
    track.addEventListener("scroll", releaseFrame, { passive: true });
    track.addEventListener("keydown", event => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key) || event.target.closest("video")) return;
      event.preventDefault();
      seekSlide(activeIndex + (event.key === "ArrowRight" ? 1 : -1), "smooth");
    });
    previous.addEventListener("click", () => seekSlide(activeIndex - 1, "smooth"));
    next.addEventListener("click", () => seekSlide(activeIndex + 1, "smooth"));
    window.addEventListener("resize", releaseFrame, { passive: true, signal: pageEvents.signal });
    select(0);
    carousel.append(track, toolbar);
    return carousel;
  }

  function renderLinks(block) {
    const list = node("ul", "external-links");
    for (const item of block.items) {
      const entry = node("li");
      entry.append(textLink(item.url, item.title, true));
      list.append(entry);
    }
    return list;
  }

  function renderTable(block) {
    const wrapper = node("div", "table-wrap");
    wrapper.tabIndex = 0;
    wrapper.setAttribute("role", "region");
    wrapper.setAttribute("aria-label", t(words.table));
    const table = node("table");
    const row = table.createTHead().insertRow();
    const headers = t(block.headers);
    for (const text of headers) {
      const label = node("th", "", text);
      label.scope = "col";
      row.append(label);
    }
    const body = table.createTBody();
    for (const entries of block.rows) {
      const cells = body.insertRow();
      for (const [index, value] of t(entries.cells || entries).entries()) {
        const cell = cells.insertCell();
        cell.dataset.label = headers[index];
        const reference = entries.links?.[index];
        if (reference) {
          const line = node("span");
          line.append(textLink(reference.url, reference.title, true), t(reference.suffix));
          cell.append(line);
        } else {
          const line = node("span");
          appendEmphasis(line, value, entries.emphasis?.[index]);
          cell.append(line);
        }
      }
    }
    wrapper.append(table);
    return wrapper;
  }

  function renderTimeline(block) {
    const timeline = node("ol", "timeline");
    timeline.style.setProperty("--step-count", block.items.length);
    for (const item of block.items) {
      const step = node("li");
      step.append(node("h3", "", t(item.title)), node("p", "", t(item.text)));
      timeline.append(step);
    }
    return timeline;
  }

  function renderFlow(block) {
    const chart = node("div", "flow");
    chart.append(node("div", "flow-node", t(words.start)));
    for (const item of [...block.items, block.review].filter(Boolean)) {
      const line = node("div", "flow-connector");
      line.setAttribute("aria-hidden", "true");
      chart.append(line);
      const step = node("div", "flow-node");
      step.append(node("h4", "", t(item.title)), node("p", "", t(item.text)));
      chart.append(step);
      if (item.branch) {
        const branch = node("div", "flow-branch");
        branch.append(node("div", "flow-decision", t(words.decision)));
        const no = node("div", "flow-skip");
        no.append(node("span", "flow-no", t(words.no)), node("div", "flow-node flow-end", t(words.skip)));
        branch.append(no);
        const line = node("div", "flow-connector");
        line.setAttribute("aria-hidden", "true");
        chart.append(line, branch, node("span", "flow-yes", t(words.yes)));
      }
    }
    return chart;
  }

  function renderList(items) {
    const list = node("ul", "content-list");
    for (const item of items) {
      const entry = node("li");
      const label = t(item.lead);
      if (label) entry.append(node("strong", "", label));
      appendEmphasis(entry, item, item.emphasis);
      list.append(entry);
    }
    return list;
  }

  function renderVocReport(block) {
    const report = node("figure", "voc-report");
    const caption = node("figcaption", "voc-report-caption");
    caption.append(node("strong", "", t(block.title)), node("p", "", t(block.note)));
    const sections = node("div", "voc-report-sections");
    for (const entry of block.sections) {
      const section = node("section", "voc-report-section");
      const items = node("dl", "voc-report-fields");
      if (entry.fieldLabel) items.setAttribute("aria-label", t(entry.fieldLabel));
      for (const item of entry.items) {
        const row = node("div");
        row.append(node("dt", "", t(item.label)), node("dd", "", t(item.detail)));
        items.append(row);
      }
      section.append(node("h4", "", t(entry.title)), items);
      sections.append(section);
    }
    report.append(caption, sections);
    return report;
  }

  function renderAccounts(block) {
    const grid = node("div", "accounts");
    for (const item of block.items) {
      const account = node("section", "account");
      const header = node("header", "account-heading");
      const title = node("h3");
      title.append(textLink(item.url, item.title, true));
      header.append(node("p", "phase", t(item.phase)), title, node("p", "renamed", t(item.renamed)));
      const screenshot = node("figure", "account-profile");
      screenshot.append(image(item.cover, t(item.coverAlt)));
      const startingPoint = node("div", "account-detail");
      startingPoint.append(node("h4", "", t(words.startingPoint)), node("p", "", t(item.startingPoint)));
      const challenge = node("div", "account-detail");
      challenge.append(node("h4", "", t(words.challenge)), node("p", "", t(item.challenge)));
      const approach = node("div", "account-detail");
      approach.append(node("h4", "", t(words.approach)), renderList(item.approach));
      const results = node("div", "account-detail");
      results.append(node("h4", "", t(words.results)), renderStats({ items: item.stats }));
      const samples = node("div", "account-detail");
      const gallery = node("div", "account-samples");
      for (const sample of item.samples) gallery.append(image(sample.src, t(sample.alt)));
      samples.append(node("h4", "", t(words.videoSamples)), gallery);
      account.append(
        header, screenshot, startingPoint, challenge, approach, results, samples,
      );
      grid.append(account);
    }
    grid.append(node("p", "section-hint", t(words.accountsHint)));
    return grid;
  }

  const blockRenderers = {
    p: block => {
      const paragraph = node("p", block.variant || block.className);
      const prefix = t(block.lead);
      if (prefix && !t(block).includes(prefix)) {
        paragraph.append(node("strong", "", prefix));
        if (!/^\s/.test(t(block))) paragraph.append(" ");
      }
      appendEmphasis(paragraph, block, block.variant === "strong" ? t(block) : block.emphasis || block.lead);
      return paragraph;
    },
    h: block => node(`h${block.level || 2}`, "", t(block)),
    quote: block => node("blockquote", "", t(block)),
    stats: renderStats,
    images: renderImages,
    video: renderVideo,
    "film-media": renderFilmMedia,
    carousel: renderCarousel,
    list: block => renderList(block.items),
    links: renderLinks,
    table: renderTable,
    steps: renderTimeline,
    flow: renderFlow,
    accounts: renderAccounts,
    "voc-report": renderVocReport,
  };

  function caseContents(entries, categoryId, projectId) {
    const index = node("nav", "case-index");
    index.setAttribute("aria-label", t(words.onThisPage));
    const list = node("ol");
    const links = entries.map(entry => {
      const row = node("li");
      row.dataset.depth = entry.depth;
      const entryLink = textLink(route(categoryId, projectId, entry.target.id), entry.label);
      entryLink.classList.add("index-link");
      row.append(entryLink);
      list.append(row);
      return entryLink;
    });
    let active = -1;
    function update() {
      if (!index.isConnected) return;
      const line = header.offsetHeight + 24;
      let current = 0;
      for (const [position, entry] of entries.entries()) {
        if (entry.target.getBoundingClientRect().top <= line) current = position;
        else break;
      }
      const end = document.documentElement.scrollHeight - window.innerHeight;
      if (end > 0 && window.scrollY >= end - 2) current = entries.length - 1;
      if (current === active) return;
      links[active]?.removeAttribute("aria-current");
      links[current].setAttribute("aria-current", "location");
      active = current;
    }
    window.addEventListener("scroll", update, { passive: true, signal: pageEvents.signal });
    window.addEventListener("resize", update, { passive: true, signal: pageEvents.signal });
    requestAnimationFrame(update);
    index.append(node("p", "", t(words.onThisPage)), list);
    return index;
  }

  function renderCaseBody(categoryId, project) {
    const layout = node("div", "case-layout");
    const body = node("div", "case-content");
    const entries = [];
    let section;
    let sectionNumber = 0;
    function addAnchor(target, id) {
      target.id = id;
      target.tabIndex = -1;
      target.dataset.sectionAnchor = "";
    }
    for (const block of project.blocks) {
      const level = block.type === "h" ? block.level || 2 : 0;
      const element = blockRenderers[block.type](block);
      if (!section || level === 2) {
        section = node("section", "case-section");
        body.append(section);
        if (!level) {
          addAnchor(section, "overview");
          entries.push({ label: project.id === "xtool" ? words.accountsOverview : words.overview, target: section, depth: 2 });
        }
      }
      if (level === 2 || block.sectionId) {
        const id = block.sectionId || `part-${++sectionNumber}`;
        addAnchor(element, id);
        entries.push({ label: block.tocTitle || block, target: element, depth: level });
        if (level === 2) section.setAttribute("aria-labelledby", element.id);
      }
      section.append(element);
    }
    if (entries.length > 1) {
      layout.classList.add("has-index");
      layout.append(caseContents(entries, categoryId, project.id));
    }
    layout.append(body);
    return layout;
  }

  function renderProject(categoryId, category, project) {
    const page = node("article", "page case-page");
    if (categoryId === "film") page.classList.add("is-film-case");
    const intro = project.heroIntro || (project.showTease !== false && project.tease);
    page.append(breadcrumb(categoryId, category), heading(project.heroTitle || project.title, project.subtitle, [intro], project.alternateTitle));
    page.append(renderCaseBody(categoryId, project));
    const projects = petals.flatMap(({ id }) => content[id].projects.map(item => ({ categoryId: id, project: item })));
    const next = projects[projects.findIndex(item => item.project === project) + 1];
    const related = node("nav", "related");
    related.setAttribute("aria-label", t(words.sections));
    const browse = node("div", "related-links");
    browse.append(textLink(route(categoryId), words.returnToSection), textLink(route("work"), words.allWork));
    if (content.about.contact.email) browse.append(textLink(route(null, null, "contact"), words.contact));
    related.append(browse);
    if (next) {
      const nextLink = textLink(route(next.categoryId, next.project.id), next.project.title);
      nextLink.classList.add("next-project");
      nextLink.prepend(node("span", "next-project-label", t(words.nextProject)));
      related.append(nextLink);
    }
    page.append(related);
    return page;
  }

  function renderNavigation(categoryId, project, isArchive) {
    workNavigation.setAttribute("aria-label", t(words.sections));
    workToggle.textContent = t(words.work);
    const archiveLink = textLink(route("work"), words.allWork);
    if (isArchive) archiveLink.setAttribute("aria-current", "page");
    const categoryLinks = petals.map(({ id, label }) => {
      const entry = textLink(route(id), label);
      if (id === categoryId) entry.setAttribute("aria-current", project ? "location" : "page");
      return entry;
    });
    workNavigation.replaceChildren(archiveLink, ...categoryLinks);
  }

  function render() {
    pageEvents.abort();
    pageEvents = new AbortController();
    videoObserver?.disconnect();
    for (const video of app.querySelectorAll("video")) video.pause();
    const { categoryId, category, project, isArchive, missing } = readRoute();
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    document.body.classList.toggle("is-home", !category && !isArchive && !missing);
    renderNavigation(categoryId, project, isArchive);
    languages.setAttribute("aria-label", t(words.language));
    for (const button of languageButtons) button.setAttribute("aria-pressed", String(button.dataset.language === language));

    const pageName = t(missing ? words.missingPage : isArchive ? words.allWork : project?.title || category?.title);
    document.title = pageName ? `${pageName} · ${portfolioTitle}` : portfolioTitle;
    let page;
    if (missing) page = renderMissingPage();
    else if (isArchive) page = renderArchive();
    else if (project) page = renderProject(categoryId, category, project);
    else if (category) page = renderCategory(categoryId, category);
    else page = renderHome();
    app.replaceChildren(page);
    app.querySelector("h1").tabIndex = -1;
  }

  function rememberScroll() {
    if (renderedLocation) scrollPositions.set(renderedLocation.entry, window.scrollY);
  }

  function showLocation({ restore = false, activate = false } = {}) {
    const hash = location.hash;
    const path = hash.split("?", 1)[0].replace(/^#\/about$/, "#/") || "#/";
    const requested = languageFromUrl();
    const languageChanged = requested && requested !== language;
    if (languageChanged) language = requested;
    let entry = history.state?.portfolioEntry;
    if (!entry) {
      entry = ++nextHistoryId;
      history.replaceState({ ...history.state, portfolioEntry: entry }, "");
    }
    if (!activate && !languageChanged && renderedLocation?.hash === hash && renderedLocation.entry === entry) return;
    const samePage = renderedLocation?.path === path;
    renderedLocation = { hash, path, entry };
    if (!samePage || languageChanged) render();
    const savedScroll = restore ? scrollPositions.get(entry) : undefined;
    if (savedScroll !== undefined) {
      window.scrollTo(0, savedScroll);
      return;
    }
    const { sectionId } = readRoute();
    const target = sectionId && document.getElementById(sectionId);
    if (target?.hasAttribute("data-section-anchor")) {
      if (activate) target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start", behavior: activate && samePage && !reducedMotion.matches ? "smooth" : "auto" });
    } else if (!samePage || activate) {
      window.scrollTo(0, 0);
      if (activate) app.querySelector("h1").focus({ preventScroll: true });
    }
  }

  function setLanguage(nextLanguage) {
    if (nextLanguage === language) return;
    const oldVideos = [...app.querySelectorAll("video")];
    const oldTrack = app.querySelector(".video-track");
    const activeCard = oldTrack?.querySelector(".video-card.is-current");
    const activeSlide = activeCard ? [...oldTrack.children].indexOf(activeCard) : -1;
    const currentVideo = oldVideos.find(video => !video.paused) || activeCard?.querySelector("video") || oldVideos.find(video => video.currentTime > 0);
    const currentVideoTime = currentVideo?.currentTime;
    const wasPlaying = currentVideo && !currentVideo.paused && !currentVideo.ended;
    const offset = window.scrollY;
    const activeSection = [...app.querySelectorAll("[data-section-anchor]")].findLast(element => {
      return element.getBoundingClientRect().top <= header.offsetHeight + 24;
    });
    const relativeOffset = activeSection?.getBoundingClientRect().top;
    language = nextLanguage;
    writeLanguageUrl();
    try {
      localStorage.setItem(languagePreference, language);
    } catch {
      // Language still changes when local storage is unavailable.
    }
    render();
    const translatedSection = activeSection && document.getElementById(activeSection.id);
    window.scrollTo(0, translatedSection ? window.scrollY + translatedSection.getBoundingClientRect().top - relativeOffset : offset);
    if (activeSlide >= 0) {
      const track = app.querySelector(".video-track");
      const card = track.children[activeSlide];
      track.scrollLeft = card.offsetLeft + (card.offsetWidth - track.clientWidth) / 2;
    }
    const video = app.querySelectorAll("video")[oldVideos.indexOf(currentVideo)];
    if (video && currentVideoTime > 0) {
      const restorePlayback = () => {
        video.controls = true;
        const play = video.parentElement.querySelector(".video-play");
        if (play) play.hidden = true;
        video.currentTime = currentVideoTime;
        if (wasPlaying) video.play().catch(() => {});
      };
      if (video.readyState) restorePlayback();
      else {
        video.addEventListener("loadedmetadata", restorePlayback, { once: true });
        video.preload = "metadata";
        video.load();
      }
    }
  }

  function addPaperGrain() {
    const canvas = document.createElement("canvas");
    const size = 256;
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let seed = 27439;
    function random() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    const im = ctx.createImageData(size, size);
    for (let i = 0; i < im.data.length; i += 4) {
      const brightness = random();
      const value = brightness < .55 ? 81 : 255;
      im.data[i] = im.data[i + 1] = im.data[i + 2] = value;
      im.data[i + 3] = Math.floor(random() ** 2 * (value === 81 ? 26 : 56));
    }
    ctx.putImageData(im, 0, 0);
    ctx.lineWidth = .52;
    for (let i = 0; i < 2100; i++) {
      ctx.strokeStyle = i % 2 ? "#967f5a11" : "#fff7de65";
      const x = random() * size;
      const y = random() * size;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 1 + random() * 3.3, y + random() * 2 - 1);
      ctx.stroke();
    }
    document.documentElement.style.setProperty("--grain", `url("${canvas.toDataURL()}")`);
  }

  for (const button of languageButtons) button.addEventListener("click", () => setLanguage(button.dataset.language));
  workToggle.addEventListener("click", () => workToggle.setAttribute("aria-expanded", String(workToggle.getAttribute("aria-expanded") === "false")));
  workMenu.addEventListener("keydown", event => {
    if (event.key === "Escape" && workToggle.getAttribute("aria-expanded") === "true") {
      workToggle.setAttribute("aria-expanded", "false");
      workToggle.focus();
    }
  });
  document.addEventListener("click", event => {
    const anchor = event.target.closest("a[href^='#/']");
    if (anchor || !workMenu.contains(event.target)) workToggle.setAttribute("aria-expanded", "false");
    if (!anchor || event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    rememberScroll();
    const hash = anchor.getAttribute("href");
    if (location.hash !== hash) history.pushState({ portfolioEntry: ++nextHistoryId }, "", hash);
    showLocation({ activate: true });
  });
  app.addEventListener("play", event => {
    if (!(event.target instanceof HTMLVideoElement)) return;
    for (const video of app.querySelectorAll("video")) {
      if (video !== event.target) video.pause();
    }
  }, true);
  window.addEventListener("scroll", rememberScroll, { passive: true });
  window.addEventListener("popstate", () => showLocation({ restore: true }));
  window.addEventListener("hashchange", () => showLocation());
  addPaperGrain();
  writeLanguageUrl();
  showLocation();
})();

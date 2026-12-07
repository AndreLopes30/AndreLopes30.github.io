(() => {
  "use strict";

  const root = document.documentElement;
  const nav = document.querySelector("#nav");
  const controls = document.querySelector(".controls");
  const menuButton = document.querySelector("#menu-toggle");
  const languageButton = document.querySelector("#language");
  const themeButton = document.querySelector("#theme");
  const description = document.querySelector('meta[name="description"]');
  const textNodes = [...document.querySelectorAll("[data-i18n]")];
  // Editorial copy lives with its translation on each static project page.
  const projectCopy = [...document.querySelectorAll("[data-en]")].map(node => ({
    node, pt: node.textContent, en: node.dataset.en
  }));
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  const desktop = window.matchMedia("(min-width: 48rem)");

  // Portuguese lives in the document so the complete portfolio works without JavaScript.
  const messages = {
    "pt-BR": {
      ...Object.fromEntries(textNodes.map(node => [node.dataset.i18n, node.textContent])),
      title: document.title,
      description: description.content,
      nav: "Menu principal",
      lightTheme: "Ativar tema claro",
      darkTheme: "Ativar tema escuro",
      openMenu: "Abrir menu",
      closeMenu: "Fechar menu"
    },
    en: {
      title: "André Ferreira — Backend Development and Integrations",
      description: "André Ferreira’s professional portfolio. Experience with REST APIs, enterprise integrations and systems analysis.",
      nav: "Main navigation",
      lightTheme: "Switch to light theme",
      darkTheme: "Switch to dark theme",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      skip: "Skip to content",
      about: "About",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
      role: "Backend Developer · Systems & Integrations",
      intro: "I work on REST API integrations at Pandapé (Redarbor). At Asisto I developed and maintained systems with Python, Odoo and PostgreSQL.",
      heroProjects: "Personal projects with Java, Spring Boot and FastAPI.",
      availability: "Open to new opportunities",
      location: "Guarulhos, São Paulo, Brazil",
      workModes: "On-site, hybrid and remote",
      seeProjects: "View projects",
      api: "REST API",
      integrations: "Integrations",
      data: "Data",
      featured: "Personal projects",
      profile: "Profile",
      aboutMe: "About me",
      bio: "At work, I turn business needs into technical requirements and use data and logs to investigate failures. In personal projects, I explore how APIs, automation and message queues can make integrations more reliable.",
      interests: "My focus is backend development and integrations. I’m also open to systems analysis and application support roles, as well as IT roles where I can develop my infrastructure and cloud skills.",
      languages: "Native Portuguese · English B2",
      career: "Background",
      work: "Professional experience",
      redarborRole: "Junior Operations Analyst | API Requirements and Integrations",
      redarborStart: "May 2026",
      present: "present",
      redarborMeetings: "Join technical meetings with clients and partners to gather needs, understand business rules and align on expected outcomes.",
      redarborRequirements: "Analyze integration requirements and feasibility, identify API endpoints and contracts, and map integration flows, business rules and data exchange between platforms.",
      redarborValidation: "Investigate HTTP requests and responses, JSON payloads and REST API behavior, using Postman and Swagger for validation and troubleshooting.",
      redarborAuth: "Analyze OAuth 2.0 authentication flows and webhooks; document scenarios and evidence and track requests with Product and Development through Salesforce and Azure DevOps.",
      redarborAutomation: "Developed an internal workflow with Microsoft Bookings, Power Automate and SharePoint to centralize and track scheduling.",
      asistoRole: "Python/Odoo Development, Systems Analysis and Application Support",
      asistoStart: "July 2024",
      asistoEnd: "February 2026",
      asistoDevelopment: "For approximately three months, worked on Odoo 10 improvements with Python/Odoo ORM, including filter adjustments, report creation and fixes in native and custom modules; used Git and pull requests for technical review.",
      asistoSupport: "Provided technical-functional support and ERP maintenance for more than 150 users, handling requests related to fiscal processes, billing, inventory and operations.",
      asistoTrouble: "Investigated incidents, inconsistencies and performance issues using log analysis and SQL/PostgreSQL queries, reproducing scenarios and following up on fixes.",
      asistoRequirements: "Gathered requirements directly from clients, understood user needs and documented business rules to guide solutions.",
      asistoKanban: "Organized work in Kanban, creating and detailing tasks, supporting distribution to developers and tracking deliveries.",
      asistoTesting: "Supported functional testing, fix validation and acceptance of improvements.",
      asistoAutomation: "Contributed to a lead triage and qualification initiative using n8n, GPT models and Google Sheets, including requirements gathering and technical follow-up.",
      stack: "Technologies",
      skills: "Technical skills",
      skillsWork: "Professional experience with Python, SQL, Odoo, PostgreSQL, REST APIs, Postman, Swagger, OAuth 2.0, webhooks and Power Automate.",
      skillsProjects: "Personal projects include hands-on work with Java, Spring Boot, FastAPI, NestJS, Apache Kafka and AWS SQS.",
      programming: "Languages",
      apiPlural: "REST APIs",
      database: "Database",
      messaging: "Messaging and asynchronous processing",
      infrastructure: "Infrastructure and tools",
      automation: "Integrations and automation",
      testing: "Testing",
      education: "Education",
      degree: "Academic background",
      course: "Systems Analysis and Development",
      degreeStart: "August 2025",
      degreeEnd: "June 2027",
      expected: "(expected)",
      inProgress: "Undergraduate degree in progress",
      letsTalk: "Let’s talk",
      contactLinkedIn: "Send a message on LinkedIn",
      contactGitHub: "View GitHub profile",
      downloadCV: "Download CV (PDF)",
      contactEmail: "Send an email",
      back: "Back to top"
    }
  };

  function readPreference(key) {
    try { return localStorage.getItem("af-portfolio-" + key); }
    catch { return null; }
  }

  function savePreference(key, value) {
    try { localStorage.setItem("af-portfolio-" + key, value); }
    catch { /* The controls still work for this page visit. */ }
  }

  let language = readPreference("language") === "en" ? "en" : "pt-BR";
  let theme = readPreference("theme");
  if (!["dark", "light"].includes(theme)) theme = null;

  function applyTheme() {
    const activeTheme = theme ?? (systemDark.matches ? "dark" : "light");
    root.dataset.theme = activeTheme;
    const action = activeTheme === "dark" ? "lightTheme" : "darkTheme";
    themeButton.setAttribute("aria-label", messages[language][action]);
    themeButton.title = messages[language][action];
    themeButton.querySelector("use").setAttribute("href", activeTheme === "dark" ? "#sun" : "#moon");
  }

  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", messages[language][open ? "closeMenu" : "openMenu"]);
  }

  function applyLanguage() {
    const copy = messages[language];
    root.lang = language;
    document.title = language === "en" ? (document.body.dataset.titleEn ?? copy.title) : copy.title;
    description.content = language === "en" ? (description.dataset.contentEn ?? copy.description) : copy.description;
    for (const entry of projectCopy) entry.node.textContent = language === "en" ? entry.en : entry.pt;
    for (const node of textNodes) node.textContent = copy[node.dataset.i18n];
    nav.setAttribute("aria-label", copy.nav);
    languageButton.querySelector("span").textContent = language === "en" ? "EN" : "PT";
    languageButton.setAttribute("aria-label", language === "en" ? "EN — Mudar para português" : "PT — Switch to English");
    languageButton.lang = language === "en" ? "pt-BR" : "en";
    languageButton.title = languageButton.getAttribute("aria-label");
    setMenu(false);
    applyTheme();
  }

  languageButton.addEventListener("click", () => {
    language = language === "en" ? "pt-BR" : "en";
    savePreference("language", language);
    applyLanguage();
  });
  themeButton.addEventListener("click", () => {
    theme = root.dataset.theme === "dark" ? "light" : "dark";
    savePreference("theme", theme);
    applyTheme();
  });
  menuButton.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    setMenu(open);
    if (open) nav.querySelector("a").focus();
  });
  nav.addEventListener("click", event => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menuButton.focus();
    }
  });
  function alignNavigation() {
    if (desktop.matches) controls.before(nav);
    else controls.after(nav);
    setMenu(false);
  }

  window.addEventListener("pageshow", event => {
    if (!event.persisted) return;
    const savedLanguage = readPreference("language");
    const savedTheme = readPreference("theme");
    if (["en", "pt-BR"].includes(savedLanguage)) language = savedLanguage;
    if (["dark", "light"].includes(savedTheme)) theme = savedTheme;
    applyLanguage();
  });
  desktop.addEventListener("change", alignNavigation);
  systemDark.addEventListener("change", applyTheme);
  alignNavigation();
  applyLanguage();
  root.classList.add("enhanced");
  controls.hidden = false;
})();

function $(selector, root = document) {
  return root.querySelector(selector);
}

function encode(value) {
  return encodeURIComponent(value ?? "");
}

function initYear() {
  const el = document.querySelector("[data-year]");
  if (!el) return;
  el.textContent = String(new Date().getFullYear());
}

function initHeaderElevation() {
  const header = document.querySelector("[data-elevate-on-scroll]");
  if (!header) return;

  const apply = () => {
    header.classList.toggle("is-elevated", window.scrollY > 8);
  };

  apply();
  window.addEventListener("scroll", apply, { passive: true });
}

function initMobileNav() {
  const toggle = $("[data-nav-toggle]");
  const menu = $("[data-nav-menu]");
  if (!toggle || !menu) return;

  const close = () => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  const open = () => {
    menu.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
  };

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.contains("is-open");
    if (isOpen) close();
    else open();
  });

  document.addEventListener("click", (e) => {
    if (!menu.classList.contains("is-open")) return;
    const target = e.target;
    if (!(target instanceof Node)) return;
    if (menu.contains(target) || toggle.contains(target)) return;
    close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    close();
  });

  menu.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.closest("a")) close();
  });
}

function initLeadForm() {
  const form = document.querySelector("[data-lead-form]");
  if (!(form instanceof HTMLFormElement)) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const contact = String(fd.get("contact") ?? "").trim();
    const goal = String(fd.get("goal") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    if (!name || !contact) {
      const first = form.querySelector("input[required]");
      if (first instanceof HTMLElement) first.focus();
      return;
    }

    const subject = `Заявка на менторство по фронтенду — ${name}`;
    const bodyLines = [
      "Здравствуйте!",
      "",
      "Хочу записаться на менторство по фронтенду.",
      "",
      `Имя: ${name}`,
      `Контакт: ${contact}`,
      `Цель: ${goal || "—"}`,
      `Комментарий: ${message || "—"}`,
      "",
      "Спасибо!",
    ];
    const body = bodyLines.join("\n");

    const to = "ban4ello-1160@yandex.ru";
    const url = `mailto:${encode(to)}?subject=${encode(subject)}&body=${encode(body)}`;
    window.location.href = url;
  });
}

initYear();
initHeaderElevation();
initMobileNav();
initLeadForm();


document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const recipient = "leviathanroboticsbr@gmail.com";
    const name = document.getElementById("name").value.trim();
    const sender = document.getElementById("email").value.trim();
    const message = document.getElementById("msg").value.trim();

    const subject = "Contato pelo site - Leviathan Robotics";
    const body = `Nome: ${name}\nE-mail: ${sender}\n\nMensagem:\n${message}`;
    const gmailUrl = "https://mail.google.com/mail/?view=cm&fs=1"
      + "&to=" + encodeURIComponent(recipient)
      + "&su=" + encodeURIComponent(subject)
      + "&body=" + encodeURIComponent(body);

    window.open(gmailUrl, "_blank", "noopener");
  });

// Efeitos de entrada ao rolar a página.
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("nav");
  const navLinks = [...document.querySelectorAll(".nav-links a")];
  const sections = [...document.querySelectorAll("header.hero, main section, body > section")];
  const revealTargets = document.querySelectorAll(
    ".section-head, .sobre-text, .stats, .stat, .mv-card, .crew-card, .featured-proj, .proj-row, .t-item, .sponsor-tiers, .contact-info, #contactForm"
  );

  revealTargets.forEach((element) => element.classList.add("reveal"));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealTargets.forEach((element) => revealObserver.observe(element));

  // Compacta a navegação depois que o usuário começa a rolar.
  const updateNav = () => nav.classList.toggle("scrolled", window.scrollY > 30);
  updateNav();
  window.addEventListener("scroll", updateNav, { passive: true });

  // Marca o item do menu correspondente à seção visível.
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => {
    if (section.id) sectionObserver.observe(section);
  });

  // Menu responsivo para celulares.
  const links = document.querySelector(".nav-links");
  const toggle = document.createElement("button");
  toggle.className = "nav-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Abrir menu");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "☰";
  nav.insertBefore(toggle, links);
  toggle.addEventListener("click", () => {
    const opened = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(opened));
    toggle.setAttribute("aria-label", opened ? "Fechar menu" : "Abrir menu");
    toggle.textContent = opened ? "✕" : "☰";
  });
  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    });
  });
});


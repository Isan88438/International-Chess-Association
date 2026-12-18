(() => {
  const pages = ["home", "rankings", "players", "tournaments", "rules", "about"];
  const nav = document.getElementById("mainNav");
  const toggle = document.getElementById("menuToggle");

  function showPage(name) {
    if (!pages.includes(name)) name = "home";
    document.querySelectorAll(".page").forEach(page => page.classList.toggle("active", page.id === "page-" + name));
    document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.page === name));
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (history.replaceState) history.replaceState(null, "", "#" + name);
  }

  document.querySelectorAll("[data-page], [data-goto]").forEach(control => {
    control.addEventListener("click", event => {
      event.preventDefault();
      showPage(control.dataset.page || control.dataset.goto);
    });
  });

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  window.addEventListener("hashchange", () => showPage(location.hash.slice(1)));
  const initial = location.hash.slice(1);
  showPage(pages.includes(initial) ? initial : "home");
})();
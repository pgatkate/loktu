document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".content-section");

  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();

      // remove active class
      links.forEach(l => l.classList.remove("active"));
      link.classList.add("active");

      // hide all sections
      sections.forEach(s => s.classList.remove("visible"));

      // show selected one
      const target = document.querySelector(link.getAttribute("href"));
      if (target) target.classList.add("visible");
    });
  });
});

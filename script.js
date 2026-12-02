const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("main-nav");

if (menuBtn && nav) {
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  menuBtn.addEventListener("click", () => {
    setMenu(!nav.classList.contains("open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest("header")) setMenu(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menuBtn.focus();
    }
  });

  window.matchMedia("(min-width: 800px)").addEventListener("change", (e) => {
    if (e.matches) setMenu(false);
  });
}

const form = document.querySelector("form");
if (form) {
  form.onsubmit = async (e) => {
    e.preventDefault();
    const msg = document.getElementById("msg");
    const v = (id) => document.getElementById(id).value.trim();
    const ok =
      v("name") &&
      v("email").includes("@") &&
      v("phone").length >= 8 &&
      v("project");

    if (!ok) {
      msg.textContent = "Please fill all fields correctly.";
      return;
    }

    const res = await fetch("https://formspree.io/f/xaeogkdq", {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });

    if (res.ok) {
      msg.textContent = "Thanks! We will reply soon.";
      form.reset();
    } else {
      msg.textContent = "Something went wrong. Please try again.";
    }
  };
}

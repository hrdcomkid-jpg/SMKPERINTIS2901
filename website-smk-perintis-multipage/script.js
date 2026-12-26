document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
    menu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-menu a").forEach(link => {
    if (link.getAttribute("href") === current) link.classList.add("active");
  });
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
});


/* DROPDOWN MENU */
document.querySelectorAll(".dropdown-toggle").forEach(button => {

    button.addEventListener("click", function () {

        const parent = this.closest(".has-dropdown");
        const isOpen = parent.classList.toggle("open");

        this.setAttribute("aria-expanded", isOpen);

    });

});

/* MENU DROPDOWN HP */

const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navMenu.classList.toggle("active");

        this.setAttribute("aria-expanded", isOpen);

    });

}


/* MODERN ROYAL LOADING SCREEN */

(function () {

    const loader = document.getElementById("welcomeLoader");

    if (!loader) return;

    let closed = false;

    function closeWelcomeLoader() {

        if (closed) return;

        closed = true;

        loader.classList.add("loader-finished");

        setTimeout(function () {

            if (loader.parentNode) {
                loader.remove();
            }

        }, 400);
    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            function () {
                setTimeout(closeWelcomeLoader, 400);
            },
            { once: true }
        );

    } else {

        setTimeout(closeWelcomeLoader, 400);

    }

    // Pengaman maksimal 1,5 detik
    setTimeout(closeWelcomeLoader, 1500);

})();


const footerYear = document.getElementById("footer-year");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}

const m = document.getElementById("navMenu");
console.log(m?.className, getComputedStyle(m).display, getComputedStyle(m).visibility, getComputedStyle(m).opacity);

const btn = document.querySelector('#navMenu .dropdown-toggle');
const parent = btn?.closest('.has-dropdown');
const sub = parent?.querySelector('ul');
console.log({
  dataOpen: parent?.getAttribute('data-open'),
  subTag: sub?.tagName,
  subClass: sub?.className,
  computedDisplay: sub && getComputedStyle(sub).display
});



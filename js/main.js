document.addEventListener("DOMContentLoaded", () => {
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const butterflyLayer = document.createElement("div");
    butterflyLayer.className = "butterfly-layer";
    butterflyLayer.setAttribute("aria-hidden", "true");

    const flightRoutes = ["butterfly", "butterfly butterfly--drift", "butterfly butterfly--reverse"];
    for (let index = 0; index < 14; index += 1) {
      const flight = document.createElement("span");
      flight.className = flightRoutes[index % flightRoutes.length];
      flight.style.top = `${3 + index * 6.8}%`;
      flight.style.width = `${38 + (index % 4) * 7}px`;
      flight.style.animationDuration = `${24 + (index % 5) * 4}s`;
      flight.style.animationDelay = `${-index * 1.7}s`;

      const wings = document.createElement("img");
      wings.className = "butterfly-wings";
      wings.src = index % 2 === 0 ? "assets/golden-butterfly.png" : "assets/pink-butterfly.png";
      wings.alt = "";
      wings.draggable = false;
      wings.style.animationDuration = `${0.24 + (index % 4) * 0.06}s`;
      wings.style.animationDelay = `${-index * 0.07}s`;
      flight.append(wings);
      butterflyLayer.append(flight);
    }

    const starPositions = [
      [8, 14], [18, 79], [30, 60], [42, 92],
      [56, 22], [70, 73], [84, 42], [93, 84],
      [24, 36], [64, 8], [48, 52], [6, 88]
    ];
    starPositions.forEach(([top, left], index) => {
      const star = document.createElement("span");
      star.className = "twinkle-star";
      star.style.top = `${top}%`;
      star.style.left = `${left}%`;
      star.style.width = `${22 + (index % 3) * 12}px`;
      star.style.animationDuration = `${2.2 + (index % 4) * 0.45}s`;
      star.style.animationDelay = `${-index * 0.28}s`;

      const image = document.createElement("img");
      image.src = "assets/golden-sparkle.png";
      image.alt = "";
      star.append(image);
      butterflyLayer.append(star);
    });

    document.body.prepend(butterflyLayer);
  }

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    });
  }
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const profileCard = document.querySelector(".profile-card");
  if (profileCard) {
    const skillButtons = profileCard.querySelectorAll(".card-tags button");
    const roleTitle = profileCard.querySelector(".role-title");
    const roleSpecialty = profileCard.querySelector(".role-specialty");
    const defaultTitle = roleTitle.textContent;
    const defaultSpecialty = roleSpecialty.textContent;

    skillButtons.forEach(button => {
      button.addEventListener("click", () => {
        const selected = button.getAttribute("aria-pressed") === "true";
        skillButtons.forEach(skill => skill.setAttribute("aria-pressed", "false"));
        if (selected) {
          roleTitle.textContent = defaultTitle;
          roleSpecialty.textContent = defaultSpecialty;
          return;
        }
        button.setAttribute("aria-pressed", "true");
        roleTitle.textContent = button.dataset.title;
        roleSpecialty.textContent = button.dataset.specialty;
      });
    });

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      profileCard.addEventListener("pointermove", event => {
        const bounds = profileCard.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        profileCard.style.setProperty("--tilt-x", `${(0.5 - y) * 5}deg`);
        profileCard.style.setProperty("--tilt-y", `${(x - 0.5) * 5}deg`);
        profileCard.style.setProperty("--pointer-x", `${x * 100}%`);
        profileCard.style.setProperty("--pointer-y", `${y * 100}%`);
      });
      profileCard.addEventListener("pointerleave", () => {
        profileCard.style.removeProperty("--tilt-x");
        profileCard.style.removeProperty("--tilt-y");
        profileCard.style.removeProperty("--pointer-x");
        profileCard.style.removeProperty("--pointer-y");
      });
    }
  }

  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const data = new FormData(form);
      const emailAddress = "phorsim007@gmail.com";
      const params = new URLSearchParams({
        view: "cm",
        fs: "1",
        to: emailAddress,
        su: `Portfolio message from ${data.get("name")}`,
        body: `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
      });
      window.location.href = `https://mail.google.com/mail/?${params.toString()}`;
    });
  }
});
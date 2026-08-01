(() => {
  "use strict";

  const clock = document.getElementById("clock");
  const form = document.querySelector(".contact-form");
  const note = document.getElementById("form-note");

  const pad = (n) => String(n).padStart(2, "0");

  const renderClock = () => {
    if (!clock) return;
    const d = new Date();
    clock.textContent = `UTC ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;
  };

  renderClock();
  setInterval(renderClock, 1000);

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const email = String(data.get("email") || "").trim();
      const name = String(data.get("name") || "").trim();

      if (!note) return;

      const valid = email.length > 0 && email.includes("@") && name.length > 0;
      note.textContent = valid
        ? "INQUIRY RECEIVED — WE WILL RESPOND WITHIN 48H"
        : "ERROR — NAME AND A VALID EMAIL ARE REQUIRED";
      note.classList.toggle("error", !valid);

      if (valid) form.reset();
    });
  }
})();

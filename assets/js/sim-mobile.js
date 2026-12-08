/* ==========================================================================
   GEOPULSE LIVE — Mobile HUD Toggle Helper
   ========================================================================== */
(function () {
  if (window.innerWidth > 768) return;

  function initMobileToggle() {
    if (document.querySelector(".mobile-hud-toggle")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mobile-hud-toggle";
    btn.setAttribute("aria-label", "Toggle simulation controls");

    function updateLabel() {
      const collapsed = document.body.classList.contains("mobile-hud-collapsed");
      btn.textContent = collapsed ? "Show Controls" : "Hide Controls";
    }

    btn.addEventListener("click", function () {
      document.body.classList.toggle("mobile-hud-collapsed");
      updateLabel();
    });

    updateLabel();
    document.body.appendChild(btn);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMobileToggle);
  } else {
    initMobileToggle();
  }
})();

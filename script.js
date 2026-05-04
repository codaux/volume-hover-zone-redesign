const afterPlayer = document.querySelector(".video-player--after");
const beforeVolume = document.querySelector("[data-before-volume]");
const volumeZone = document.querySelector("[data-volume-zone]");
const debugToggle = document.querySelector(".debug-toggle");
const volumeSliders = document.querySelectorAll(".volume-slider");

let hideTimer;

function syncSliderFill(slider) {
  const min = Number(slider.min || 0);
  const max = Number(slider.max || 100);
  const value = Number(slider.value);
  const percentage = ((value - min) / (max - min)) * 100;

  slider.style.setProperty("--volume-fill", `${percentage}%`);
}

function setBeforeVolumeOpen(isOpen) {
  beforeVolume.classList.toggle("is-active", isOpen);
  beforeVolume
    .querySelector(".volume-slider-wrap")
    .setAttribute("aria-hidden", String(!isOpen));
}

function setAfterVolumeOpen(isOpen) {
  volumeZone.classList.toggle("is-active", isOpen);
  volumeZone
    .querySelector(".volume-slider-wrap")
    .setAttribute("aria-hidden", String(!isOpen));
}

function showAfterVolume() {
  window.clearTimeout(hideTimer);
  setAfterVolumeOpen(true);
}

function hideAfterVolume() {
  window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(() => {
    setAfterVolumeOpen(false);
  }, 200);
}

beforeVolume.addEventListener("mouseenter", () => setBeforeVolumeOpen(true));
beforeVolume.addEventListener("mouseleave", () => setBeforeVolumeOpen(false));
beforeVolume.addEventListener("focusin", () => setBeforeVolumeOpen(true));
beforeVolume.addEventListener("focusout", (event) => {
  if (!beforeVolume.contains(event.relatedTarget)) {
    setBeforeVolumeOpen(false);
  }
});

volumeZone.addEventListener("mouseenter", showAfterVolume);
volumeZone.addEventListener("mouseleave", hideAfterVolume);
volumeZone.addEventListener("focusin", showAfterVolume);
volumeZone.addEventListener("focusout", (event) => {
  if (!volumeZone.contains(event.relatedTarget)) {
    hideAfterVolume();
  }
});

debugToggle.addEventListener("click", () => {
  const isVisible = afterPlayer.classList.toggle("show-debug-zone");
  debugToggle.setAttribute("aria-pressed", String(isVisible));
  debugToggle.textContent = isVisible ? "Hide hover zone" : "Show hover zone";
});

volumeSliders.forEach((slider) => {
  syncSliderFill(slider);
  slider.addEventListener("input", () => syncSliderFill(slider));
});

const loadingScreen = document.querySelector("#loading-screen");
const welcomeModal = document.querySelector("#welcome-modal");
const modalClose = document.querySelector("#modal-close");
const modalContinue = document.querySelector("#modal-continue");

window.addEventListener("load", () => {
  window.setTimeout(() => {
    loadingScreen.classList.add("is-hidden");

    window.setTimeout(() => {
      welcomeModal.hidden = false;
      modalContinue.focus();
    }, 450);
  }, 1200);
});

function closeWelcomePopup() {
  welcomeModal.hidden = true;
}

modalClose.addEventListener("click", closeWelcomePopup);
modalContinue.addEventListener("click", closeWelcomePopup);

welcomeModal.addEventListener("click", (event) => {
  if (event.target === welcomeModal) {
    closeWelcomePopup();
  }
});

const factModal = document.querySelector("#fact-modal");
const factButton = document.querySelector("#fact-button");
const factClose = document.querySelector("#fact-close");

function closeFactModal() {
  factModal.hidden = true;
}

factButton.addEventListener("click", () => {
  factModal.hidden = false;
  factClose.focus();
});

factClose.addEventListener("click", closeFactModal);

factModal.addEventListener("click", (event) => {
  if (event.target === factModal) {
    closeFactModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!welcomeModal.hidden) closeWelcomePopup();
    if (!factModal.hidden) closeFactModal();
  }
});

const tips = [
  "Bring a reusable bag, tumbler, and food container.",
  "Turn off lights and unplug appliances you are not using.",
  "Plant greens wherever you can to absorb carbon dioxide.",
  "Compost food scraps instead of throwing them away.",
  "Choose walking, biking, or public transportation when possible."
];

const tipButton = document.querySelector("#tip-button");
const tipText = document.querySelector("#tip-text");

tipButton.addEventListener("click", () => {
  const randomTip = tips[Math.floor(Math.random() * tips.length)];
  tipText.textContent = randomTip;
});

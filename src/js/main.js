// Entry point: index.html loads this file as a module, and it starts every feature below.
import { initTheme, initNavigation, initTyping, initReveal, initClipboard, initSpotlight, initCertificates } from "./ui.js";
import { initFlows } from "./flows.js";
import { initContactForm } from "./contact.js";
import { yearsOfExperience } from "./profile.js";

// Fills every [data-years] element; runs before initReveal so counters animate to the live value.
function initExperience() {
  const years = yearsOfExperience();
  document.querySelectorAll("[data-years]").forEach((node) => {
    node.textContent = years;
    if (node.dataset.count) node.dataset.count = years;
    // The counter animation uses data-decimals; whole years like "5" need 0 so it doesn't end on "5.0".
    if (node.dataset.decimals) node.dataset.decimals = years.includes(".") ? "1" : "0";
  });
}

const features = [
  initExperience,
  initTheme,
  initNavigation,
  initTyping,
  initFlows,
  initReveal,
  initContactForm,
  initClipboard,
  initCertificates,
  initSpotlight,
];

// Each feature is isolated so one failure can't take down the rest of the page.
for (const init of features) {
  try {
    init();
  } catch (error) {
    console.error(`[portfolio] ${init.name} failed`, error);
  }
}

// REKHA ENTERPRISES — navigation, scroll effects and WhatsApp enquiry
// IMPORTANT: Replace the number below with your WhatsApp number.
// Use country code + number, digits only. Example for India: 919876543210
const WHATSAPP_NUMBER = "918939772339";

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

function hasValidWhatsAppNumber() {
  return /^\d{10,15}$/.test(WHATSAPP_NUMBER) && !WHATSAPP_NUMBER.includes("X");
}

function openWhatsApp(message) {
  if (!hasValidWhatsAppNumber()) {
    alert("Website setup required: Open script.js and replace 91XXXXXXXXXX with your WhatsApp number, including country code.");
    return;
  }
  const url = `https://wa.me/${+918939772339}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.getElementById("whatsappFloat").addEventListener("click", (event) => {
  event.preventDefault();
  openWhatsApp("Hello Rekha Enterprises, I would like to know more about your services.");
});

document.getElementById("phoneLink").addEventListener("click", (event) => {
  event.preventDefault();
  openWhatsApp("Hello Rekha Enterprises, I would like to speak with your team.");
});

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  const enquiry = [
    "Hello Rekha Enterprises, I have a project enquiry.",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Service: ${service}`,
    `Project details: ${message || "Not provided"}`
  ].join("\n");

  openWhatsApp(enquiry);
});

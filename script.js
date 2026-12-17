/*
 CONFIGURACIÓN DE DEMOSTRACIÓN
 Reemplaza el número por el WhatsApp real de la clínica, en formato internacional,
 solo dígitos y sin +, espacios ni guiones. Ejemplo Perú: 51987654321.
*/
const CLINIC_WHATSAPP = "51999999999"; // NÚMERO FICTICIO: CAMBIAR ANTES DE USAR

const menuButton = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});
document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));

document.getElementById("year").textContent = new Date().getFullYear();
const dateField = document.getElementById("preferredDate");
const now = new Date();
const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0,10);
dateField.min = today;

document.querySelectorAll("[data-service]").forEach(link => link.addEventListener("click", () => {
  document.getElementById("specialty").value = link.dataset.service;
}));

function openWhatsApp(message) {
  const number = CLINIC_WHATSAPP.replace(/\D/g, "");
  if (!number || number === "51999999999") {
    document.getElementById("formFeedback").textContent =
      "DEMO: reemplaza CLINIC_WHATSAPP en script.js por el número real para activar el envío.";
    return;
  }
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}
document.getElementById("whatsappLink").addEventListener("click", event => {
  event.preventDefault();
  openWhatsApp("Hola, quisiera información sobre los servicios y citas de la clínica.");
});

document.getElementById("appointmentForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const d = new FormData(form);
  const message = [
    "Hola, quisiera solicitar una cita.",
    `Nombre: ${d.get("fullName")}`,
    `Teléfono: ${d.get("phone")}`,
    `Fecha preferida: ${d.get("preferredDate") || "Por coordinar"}`,
    `Servicio: ${d.get("specialty")}`,
    `Comentario: ${d.get("notes") || "Ninguno"}`,
    "",
    "Entiendo que la cita queda pendiente de confirmación."
  ].join("\n");
  openWhatsApp(message);
});

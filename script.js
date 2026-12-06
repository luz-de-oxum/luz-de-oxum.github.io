/* =========================================================
   CONFIGURACIÓN: cambiá estos datos para cada cliente
   ========================================================= */
const CONFIG = {
  nombre: "Luz de Oxum",
  whatsapp: "59899231192"   // con 598 adelante, sin el 0 ni espacios
};

/* ========================================================= */

function linkWhatsapp(mensaje) {
  return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(mensaje);
}

// Todos los botones con la clase "js-whatsapp" abren WhatsApp.
// Si el botón tiene data-servicio, el mensaje ya dice qué consulta quiere.
document.querySelectorAll(".js-whatsapp").forEach(boton => {
  const servicio = boton.dataset.servicio;
  const mensaje = servicio
    ? `¡Hola! Quiero agendar una consulta de: ${servicio}`
    : `¡Hola! Quiero agendar una consulta en ${CONFIG.nombre}.`;
  boton.href = linkWhatsapp(mensaje);
  boton.target = "_blank";
  boton.rel = "noopener";
});

document.querySelectorAll(".js-nombre").forEach(el => el.textContent = CONFIG.nombre);
document.getElementById("anio").textContent = new Date().getFullYear();

// Cierra el menú del celular al tocar un link
document.querySelectorAll(".menu a").forEach(a =>
  a.addEventListener("click", () => document.body.classList.remove("menu-abierto"))
);

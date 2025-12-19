// ===============================
// MENÚ ACTIVO AUTOMÁTICO
// ===============================
const links = document.querySelectorAll("nav ul li a");
const currentPage = window.location.pathname.split("/").pop();

links.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  } else {
    link.classList.remove("active");
  }
});

// ===============================
// SCROLL SUAVE PARA ENLACES
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      ?.scrollIntoView({ behavior: "smooth" });
  });
});

// ===============================
// BOTONES PRINCIPALES
// ===============================
const cotizacionBtns = document.querySelectorAll(".btn-primary");
cotizacionBtns.forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();
    alert("📦 Pronto podrás solicitar tu cotización online.");
  });
});

const secondaryBtns = document.querySelectorAll(".btn-secondary");
secondaryBtns.forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();
    alert("ℹ️ Más información disponible próximamente.");
  });
});

// ===============================
// BOTONES DE AUTENTICACIÓN
// ===============================
const loginBtn = document.querySelector(".btn-outline");
const registerBtn = document.querySelector(".btn-solid");

loginBtn?.addEventListener("click", e => {
  e.preventDefault();
  alert("🔐 Función de inicio de sesión en desarrollo.");
});

registerBtn?.addEventListener("click", e => {
  e.preventDefault();
  alert("📝 Registro de usuarios próximamente.");
});

// ===============================
// SEGUIMIENTO (SIMULACIÓN)
// ===============================
const estado = document.querySelector(".info p:nth-child(2)");

if (estado) {
  const estados = ["En tránsito", "En almacén", "En reparto", "Entregado"];
  let index = 0;

  setInterval(() => {
    index = (index + 1) % estados.length;
    estado.innerHTML = `<strong>Estado:</strong> ${estados[index]}`;
  }, 4000);
}

// ===============================
// MENÚ CARRUSEL ANIMADO
// ===============================
const menuTrack = document.querySelector(".menu-track");
const btnLeft = document.querySelector(".menu-btn.left");
const btnRight = document.querySelector(".menu-btn.right");

// Scroll animado
btnLeft?.addEventListener("click", () => {
  menuTrack.scrollBy({ left: -180, behavior: "smooth" });
});

btnRight?.addEventListener("click", () => {
  menuTrack.scrollBy({ left: 180, behavior: "smooth" });
});

// Efecto al hacer scroll manual
menuTrack?.addEventListener("scroll", () => {
  menuTrack.style.transform = "scale(0.98)";
  clearTimeout(menuTrack._scrollTimer);

  menuTrack._scrollTimer = setTimeout(() => {
    menuTrack.style.transform = "scale(1)";
  }, 150);
});




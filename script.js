// ===== Ano automático no rodapé =====
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("ano").textContent = new Date().getFullYear();
});

// ===== Alternar Tema =====
const paletas = ["tanjiro", "zenitsu", "nezuko", "giyu", "rengoku"];
let index = 0;
function trocarTema() {
  document.body.classList.remove(...paletas);
  document.body.classList.add(paletas[index]);
  index = (index + 1) % paletas.length;
}

// ===== Acordeão Cursos =====
document.addEventListener('DOMContentLoaded', () => {
  const toggles = document.querySelectorAll('.edu-toggle');
  toggles.forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      toggles.forEach(b => {
        b.setAttribute('aria-expanded', 'false');
        b.nextElementSibling.hidden = true;
      });
      if (!expanded) {
        btn.setAttribute('aria-expanded', 'true');
        btn.nextElementSibling.hidden = false;
      }
    });
  });
});

// ===== Formulário de Contato (simples) =====
function enviarMensagem(e){
  e.preventDefault();
  alert("Mensagem enviada! Obrigado 😊");
  e.target.reset();
}

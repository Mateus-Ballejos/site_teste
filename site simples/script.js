// Mostrar / ocultar texto
const texto = document.getElementById("texto");
document.getElementById("mostrar").onclick = () => {
  texto.style.display = texto.style.display === "none" ? "block" : "none";
};

// Alternar tema claro/escuro
document.getElementById("tema").onclick = () => {
  document.body.classList.toggle("dark");
};

// Contador
const btn = document.getElementById("contar");
let n = 0;
btn.onclick = () => {
  n++;
  btn.textContent = n;
};

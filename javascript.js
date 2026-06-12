const botao = document.getElementById("btnInfo");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", () => {
  mensagem.textContent =
    "A sustentabilidade garante produção hoje sem comprometer o amanhã.";
});
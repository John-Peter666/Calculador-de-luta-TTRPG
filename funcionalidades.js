const botao = document.querySelector("#botao-regras");
const botao2 = document.querySelector("#botao-calculadora");
const conteudo = document.getElementById("ConteudoRegras");
const conteudo2 = document.getElementById("conteudo-calculadora");

botao.addEventListener("click", () => {
    conteudo.classList.toggle("oculto");
    conteudo2.classList.add("oculto");
});

botao2.addEventListener("click", () => {
    conteudo2.classList.toggle("oculto");
    conteudo.classList.add("oculto");
});

// FUNÇÃO VERIFICAR (Para escrever na DIV e no Console)
function verificar(nomeDoTeste, condicao) {
 var p = document.createElement("p");

 if (condicao) {
 p.innerHTML = "✅ " + nomeDoTeste;
 p.style.color = "green";
 console.log("✅ PASSOU: " + nomeDoTeste);
 } else {
 p.innerHTML = "❌ " + nomeDoTeste;
 p.style.color = "red";
 console.error("❌ FALHOU: " + nomeDoTeste);
 }

 document.getElementById("relatorio-testes").appendChild(p);
}
/* Instruções: Desenvolva a lógica de verificação dentro da função
abaixo.
O script deve ser vinculado ao HTML via <script
src="testes.js"></script>
*/
window.onload = function() {
console.log("--- INICIANDO PROTOCOLO DE TESTES ---");
// Exemplo de Teste de SEO
let tituloValido = document.title !== "" && document.title !==
"Document";
verificar("Título da aba está configurado", tituloValido);
// Desenvolva os demais testes abaixo:
// 1. Teste de H1...
let h1valido = document.h1 !== "" && document.h1 !== "Document";
verificar("Existe um H1", h1valido);
// 2. Teste de Imagens (Dica: use um loop for ou forEach)...

const Imagens = document.querySelectorAll ('img')

for(let i = 0; i < Imagens.length; i++){
    verificar('Imagem existe', Imagens[i] !== null)
    verificar('Imagem possui alt', Imagens[i].alt !== "")
}
// 3. Teste de Performance...
verificar("Verificação do tempo de carregamento:", performance.now()/1000 <=2)


};

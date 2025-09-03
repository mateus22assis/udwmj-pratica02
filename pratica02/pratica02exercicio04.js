// Pede o nome do usuário usando um pop-up
let userName = prompt("Por favor, digite seu nome:");

// Seleciona o elemento h1 com o ID 'greeting'
let greetingElement = document.getElementById("greeting");

// Verifica se o usuário digitou algo
if (userName) {
    // Se digitou, exibe a saudação usando o nome fornecido
    greetingElement.textContent = `Olá, ${userName}! Seja bem-vindo(a) à nossa página.`;
} else {
    // Se o usuário não digitou ou cancelou, exibe uma saudação genérica
    greetingElement.textContent = "Olá! Seja bem-vindo(a) à nossa página.";
}
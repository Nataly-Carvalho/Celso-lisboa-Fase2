const body = document.getElementById('body-page');
const btnTheme = document.getElementById('btn-theme');
const btnText = document.getElementById('btn-change-text');
const titulo = document.getElementById('titulo-nome');
const descricao = document.getElementById('descricao');


btnTheme.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
});

btnText.addEventListener('click', () => {
    
    if (titulo.innerText === "Nome do Usuário") {
        titulo.innerText = "Interação Concluída!";
        descricao.innerText = "Você aprendeu a manipular o DOM com sucesso.";
        btnText.style.backgroundColor = "#28a745"; 
        titulo.innerText = "Nome do Usuário";
        descricao.innerText = "Este é um exemplo de manipulação do DOM com JavaScript.";
        btnText.style.backgroundColor = "#007bff";
    }
});
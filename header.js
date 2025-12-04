// header.js

// Lógica de Ocultar/Exibir Cabeçalho na Rolagem (Sua lógica existente)
let lastScroll = 0;
const header = document.querySelector("header");
const tolerance = 10;

window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        header.classList.remove("hide");
        lastScroll = 0;
        return;
    }

    if (currentScroll > lastScroll + tolerance) {
        // Rolando para baixo
        header.classList.add("hide");
    } else if (currentScroll < lastScroll - tolerance) {
        // Rolando para cima
        header.classList.remove("hide");
    }

    lastScroll = currentScroll;
});

// -----------------------------------------------------------------
// Lógica de Autenticação (Exibir Nome e Logout)

// 1. Função que checa o status de login e atualiza o header
function updateHeader() {
    const storedName = localStorage.getItem('userName');
    const authContainer = document.getElementById('auth-container'); 

    if (!authContainer) {
        // Se o elemento não for encontrado (embora o HTML deva ter o ID agora), a função para.
        return;
    }

    if (storedName) {
        // Usuário logado: substitui o link "Login"
        const firstName = storedName.split(' ')[0];
        
        // Note que o evento onclick chama a função handleLogout()
        authContainer.innerHTML = `
            <span class="logged-in-user">Olá, ${firstName}!</span>
            <button onclick="handleLogout()" class="btn-logout">Sair</button>
        `;

    } else {
        // Usuário deslogado: garante que o link "Login" esteja no container
        authContainer.innerHTML = `
            <a href="./login.html">Login</a>
        `;
    }
}

// 2. Função de Logout (limpa a sessão e redireciona)
// É crucial que esta função seja global para ser chamada pelo 'onclick' no HTML.
window.handleLogout = function() {
    localStorage.removeItem('userName'); 
    localStorage.removeItem('userId');   
    
    alert("Sessão encerrada com sucesso.");
    
    // Redireciona para a página principal
    window.location.href = 'index.html'; 
}

// 3. Garante que a função de atualização do header seja chamada ao carregar a página
document.addEventListener('DOMContentLoaded', updateHeader);

// Chamada imediata (útil se o script não for 'defer' ou se estiver no final do body)
updateHeader();
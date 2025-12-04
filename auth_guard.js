document.addEventListener('DOMContentLoaded', function() {
    const userId = localStorage.getItem('userId');
    const userName = localStorage.getItem('userName');

    // 1. Checa se o userId ou userName existem no localStorage
    if (!userId || !userName) {
        // 2. Se não estiver logado, exibe um alerta e redireciona para o login
        alert('Acesso negado! Você precisa estar logado para jogar.');
        
        // Redireciona para a página de login
        window.location.href = 'login.html'; 
    }
    // Se o usuário existir, o script termina e a página carrega normalmente.
});
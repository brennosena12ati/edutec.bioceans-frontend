const API_URL = 'http://localhost:3333/login';

const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', async (event) => {
    event.preventDefault(); 

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    const userData = {
        user: {
            email: email,
            password: password
        }
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });

        const data = await response.json();

        if (response.ok) { 
            alert("Sucesso! " + data.message);

            localStorage.setItem('userName', data.name);
            localStorage.setItem('userId', data.id);
            window.location.href = 'index.html'; 
        } else {
            alert("Erro no Login: " + (data.message || "Credenciais inválidas."));
        }
    } catch (error) {
        console.error('Falha de rede ou comunicação com o servidor:', error);
        alert('Falha ao conectar. Verifique se o backend (porta 3333) está rodando.');
    }
});
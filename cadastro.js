const API_URL = 'http://localhost:3333/cadastrar';

const cadastroForm = document.getElementById('cadastroForm');

cadastroForm.addEventListener('submit', async (event) => {
    event.preventDefault(); 

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const age = document.getElementById('age').value; 
    const password = document.getElementById('password').value;
    const terms = document.getElementById('terms').checked;
    
    if (!terms) {
        alert("Você deve concordar com os Termos e Condições.");
        return;
    }

    const userData = {
        user: {
            name: name,
            email: email,
            age: parseInt(age),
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
            alert(data.message + "\nRedirecionando para a tela de login.");
            
            cadastroForm.reset(); 

            window.location.href = 'login.html'; 
        } else {
            alert("Erro no cadastro: " + (data.message || "Falha na requisição."));
        }
    } catch (error) {
        console.error('Falha de rede ou comunicação com o servidor:', error);
        alert('Falha na comunicação com o servidor. Verifique se o backend está ativo.');
    }
});
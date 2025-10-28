
        document.getElementById('loginFamiliar').addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('emailFamiliar').value;
            const senha = document.getElementById('senhaFamiliar').value;
            
            if(email && senha) {
                alert('Login como familiar realizado com sucesso! Redirecionando para o painel...');
        
            } else {
                alert('Por favor, preencha todos os campos.');
            }
        });

        document.getElementById('loginCuidador').addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('emailCuidador').value;
            const senha = document.getElementById('senhaCuidador').value;
            
            if(email && senha) {
                alert('Login como cuidador realizado com sucesso! Redirecionando para o painel...');
                
            } else {
                alert('Por favor, preencha todos os campos.');
            }
        });

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
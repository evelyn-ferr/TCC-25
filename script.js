
        function openModal() {
            document.getElementById('agendamentoModal').style.display = 'block';
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            document.getElementById('agendamentoModal').style.display = 'none';
            document.body.style.overflow = 'auto';
        }

        window.onclick = function(event) {
            const modal = document.getElementById('agendamentoModal');
            if (event.target === modal) {
                closeModal();
            }
        }

        document.getElementById('cpf').addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            e.target.value = value;
        });

        document.getElementById('telefone').addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{2})(\d)/, '($1) $2');
            value = value.replace(/(\d{5})(\d)/, '$1-$2');
            e.target.value = value;
        });

        document.getElementById('identidade').addEventListener('change', function(e) {
            const label = e.target.nextElementSibling;
            const fileName = e.target.files[0]?.name;
            if (fileName) {
                label.innerHTML = `✅ ${fileName}<br><small>Arquivo selecionado com sucesso!</small>`;
                label.style.background = '#e8f5e8';
                label.style.borderColor = '#28a745';
            }
        });

        document.getElementById('data').min = new Date().toISOString().split('T')[0];

        document.getElementById('agendamentoForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = document.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('✅ Solicitação de agendamento enviada com sucesso!\n\nNossa equipe entrará em contato em até 2 horas para confirmar o horário.\n\nObrigado por escolher a CuidarBem!');
                closeModal();
                document.getElementById('agendamentoForm').reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                
                const fileLabel = document.querySelector('.file-upload-label');
                fileLabel.innerHTML = '📷 Clique para enviar foto da identidade<br><small>Formatos aceitos: JPG, PNG, PDF (máx. 5MB)</small>';
                fileLabel.style.background = '#f8f9fa';
                fileLabel.style.borderColor = '#ddd';
            }, 2000);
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

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        document.querySelectorAll('.feature-card, .service-item').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
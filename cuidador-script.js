 
        function registrarSinais() {
            alert('Funcionalidade de registro de sinais vitais será aberta em breve!');
        }

        function registrarMedicacao() {
            if(confirm('Confirma a administração da medicação?')) {
                alert('Medicação registrada com sucesso!');
            
            }
        }

        function novaEvolucao() {
            const evolucao = prompt('Digite a evolução do paciente:');
            if(evolucao) {
                alert('Evolução registrada com sucesso!\n\n' + evolucao);
            }
        }

        function contatarMedico() {
            if(confirm('Deseja ligar para o Dr. Carlos Lima?')) {
                alert('Conectando com Dr. Carlos Lima...\n📞 (17) 99999-9999');
            }
        }

        function gerarRelatorio() {
            alert('Gerando relatório do dia...\n📊 Relatório será enviado por email em alguns minutos.');
        }

        function historico() {
            alert('Abrindo histórico completo do paciente...');
        }

        function atualizarHorario() {
            const agora = new Date();
            const horario = agora.toLocaleTimeString('pt-BR', { 
                hour: '2-digit', 
                minute: '2-digit' 
            });
            
        
            console.log('Horário atual: ' + horario);
        }

        setInterval(atualizarHorario, 60000);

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

        function verificarMedicacoes() {
            const agora = new Date();
            const hora = agora.getHours();
            
            if(hora === 20 && agora.getMinutes() === 0) {
                if(confirm('🔔 Hora da medicação noturna!\n\nOmeprazol 20mg + Vitaminas\n\nDeseja registrar a administração?')) {
                    alert('Medicação registrada com sucesso!');
                }
            }
        }

        setInterval(verificarMedicacoes, 60000);

        window.addEventListener('load', function() {
            console.log('Painel do cuidador carregado com sucesso!');
            console.log('Paciente: Maria Santos - Status: Estável');
        })


function registrarSinais() {
    alert('📊 Abrindo formulário de registro de sinais vitais...\n\nEm breve você poderá registrar:\n• Pressão Arterial\n• Frequência Cardíaca\n• Temperatura\n• Glicemia');
    console.log('Registrar sinais vitais');
}

function registrarMedicacao() {
    alert('💊 Abrindo registro de administração de medicação...\n\nConfirme a medicação administrada e horário.');
    console.log('Registrar medicação');
}

function novaEvolucao() {
    alert('📝 Abrindo formulário de nova evolução...\n\nDescreva o estado atual do paciente e observações importantes.');
    console.log('Nova evolução');
}

function contatarMedico() {
    if (confirm('📞 Deseja contatar o médico responsável?\n\nDr. Carlos Lima - (17) 99256-568')) {
        alert('📱 Ligando para Dr. Carlos Lima...\n\nEm um sistema real, isso abriria o discador do telefone.');
    }
    console.log('Contatar médico');
}

function gerarRelatorio() {
    alert('📊 Gerando relatório completo...\n\nO relatório será gerado com:\n• Sinais vitais do período\n• Medicações administradas\n• Evolução do paciente\n• Intercorrências\n\nArquivo será enviado por email.');
    console.log('Gerar relatório');
}

function historico() {
    
    window.location.href = 'historico.html';
}

function mostrarNotificacao(mensagem, tipo = 'info') {
    
    console.log(`[${tipo.toUpperCase()}] ${mensagem}`);
}

function atualizarDadosTempoReal() {
    const agora = new Date();
    const horaAtual = agora.toLocaleTimeString('pt-BR', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    
    const alertInfo = document.querySelector('.alert-info');
    if (alertInfo) {
        alertInfo.innerHTML = `<strong>📋 Última atualização:</strong> Hoje às ${horaAtual} - Todos os sinais vitais normais`;
    }
}


document.addEventListener('DOMContentLoaded', function() {
    console.log('CuidarBem - Sistema do Cuidador carregado');
    
    atualizarDadosTempoReal();
    setInterval(atualizarDadosTempoReal, 300000); 

    verificarAlertasPendentes();
});

function verificarAlertasPendentes() {
    const alertasPendentes = [
        'Medicação das 20:00 pendente',
        'Curativo programado para 15:00'
    ];
    
    if (alertasPendentes.length > 0) {
        console.log('Alertas pendentes:', alertasPendentes);
    }
}
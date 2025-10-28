
function aplicarFiltros() {
    const periodo = document.getElementById('periodo').value;
    const categoria = document.getElementById('categoria').value;
    const dataInicio = document.getElementById('data-inicio').value;
    const dataFim = document.getElementById('data-fim').value;
    
    console.log('Aplicando filtros:', { periodo, categoria, dataInicio, dataFim });
    
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = '✓ Filtros Aplicados';
    btn.style.background = '#28a745';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
    }, 2000);
}

function limparFiltros() {
    document.getElementById('periodo').value = '30';
    document.getElementById('categoria').value = 'todos';
    document.getElementById('data-inicio').value = '2025-07-22';
    document.getElementById('data-fim').value = '2025-08-22';
    
    console.log('Filtros limpos');
}

function exportarHistorico() {
    alert('📄 Gerando relatório em PDF...\n\nO arquivo será enviado para seu email em alguns minutos.');
    console.log('Exportando histórico para PDF');
}

document.addEventListener('DOMContentLoaded', function() {
    const hoje = new Date().toISOString().split('T')[0];
    document.getElementById('data-fim').value = hoje;
});

function buscarHistorico(termo) {
    
    console.log('Buscando:', termo);
}
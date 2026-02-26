/**
 * Script de Gerenciamento de Tema
 * Carrega a preferência de tema (dark/light) salva em localStorage
 * Deve ser incluído no <head> de todas as páginas ANTES do CSS
 */

// Função para aplicar tema imediatamente
function applyTheme(theme) {
    // Aplica em html e body
    const htmlElement = document.documentElement;
    const bodyElement = document.body;
    
    htmlElement.setAttribute('data-theme', theme);
    if (bodyElement) {
        bodyElement.setAttribute('data-theme', theme);
    }
    
    // Garante que localStorage está atualizado
    localStorage.setItem('epi-theme', theme);
    console.log('EPI Theme aplicado: ' + theme);
}

// Carrega tema salvo IMEDIATAMENTE (síncrono)
function loadTheme() {
    try {
        const savedTheme = localStorage.getItem('epi-theme') || 'light';
        applyTheme(savedTheme);
    } catch (e) {
        console.error('Erro ao carregar tema: ', e);
        applyTheme('light');
    }
}

// Executa quando o script carregar (ANTES do DOM estar pronto)
loadTheme();

// Re-executa quando DOM estiver pronto para garantir
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        loadTheme();
        
        // Atualiza checkbox em Configurações se existir
        const checkbox = document.getElementById('toggle-darkmode');
        if (checkbox) {
            const currentTheme = localStorage.getItem('epi-theme') || 'light';
            checkbox.checked = currentTheme === 'dark';
        }
    });
} else {
    // DOM já está pronto
    loadTheme();
    const checkbox = document.getElementById('toggle-darkmode');
    if (checkbox) {
        const currentTheme = localStorage.getItem('epi-theme') || 'light';
        checkbox.checked = currentTheme === 'dark';
    }
}

// Função para trocar o tema (chamada pelo onchange do checkbox)
function toggleTheme() {
    const checkbox = document.getElementById('toggle-darkmode');
    if (!checkbox) return;
    
    const newTheme = checkbox.checked ? 'dark' : 'light';
    applyTheme(newTheme);
}

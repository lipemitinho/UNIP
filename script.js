// Função para controle de Abas (Troca de Páginas Dinâmica)
function switchTab(tabName) {
    // Esconder todas as abas
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));

    // Remover estado ativo dos botões
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Ativar a aba clicada e o respectivo botão
    document.getElementById(`tab-${tabName}`).classList.add('active');
    
    // Adicionar classe ativa no botão correto baseado no clique
    event.currentTarget.classList.add('active');
}

// Filtro Inteligente de Busca em Tempo Real (30 Ecopontos)
document.getElementById('searchInput').addEventListener('keyup', function() {
    const filter = this.value.toLowerCase();
    const rows = document.querySelectorAll('#ecopontosTable .searchable');
    let hasResults = false;

    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(filter)) {
            row.style.display = '';
            hasResults = true;
        } else {
            row.style.display = 'none';
        }
    });

    // Se não encontrar nada, avisa o usuário na tela
    const noResultsDiv = document.getElementById('noResults');
    if (hasResults) {
        noResultsDiv.style.display = 'none';
    } else {
        noResultsDiv.style.display = 'block';
    }
    // Função para compartilhar nas redes sociais baseando-se na URL atual do site
function sharePlatform(platform) {
    const pageUrl = encodeURIComponent(window.location.href);
    const textMessage = encodeURIComponent("Olha que legal! Encontrei este site desenvolvido pelo projeto UNIP Sustentável com 30 pontos de descarte gratuito de lixo eletrônico (E-waste) na nossa região. Dá uma olhada e descarte certo: ");
    
    let shareUrl = "";

    switch(platform) {
        case 'whatsapp':
            shareUrl = `https://whatsapp.com{textMessage}${pageUrl}`;
            break;
        case 'telegram':
            shareUrl = `https://t.me{pageUrl}&text=${textMessage}`;
            break;
        case 'facebook':
            shareUrl = `https://facebook.com{pageUrl}`;
            break;
    }

    // Abre a janela de compartilhamento correspondente de forma responsiva
    if(shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
}

// Função nativa da API Web para copiar o link atual para a área de transferência
function copyLink() {
    const currentUrl = window.location.href;
    
    navigator.clipboard.writeText(currentUrl).then(() => {
        alert("Link copiado com sucesso! Agora você já pode colar e enviar no grupo da família.");
    }).catch(err => {
        console.error("Erro ao copiar link: ", err);
    });
}

});

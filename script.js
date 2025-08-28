// Seleciona o header do documento
var header = document.querySelector('.header-fixo');
// Verifica se o header foi encontrado antes de adicionar o evento
if (header) {
    // Adiciona um evento de 'scroll' à janela
    window.addEventListener('scroll', function () {
        // Se a posição de rolagem vertical for maior que 50 pixels
        if (window.scrollY > 50) {
            // Adiciona uma classe para dar um efeito (ex: sombra)
            header.classList.add('scrolled');
        }
        else {
            // Remove a classe se o usuário voltar ao topo
            header.classList.remove('scrolled');
        }
    });
    console.log('Script TypeScript carregado e evento de scroll adicionado!');
}
else {
    console.error('Elemento do header não encontrado.');
}

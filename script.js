document.addEventListener('DOMContentLoaded', function() {
    // Exemplo de interatividade: Adicionar um efeito de destaque ao passar o mouse
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('mouseover', function() {
            card.style.transform = 'translateY(-5px)';
            card.style.transition = 'transform 0.3s ease';
        });

        card.addEventListener('mouseout', function() {
            card.style.transform = 'translateY(0)';
        });
    });
    
    // Você pode adicionar mais código JavaScript aqui para:
    // 1. Navegação suave (scroll suave ao clicar nos links do menu).
    // 2. Validação de formulários de contato.
    // 3. Efeitos de animação ou carregamento (ex: Scroll Reveal).
});
// Seleciona o botão
const scrollToTopBtn = document.getElementById("scroll-to-top");

// Função que mostra ou esconde o botão
function scrollFunction() {
    // 300 é o ponto em pixels a partir do qual o botão irá aparecer
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        scrollToTopBtn.style.display = "block";
    } else {
        scrollToTopBtn.style.display = "none";
    }
}

// Função para rolar para o topo da página com animação suave
function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth" // Isso garante a rolagem suave
    });
}

// 1. Adiciona um "listener" para o evento de rolagem da janela
window.onscroll = function() {
    scrollFunction();
};

// 2. Adiciona um "listener" para o clique no botão
scrollToTopBtn.addEventListener("click", function(event) {
    event.preventDefault(); // Impede o salto seco do link padrão
    topFunction();
});
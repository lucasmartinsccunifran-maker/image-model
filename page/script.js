document.addEventListener('DOMContentLoaded', () => {
    // Adicionar interatividade aos botões 'Ver mais'
    const viewMoreButtons = document.querySelectorAll('.view-more');

    viewMoreButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Obter o nome do projeto pelo data attribute
            const projectName = e.target.getAttribute('data-project');
            
            // Simular uma ação, como abrir um modal ou navegar
            alert(`Você clicou para ver mais detalhes sobre o projeto: ${projectName}\n\nAqui poderia ser um modal ou um redirecionamento!`);
        });
    });

    // Efeito sutil ao carregar a página
    const sections = document.querySelectorAll('.section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 200 * index);
    });
});

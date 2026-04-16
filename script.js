const projetos = [
    {
        id: 1,
        titulo: "App Vendas Online",
        descricao: "Aplicação web que facilita a venda de perfumes online. Permite cadastro de produtos, gestão de estoque e processamento de pedidos de forma intuitiva e eficiente.",
        tecnologias: ["HTML5", "CSS3", "JavaScript", "Flexbox", "Responsive"],
        imagem: "🛒"
    },
    {
        id: 2,
        titulo: "Sistema de Cadastro",
        descricao: "Sistema básico de cadastro de clientes com validação de formulários e armazenamento local.",
        tecnologias: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
        imagem: "👥"
    },
    {
        id: 3,
        titulo: "Dashboard Admin",
        descricao: "Interface administrativa para visualização de métricas e relatórios de vendas em tempo real.",
        tecnologias: ["HTML5", "CSS Grid", "JavaScript", "Chart.js"],
        imagem: "📊"
    }
];
function renderizarProjetos() {
    const container = document.getElementById('projetos-container');
    
    container.innerHTML = projetos.map(projeto => `
        <div class="projeto-card">
            <div class="projeto-imagem">${projeto.imagem}</div>
            <div class="projeto-conteudo">
                <h3 class="projeto-titulo">${projeto.titulo}</h3>
                <p class="projeto-descricao">${projeto.descricao}</p>
                <div class="projeto-tech">
                    ${projeto.tecnologias.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}
document.addEventListener('DOMContentLoaded', function() {
    renderizarProjetos();
        const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');
    
    menuToggle.addEventListener('click', function() {
        menu.classList.toggle('active');
    });
    
    // Smooth scroll para links do menu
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
});

document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. MENU HAMBÚRGUER (Controle de Visualização Responsiva) ---
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("open");
        });
    }

    // --- 2. GERENCIADOR DE ABAS DA PÁGINA DE TECNOLOGIAS ---
    const tabButtons = document.querySelectorAll(".tab-btn");
    const techCards = document.querySelectorAll(".tech-card");

    if (tabButtons.length > 0 && techCards.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener("click", () => {
                // Remove a classe "active" de todas as abas e cards
                tabButtons.forEach(btn => btn.classList.remove("active"));
                techCards.forEach(card => card.classList.remove("active"));

                // Ativa o botão que recebeu o clique
                button.classList.add("active");

                // Captura o valor do atributo data-tech e ativa o card respectivo
                const techId = button.getAttribute("data-tech");
                const targetCard = document.getElementById(`tech-${techId}`);
                
                if (targetCard) {
                    targetCard.classList.add("active");
                }
            });
        });
    }
});
document.querySelectorAll('.servico-card').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('virado');
    });
});
const formulario = document.querySelector('.contato-formulario');

if (formulario) {
    formulario.addEventListener('submit', function(event) {
        event.preventDefault();

        const botao = formulario.querySelector('button');

        botao.innerHTML = `
            Mensagem enviada
            <svg viewBox="0 0 24 24" fill="none">
                <path d="M5 12L10 17L20 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;

        botao.disabled = true;
    });
}
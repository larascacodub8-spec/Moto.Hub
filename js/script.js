
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');

    function toggleMenu(open) {
        burger.classList.toggle('active', open);
        nav.classList.toggle('active', open);
        burger.setAttribute('aria-expanded', open);
    }

    burger.addEventListener('click', () => {
        toggleMenu(!nav.classList.contains('active'));
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });

    document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        const wasActive = item.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

        if (!wasActive) item.classList.add('active');
    });
});
